"""Genera site/data/informe.json (todo lo que necesita el informe web) y el CSV descargable.

El informe del gremio presenta la vertical en agregado: se publican el total del universo, los grupos
de licencia con varias entidades y los totales del sistema. Cada cifra muestra el número de entidades
(n) con que se calcula; las cifras de cada entidad son públicas en datos.gov.co (revisión del
17-dic-2026), pero el informe no las grafica ni las compara.

Además se publican, sin nombrar entidades:
- variaciones a panel constante (solo entidades con dato en las dos fechas comparadas);
- concentración: peso de la entidad más grande en el total y en el aumento.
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
# Indicadores que son tasas o relaciones: no se suman entre entidades (sin panel ni concentración).
NO_SUMABLES = re.compile(r"^(tasa_|solvencia$)")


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


def panel_y_concentracion(por_ent: pd.DataFrame, u: Universo) -> tuple[dict, dict]:
    """Variaciones a panel constante y concentración, solo con totales (sin identificar entidades)."""
    inf, base = u.inf["corte_informe"], u.inf["corte_base"]
    panel: dict = {}
    conc: dict = {}
    for ind, g in por_ent.groupby("indicador"):
        if NO_SUMABLES.match(ind):
            continue
        w = g.pivot_table(index="fecha", columns="entidad", values="valor", aggfunc="sum")
        ult = w.index.max()
        r: dict = {}

        def var(a, b):
            if a not in w.index or b not in w.index:
                return None, None, None
            A, B = w.loc[a].dropna(), w.loc[b].dropna()
            com = A.index.intersection(B.index)
            if not len(com) or not B[com].sum():
                return None, len(B), len(A)
            return float(A[com].sum() / B[com].sum() - 1), len(B), len(A)
        r["crec"] = var(inf, base)[0]
        r["crec12"] = var(ult, _menos12(ult))[0]

        def flujo(fechas_a, fechas_b):
            # Flujos: solo entidades con dato en todos los meses de los dos periodos (una entidad que
            # empezó a mitad de año inflaría la variación).
            wa, wb = w.loc[w.index.isin(fechas_a)], w.loc[w.index.isin(fechas_b)]
            if not len(wa) or not len(wb):
                return None
            A, B = wa.sum(min_count=1), wb.sum(min_count=1)
            completas = wa.notna().sum().eq(len(wa)) & wb.notna().sum().eq(len(wb))
            com = completas[completas].index
            return float(A[com].sum() / B[com].sum() - 1) if len(com) and B[com].sum() else None
        y = int(inf[:4])
        anio = lambda yy: [f for f in w.index if f.startswith(str(yy))]
        r["crec_anual"] = flujo(anio(y), anio(y - 1))
        yu, mu = int(ult[:4]), ult[5:7]
        r["crec_ytd"] = flujo([f for f in anio(yu) if f[5:7] <= mu], [f for f in anio(yu - 1) if f[5:7] <= mu])
        panel[ind] = {k: round(v, 4) for k, v in r.items() if v is not None}

        c: dict = {}
        for nombre, f in (("informe", inf), ("base", base), ("ultimo", ult)):
            if f in w.index:
                s = w.loc[f].dropna()
                s = s[s > 0]
                if len(s) and s.sum():
                    c[nombre] = round(float(s.max() / s.sum()), 4)
        if inf in w.index and base in w.index:
            d = w.loc[inf].fillna(0) - w.loc[base].fillna(0)
            if d.sum() > 0:
                c["aumento"] = round(float(d.max() / d.sum()), 4)
        conc[ind] = c
    return panel, conc


def version_actual(estado) -> str:
    """Versión citable: mes de la última descarga de datos (AAAA-MM)."""
    if estado.exists():
        reg = json.loads(estado.read_text(encoding="utf-8"))
        fechas = [str(v.get("extraido", ""))[:7] for v in reg.values() if isinstance(v, dict) and v.get("extraido")]
        if fechas:
            return max(fechas)
    return datetime.now(timezone.utc).strftime("%Y-%m")


def publicar() -> None:
    u = Universo()
    SITE.mkdir(parents=True, exist_ok=True)
    df = pd.read_parquet(PROC / "indicadores.parquet")
    tablas = json.loads((PROC / "tablas.json").read_text(encoding="utf-8"))
    estado = RAIZ / "data" / "neobancos" / "raw" / "_extraccion.json"  # registro de la automatización oficial
    dicc = yaml.safe_load((RAIZ / "config" / "indicadores.yaml").read_text(encoding="utf-8"))
    version = version_actual(estado)

    ids = ids_publicables(u, df)
    usa = usados()
    # Número de entidades con dato (sin sus cifras) en cada fecha: se muestra en gráficas y tarjetas.
    propias = {e["id"] for e in u.ent["entidades"]}
    por_ent = df[df["entidad"].isin(propias) & (df["valor"] != 0)]
    n_entidades: dict = {}
    for ind, g in por_ent[por_ent["indicador"].isin(usa)].groupby("indicador"):
        n_entidades[ind] = {f: int(n) for f, n in g.groupby("fecha")["entidad"].nunique().items()
                            if f >= u.inf["inicio_series"]}
    panel, conc = panel_y_concentracion(por_ent[por_ent["indicador"].isin(usa)], u)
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
            "version": version,
            "corte_informe": u.inf["corte_informe"],
            "corte_base": u.inf["corte_base"],
            "fuentes_actualizadas": json.loads(estado.read_text(encoding="utf-8")) if estado.exists() else {},
        },
        "entidades": entidades,
        "n_entidades": n_entidades,
        "panel": panel,
        "concentracion": conc,
        "grupos": grupos,
        "comparadores": u.ent["comparadores"],
        "fuente_indicador": {k: v for k, v in fuentes.items() if k in usa},
        "ultimo": {k: v for k, v in ultimo.items() if k in usa},
        "series": series,
        "tablas": tablas,
        "landing": landing(),
        "secciones": secciones(),
    }
    texto_json = json.dumps(salida, ensure_ascii=False, separators=(",", ":"), default=str)
    (SITE / "informe.json").write_text(texto_json, encoding="utf-8")

    # CSV para descarga: agregados con nombres legibles, desde 2022, más su diccionario.
    nombres = {c["id"]: c["nombre"] for c in u.ent["comparadores"]}
    nombres.update({f"grupo_{k}": v for k, v in grupos.items()})
    nombres["universo"] = "Neobancos y billeteras digitales (total de la vertical)"
    csv = df[df["fecha"] >= INICIO_CSV].copy()
    csv["indicador_nombre"] = csv["indicador"].map(lambda i: (dicc.get(i) or {}).get("nombre", i))
    csv["unidad"] = csv["indicador"].map(lambda i: (dicc.get(i) or {}).get("unidad", ""))
    csv["serie"] = csv["entidad"].map(nombres)
    csv["entidades_n"] = [n_entidades.get(i, {}).get(f) if e == "universo" else None
                          for i, e, f in zip(csv["indicador"], csv["entidad"], csv["fecha"])]
    csv = csv[["indicador_nombre", "serie", "fecha", "valor", "unidad", "entidades_n", "fuente", "indicador", "entidad"]]
    csv = csv.rename(columns={"indicador_nombre": "indicador", "indicador": "codigo_indicador", "entidad": "codigo_serie"})
    csv.to_csv(SITE / "indicadores.csv", index=False, encoding="utf-8-sig")
    pd.DataFrame([{"codigo_indicador": k, "indicador": v["nombre"], "unidad": v["unidad"]} for k, v in dicc.items()]) \
        .to_csv(SITE / "diccionario.csv", index=False, encoding="utf-8-sig")

    # Versión citable del mes (G-5): copia fija del JSON y del CSV.
    dv = SITE / "versiones" / version
    dv.mkdir(parents=True, exist_ok=True)
    (dv / "informe.json").write_text(texto_json, encoding="utf-8")
    csv.to_csv(dv / "indicadores.csv", index=False, encoding="utf-8-sig")
    print(f"publicado: {SITE / 'informe.json'} ({(SITE / 'informe.json').stat().st_size / 1e6:.2f} MB), versión {version}; "
          f"agregados: {', '.join(sorted(ids))}")
