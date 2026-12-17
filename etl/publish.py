"""Genera site/data/informe.json (todo lo que necesita el informe web) y el CSV descargable.

Regla del gremio: el informe presenta la vertical en agregado para exaltar su evolución. Se publican
el total del universo, los grupos de licencia con varias entidades y los totales del sistema; no se
publica ninguna serie que permita despejar la cifra de una entidad (ni directamente ni restando
grupos del total). Los bancos digitales se suman al grupo de compañías de financiamiento
(etl/transform.py) para que el total menos los grupos no aísle a una entidad.
"""
from __future__ import annotations

import json
import re
from datetime import datetime, timezone

import pandas as pd
import yaml

from .fuentes_jefe import RAIZ
from .transform import PROC, Universo

SITE = RAIZ / "site" / "data"
CONTENIDO = RAIZ / "content"
# Un grupo de licencia se publica solo si reúne al menos este número de entidades con datos;
# con menos, el "grupo" identificaría a una sola entidad.
MIN_ENTIDADES_GRUPO = 3
# El CSV público arranca aquí (antes de 2022 casi ninguna entidad del universo existía).
INICIO_CSV = "2022-01-01"


def secciones() -> list[dict]:
    """Plantillas de texto (content/secciones/*.md) con sus marcadores {{...}} sin resolver."""
    out = []
    for f in sorted((CONTENIDO / "secciones").glob("*.md")):
        md = f.read_text(encoding="utf-8")
        primera = next((l for l in md.splitlines() if l.startswith("## ")), "")
        titulo = primera[3:].split(". ", 1)[-1] if primera else ""
        out.append({"id": f.stem.split("_", 1)[-1], "titulo": titulo, "md": md})
    return out


def landing() -> dict:
    ruta = CONTENIDO / "landing.yaml"
    return yaml.safe_load(ruta.read_text(encoding="utf-8")) if ruta.exists() else {}


def ids_publicables(u: Universo, df: pd.DataFrame) -> set[str]:
    """Universo, comparadores del sistema y grupos de licencia con suficientes entidades."""
    ids = {"universo"} | {c["id"] for c in u.ent["comparadores"]}
    por_grupo: dict[str, int] = {}
    for e in u.ent["entidades"]:
        por_grupo[e["grupo"]] = por_grupo.get(e["grupo"], 0) + 1
    # Se cuenta con las entidades que reportan activos al corte del informe.
    con_dato = set(df[(df["indicador"] == "activo") & (df["fecha"] == u.inf["corte_informe"])]["entidad"])
    for g in por_grupo:
        n = sum(1 for e in u.ent["entidades"] if e["grupo"] == g and e["id"] in con_dato)
        if n >= MIN_ENTIDADES_GRUPO:
            ids.add(f"grupo_{g}")
    return ids


def usados() -> set[str]:
    """Indicadores que citan los textos, el landing y las gráficas (el JSON solo lleva esos)."""
    textos = [s["md"] for s in secciones()] + [json.dumps(landing(), ensure_ascii=False)]
    usados: set[str] = set()
    for t in textos:
        for expr in re.findall(r"\{\{([^}]+)\}\}", t):
            for x in expr.split(":")[1:]:
                usados.update(x.split("+"))
        for cuerpo in re.findall(r"```grafico\s*\n(.*?)```", t, re.S):
            spec = json.loads(cuerpo)
            usados.update([spec.get("indicador") or ""] + list(spec.get("ratio") or []) +
                          [i["id"] for i in spec.get("indicadores", [])])
    return usados


def _menos12(f: str) -> str:
    d = pd.Timestamp(f) - pd.DateOffset(years=1)
    return (d + pd.offsets.MonthEnd(0)).strftime("%Y-%m-%d")


def publicar() -> None:
    u = Universo()
    SITE.mkdir(parents=True, exist_ok=True)
    df = pd.read_parquet(PROC / "indicadores.parquet")
    tablas = json.loads((PROC / "tablas.json").read_text(encoding="utf-8"))
    estado = RAIZ / "data" / "neobancos" / "raw" / "_extraccion.json"  # registro de la automatización oficial
    dicc = yaml.safe_load((RAIZ / "config" / "indicadores.yaml").read_text(encoding="utf-8"))

    ids = ids_publicables(u, df)
    usa = usados()
    # Número de entidades con dato (sin sus cifras) en cada fecha, para el marcador {{n_ent}}.
    propias = {e["id"] for e in u.ent["entidades"]}
    por_ent = df[df["entidad"].isin(propias) & (df["valor"] != 0)]
    n_entidades: dict = {}
    for ind, g in por_ent[por_ent["indicador"].isin(usa)].groupby("indicador"):
        n_entidades[ind] = {f: int(n) for f, n in g.groupby("fecha")["entidad"].nunique().items()
                            if f >= u.inf["inicio_series"]}
    df = df[df["entidad"].isin(ids)]
    grupos = {k: v for k, v in u.ent["grupos"].items() if f"grupo_{k}" in ids}

    # Tablas: solo los cortes que usa el informe (corte del informe y último dato).
    for clave in ("rangos_saldo", "cdt_plazos"):
        t = tablas.get(clave, {})
        fechas = sorted(t)
        keep = {f for f in fechas if f == u.inf["corte_informe"]} | set(fechas[-1:])
        tablas[clave] = {f: t[f] for f in keep}
    tablas.pop("canales", None)  # sin diccionario de canales: no se grafica

    web = df[df["indicador"].isin(usa) & (df["fecha"] >= u.inf["inicio_series"])]
    series: dict = {}
    for (ind, ent), g in web.groupby(["indicador", "entidad"]):
        series.setdefault(ind, {})[ent] = [[f, round(float(v), 4)] for f, v in zip(g["fecha"], g["valor"])]
    fuentes = df.groupby("indicador")["fuente"].first().to_dict()
    ultimo = df.groupby("indicador")["fecha"].max().to_dict()

    # Lista del universo sin cifras: nombre, licencia y año de inicio.
    entidades = [{k: e.get(k) for k in ("id", "marca", "grupo", "licencia", "licencia_2026", "fecha_autorizacion")}
                 for e in u.ent["entidades"]]

    salida = {
        "meta": {
            "titulo": u.inf["titulo"],
            "generado": datetime.now(timezone.utc).isoformat(timespec="minutes"),
            "corte_informe": u.inf["corte_informe"],
            "corte_base": u.inf["corte_base"],
            "fuentes_actualizadas": json.loads(estado.read_text(encoding="utf-8")) if estado.exists() else {},
        },
        "entidades": entidades,
        "n_entidades": n_entidades,
        "grupos": grupos,
        "comparadores": u.ent["comparadores"],
        "fuente_indicador": {k: v for k, v in fuentes.items() if k in usa},
        "ultimo": {k: v for k, v in ultimo.items() if k in usa},
        "series": series,
        "tablas": tablas,
        "landing": landing(),
        "secciones": secciones(),
    }
    (SITE / "informe.json").write_text(json.dumps(salida, ensure_ascii=False, separators=(",", ":"), default=str),
                                       encoding="utf-8")

    # CSV para descarga: agregados con nombres legibles, desde 2022, más su diccionario.
    nombres = {c["id"]: c["nombre"] for c in u.ent["comparadores"]}
    nombres.update({f"grupo_{k}": v for k, v in grupos.items()})
    nombres["universo"] = "Neobancos y billeteras digitales (total de la vertical)"
    csv = df[df["fecha"] >= INICIO_CSV].copy()
    csv["indicador_nombre"] = csv["indicador"].map(lambda i: (dicc.get(i) or {}).get("nombre", i))
    csv["unidad"] = csv["indicador"].map(lambda i: (dicc.get(i) or {}).get("unidad", ""))
    csv["serie"] = csv["entidad"].map(nombres)
    csv = csv[["indicador_nombre", "serie", "fecha", "valor", "unidad", "fuente", "indicador", "entidad"]]
    csv = csv.rename(columns={"indicador_nombre": "indicador", "indicador": "codigo_indicador", "entidad": "codigo_serie"})
    csv.to_csv(SITE / "indicadores.csv", index=False, encoding="utf-8-sig")
    pd.DataFrame([{"codigo_indicador": k, "indicador": v["nombre"], "unidad": v["unidad"]} for k, v in dicc.items()]) \
        .to_csv(SITE / "diccionario.csv", index=False, encoding="utf-8-sig")

    print(f"publicado: {SITE / 'informe.json'} ({(SITE / 'informe.json').stat().st_size / 1e6:.2f} MB); "
          f"agregados: {', '.join(sorted(ids))}")
