"""Genera site/data/informe.json (todo lo que necesita el informe web) y el CSV descargable.

El informe del gremio presenta la vertical en agregado: solo se publican el total del universo,
los grupos de licencia con varias entidades y los totales del sistema. Las series por entidad se
quedan en data/processed (uso interno) y no salen a la web.
"""
from __future__ import annotations

import json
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


def publicar() -> None:
    u = Universo()
    SITE.mkdir(parents=True, exist_ok=True)
    df = pd.read_parquet(PROC / "indicadores.parquet")
    tablas = json.loads((PROC / "tablas.json").read_text(encoding="utf-8"))
    estado = RAIZ / "data" / "neobancos" / "raw" / "_extraccion.json"  # registro de la automatización oficial

    ids = ids_publicables(u, df)
    # Número de entidades con dato (sin sus cifras) al corte del informe, al corte base y en el último dato.
    propias = {e["id"] for e in u.ent["entidades"]}
    por_ent = df[df["entidad"].isin(propias) & (df["valor"] != 0)]
    n_entidades: dict = {}
    for ind, g in por_ent.groupby("indicador"):
        fechas = {u.inf["corte_informe"], u.inf["corte_base"], g["fecha"].max()}
        n_entidades[ind] = {f: int(g[g["fecha"] == f]["entidad"].nunique()) for f in sorted(fechas)}
    df = df[df["entidad"].isin(ids)]
    grupos = {k: v for k, v in u.ent["grupos"].items() if f"grupo_{k}" in ids}

    # Canales (formato 444): se publica la suma del universo por canal, no por entidad.
    canales = {}
    for f, filas in tablas.get("canales", {}).items():
        suma: dict[str, dict] = {}
        for r in filas:
            c = suma.setdefault(r["canal"], {"canal": r["canal"], "cantidad": 0, "monto": 0})
            c["cantidad"] += r.get("cantidad") or 0
            c["monto"] += r.get("monto") or 0
        canales[f] = sorted(suma.values(), key=lambda x: -x["cantidad"])
    tablas["canales"] = canales

    series: dict = {}
    for (ind, ent), g in df.groupby(["indicador", "entidad"]):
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
        "fuente_indicador": fuentes,
        "ultimo": ultimo,
        "series": series,
        "tablas": tablas,
        "landing": landing(),
        "secciones": secciones(),
    }
    (SITE / "informe.json").write_text(json.dumps(salida, ensure_ascii=False, separators=(",", ":"), default=str),
                                       encoding="utf-8")
    # CSV para descarga: solo agregados (vertical, grupos de licencia y sistema).
    nombres = {c["id"]: c["nombre"] for c in u.ent["comparadores"]}
    nombres.update({f"grupo_{k}": v for k, v in grupos.items()})
    nombres["universo"] = "Neobancos y billeteras digitales (total)"
    df.assign(nombre=df["entidad"].map(nombres)).to_csv(SITE / "indicadores.csv", index=False, encoding="utf-8-sig")
    print(f"publicado: {SITE / 'informe.json'} ({(SITE / 'informe.json').stat().st_size / 1e6:.1f} MB); "
          f"agregados: {', '.join(sorted(ids))}")
