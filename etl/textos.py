"""Herramientas para revisar los párrafos de análisis (sin API de pago).

Los párrafos se redactan desde Claude Code con el skill /actualizar-textos-neobancos.
Este módulo le da las cifras actuales y valida que los textos cumplan las reglas.

Uso:
  python -m etl.textos cifras    -> data/processed/cifras_textos.csv y lista de bloques
  python -m etl.textos validar   -> revisa todos los bloques; sale con código 1 si hay errores
  python -m etl.textos afirmaciones -> revisa que las frases fijas de content/afirmaciones.yaml sigan siendo
                                     ciertas con las cifras nuevas; sale con código 1 si alguna dejó de serlo
  python -m etl.textos resumen   -> tabla Markdown con las cifras principales (para el PR mensual)

Marcadores disponibles en los textos (ent = id de entidad, grupo_banco, grupo_cf, grupo_sedpe,
universo o comparador sis_ec/sis_bancos/sis_cf/sis_sedpe; corte = informe | base | ultimo):
  {{v:indicador:ent:corte:formato}}      valor (formato: billones, milm, millones, miles, pct, tasa, entero)
  {{crec:indicador:ent}}                 variación corte del informe vs. corte base (saldos)
  {{anual:indicador:ent:informe:formato}} suma del año del informe (flujos; n.d. si faltan meses)
  {{crec_anual:indicador:ent}}           variación anual de un flujo
  {{part:indicador:ent:comparador:corte}} participación de ent en el comparador
  {{ratio:numerador:denominador:ent:corte}} cociente en porcentaje
  {{verbo:indicador:ent}}                "creció" o "se redujo"
  {{n_ent:indicador:corte}}              número de entidades con dato
  {{crec_rel:indicador:ent:comparador}}  diferencia de crecimiento en puntos porcentuales
  {{veces:indicador:ent:comparador}}     cuántas veces creció ent frente al comparador
  {{ratio_anual:num:den:ent:informe:fmt}}  cociente de las sumas del año (den puede ser "a+b")
  {{ytd:ind:ent:fmt}} {{crec_ytd:ind:ent}} {{ratio_ytd:num:den:ent}}  año corrido al último mes (y vs. mismo periodo)
  {{veces_txt:ind:ent:comp[:ultimo]}}    "cuatro" (veces más rápido), redondeado
  {{mes_en:ind:ent:corte}}               mes del dato realmente usado (p. ej. Fogafín sin diciembre)
  {{crec12:indicador:ent}}               último dato frente al mismo mes del año anterior
  {{mes:informe|base|indicador}}         mes en letras ("diciembre de 2025")
  {{nombre:ent}} {{corte}} {{base}} {{anio}} {{fecha:indicador}} {{csv}} {{version}}
  {{crec_pc:ind}} {{crec12_pc:ind}} {{crec_anual_pc:ind}} {{crec_ytd_pc:ind}}
                                         variación de la vertical a panel constante (solo entidades con dato
                                         en las dos fechas o periodos comparados)
  {{conc:ind:corte}}                     peso de la entidad más grande en el total de la vertical
  {{conc_aumento:ind}}                   peso de la entidad que más aportó al aumento (informe vs. base)
  {{n_ent:ind:corte}}                    corte admite además ultimo12 (un año antes del último dato)
  {{resultado:ind:ent:corte:fmt}}        "una utilidad de X" o "una pérdida de X"
  {{cmp:ind:ent:comp:corte}}             "mayor" o "menor" (valor de ent frente al comparador)
  {{cmp_ratio:num:den:ent:comp:corte}}   "mayor" o "menor" (cociente de ent frente al del comparador)
  {{verbo:ind:ent:ultimo}}               "creció" o "se redujo" en los doce meses al último dato

Regla del gremio: el informe presenta la vertical en agregado. Los marcadores y las gráficas solo
pueden usar universo, grupo_cf, grupo_sedpe y los comparadores del sistema (sis_*); nunca una entidad.

Bloques de contexto (<!-- contexto:id --> ... <!-- /contexto -->): hechos externos (normas, Banco de
la República, Reporte de Inclusión Financiera...). Pueden llevar cifras literales, pero cada párrafo
con cifras debe citar su fuente entre paréntesis con el año, p. ej. "(Banco de la República, 2026)".
"""
from __future__ import annotations

import re
import sys

import pandas as pd

from .fuentes_jefe import RAIZ
from .transform import PROC, Universo

SECCIONES = RAIZ / "content" / "secciones"
BLOQUE = re.compile(r"(<!-- (?P<tipo>analisis|contexto):(?P<id>[\w-]+) -->\n)(?P<texto>.*?)(\n<!-- /(?P=tipo) -->)", re.S)
MARCADOR = re.compile(r"\{\{([^}]+)\}\}")
OPS = {"v", "crec", "crec_anual", "anual", "part", "ratio", "verbo", "fecha", "nombre", "corte", "base", "anio",
       "n_ent", "csv", "crec_rel", "veces", "crec12", "mes", "ratio_anual", "ytd", "crec_ytd", "ratio_ytd", "veces_txt", "mes_en",
       "crec_pc", "crec12_pc", "crec_anual_pc", "crec_ytd_pc", "conc", "conc_aumento", "resultado", "cmp",
       "cmp_ratio", "version"}
AGREGADOS = re.compile(r"^(universo|grupo_cf|grupo_sedpe|sis_\w+)$")
CITA = re.compile(r"\([^()]*\b(19|20)\d{2}\b[^()]*\)")
# Bloques de contexto con cifras que no llevan cita entre paréntesis. Desde la revisión del 17-dic-2026,
# Bre-B se cita con las cifras públicas del Banco de la República, así que ningún bloque queda exento.
SIN_CITA: set[str] = set()
PALABRAS_OK = {"informe", "base", "ultimo", "anual", "billones", "milm", "millones", "miles", "pct", "tasa",
               "entero", "pp", "dec", "ultimo12", "aumento"}


def leer_bloques() -> dict[str, dict]:
    out = {}
    for f in sorted(SECCIONES.glob("*.md")):
        for m in BLOQUE.finditer(f.read_text(encoding="utf-8")):
            out[m["id"]] = {"archivo": f.name, "texto": m["texto"], "tipo": m["tipo"]}
    return out


def tabla_cifras(u: Universo) -> pd.DataFrame:
    """Valor de cada indicador por entidad al corte del informe, al corte base y en el último dato."""
    df = pd.read_parquet(PROC / "indicadores.parquet")
    cortes = {"informe": u.inf["corte_informe"], "base": u.inf["corte_base"]}
    filas = []
    for ind, g in df.groupby("indicador"):
        ultimo = g["fecha"].max()
        for ent, h in g.groupby("entidad"):
            s = h.set_index("fecha")["valor"]
            filas.append({"indicador": ind, "entidad": ent,
                          "informe": s.get(cortes["informe"]), "base": s.get(cortes["base"]),
                          "ultimo": s.get(ultimo), "fecha_ultimo": ultimo})
    return pd.DataFrame(filas)


def validar_texto(texto: str, indicadores: set[str], entidades: set[str], tipo: str = "analisis",
                  bloque: str = "") -> list[str]:
    errores = []
    if tipo == "contexto" and bloque not in SIN_CITA:
        for par in [p for p in re.split(r"\n\s*\n", texto) if p.strip()]:
            sin_normas = re.sub(r"\b(Ley|Decreto|Circular Externa|Resolución( Externa)?)\s+[\d.]+\s+de\s+\d{4}\b", "", par)
            if re.search(r"\d", re.sub(r"\b(19|20)\d{2}\b", "", MARCADOR.sub("", sin_normas))) and not CITA.search(par):
                errores.append(f"párrafo de contexto con cifras sin fuente citada: «{' '.join(par.split()[:6])}…»")
        texto_cifras = ""
    elif tipo == "contexto":
        texto_cifras = ""
    else:
        texto_cifras = texto
    # Se permiten años de hechos pasados y números de normas (no cambian con los datos).
    estatico = re.sub(r"\b(Ley|Decreto|Circular Externa|Resolución)\s+\d+\s+de\s+\d{4}\b", "", MARCADOR.sub("", texto_cifras))
    estatico = re.sub(r"\b(19|20)\d{2}\b", "", estatico)
    estatico = re.sub(r"\bformatos?\s+\d+(?:\s*,\s*\d+)*(?:\s+y\s+\d+)?", "", estatico)  # formatos de la SFC
    estatico = re.sub(r"(?m)^\s*\d+\.\s", "", estatico)  # numeración de listas
    if re.search(r"\d", estatico):
        errores.append("contiene cifras literales (deben ir como marcadores)")
    if re.search(r"\b(nuestr[oa]s?|observamos|encontramos|leímos|creemos)\b", texto, re.I):
        errores.append("usa primera persona")
    if re.search(r"plan nacional de desarrollo|\bPND\b", texto, re.I):
        errores.append("menciona el PND")
    for expr in MARCADOR.findall(texto):
        p = expr.split(":")
        if p[0] not in OPS:
            errores.append(f"marcador desconocido {{{{{expr}}}}}")
            continue
        for x in [y for z in p[1:] for y in z.split("+")]:
            if x in entidades and not AGREGADOS.match(x):
                errores.append(f"cifra de una entidad '{x}' en {{{{{expr}}}}} (solo agregados)")
                continue
            if x in indicadores or x in entidades or x in PALABRAS_OK or re.fullmatch(r"\d{4}(-\d{2})?|\d{1,2}", x):
                continue
            errores.append(f"referencia inexistente '{x}' en {{{{{expr}}}}}")
    errores += reglas_de_estilo(texto)
    return errores


# Reglas de la guía de estilo (insumos-neobancos/guia-estilo-informes-cf.md), verificables:
MAX_PALABRAS_PARRAFO = 120     # objetivo 40-90
MAX_CIFRAS_PARRAFO = 6     # cada dato va al corte del informe y con el último dato (14-dic-2026)
MAX_PALABRAS_ORACION = 40      # objetivo <= 35
OPS_CIFRA = {"v", "crec", "crec_anual", "anual", "part", "ratio", "crec_rel", "veces", "crec12", "ratio_anual",
             "ytd", "crec_ytd", "ratio_ytd", "crec_pc", "crec12_pc", "crec_anual_pc", "crec_ytd_pc", "conc",
             "conc_aumento", "resultado"}
GENERICAS = ("evidencia la diversidad", "consolidándose como", "consolidandose como", "juega un papel",
             "cabe resaltar", "es importante destacar")


def reglas_de_estilo(texto: str) -> list[str]:
    errores = []
    parrafos = []
    for p in [p.strip() for p in re.split(r"\n\s*\n", texto) if p.strip()]:
        # Cada viñeta o punto numerado cuenta como un párrafo propio.
        parrafos += [l for l in re.split(r"\n(?=\s*(?:[-*]|\d+\.)\s)", p) if l.strip()]
    for par in parrafos:
        plano = MARCADOR.sub("X", par)
        palabras = len(plano.split())
        cifras = sum(1 for e in MARCADOR.findall(par) if e.split(":")[0] in OPS_CIFRA)
        inicio = " ".join(plano.split()[:6])
        if palabras > MAX_PALABRAS_PARRAFO:
            errores.append(f"párrafo de {palabras} palabras (máx. {MAX_PALABRAS_PARRAFO}): «{inicio}…»")
        if cifras > MAX_CIFRAS_PARRAFO:
            errores.append(f"párrafo con {cifras} cifras (máx. {MAX_CIFRAS_PARRAFO}): «{inicio}…»")
        for oracion in re.split(r"(?<=[.;:])\s+|(?<=[.;:]\*\*)\s+", plano):  # el título en negrilla cuenta aparte
            if len(oracion.split()) > MAX_PALABRAS_ORACION:
                errores.append(f"oración de {len(oracion.split())} palabras: «{' '.join(oracion.split()[:6])}…»")
    for g in GENERICAS:
        if g in texto.lower():
            errores.append(f"frase genérica: «{g}»")
    return errores


def validar_graficas(indicadores: set[str], entidades: set[str]) -> list[str]:
    """Títulos y notas de las gráficas: marcadores válidos y título presente."""
    import json
    errores = []
    for f in sorted(SECCIONES.glob("*.md")):
        for cuerpo in re.findall(r"```grafico\s*\n(.*?)```", f.read_text(encoding="utf-8"), re.S):
            spec = json.loads(cuerpo)
            if spec.get("tipo") == "fichas":
                errores.append(f"{f.name}: las fichas por entidad no se publican")
                continue
            if spec.get("tipo") in ("tabla_entidades", "universo"):
                continue
            ents = spec.get("entidades", []) + spec.get("comparadores", [])
            if spec.get("tipo") in ("barras", "lineas", "apiladas") and not spec.get("entidades"):
                errores.append(f"{f.name}: {spec.get('id')} debe listar las series agregadas en 'entidades'")
            for x in ents:
                if not AGREGADOS.match(x):
                    errores.append(f"{f.name}: {spec.get('id')} usa la entidad '{x}' (solo agregados)")
            if not spec.get("titulo"):
                errores.append(f"{f.name}: gráfica sin título ({spec.get('id')})")
            for campo in ("titulo", "nota", "rotulo"):
                for expr in MARCADOR.findall(spec.get(campo, "")):
                    p = expr.split(":")
                    malos = [x for x in p[1:] if not (x in indicadores or x in entidades or x in PALABRAS_OK
                                                      or re.fullmatch(r"\d{4}(-\d{2})?|\d{1,2}", x))]
                    if p[0] not in OPS or malos:
                        errores.append(f"{f.name}: marcador inválido en {campo} de {spec.get('id')}: {{{{{expr}}}}}")
    return errores


def validar_landing(indicadores: set[str], entidades: set[str]) -> list[str]:
    """Marcadores del landing (content/landing.yaml): válidos y solo de agregados."""
    import yaml
    ruta = RAIZ / "content" / "landing.yaml"
    if not ruta.exists():
        return []
    textos: list[str] = []

    def recorrer(x):
        if isinstance(x, str):
            textos.append(x)
        elif isinstance(x, dict):
            for v in x.values():
                recorrer(v)
        elif isinstance(x, list):
            for v in x:
                recorrer(v)
    recorrer(yaml.safe_load(ruta.read_text(encoding="utf-8")))
    errores = []
    for t in textos:
        for expr in MARCADOR.findall(t):
            p = expr.split(":")
            for x in p[1:]:
                if x in entidades and not AGREGADOS.match(x):
                    errores.append(f"landing: cifra de una entidad en {{{{{expr}}}}}")
                elif not (x in indicadores or x in entidades or x in PALABRAS_OK
                          or re.fullmatch(r"\d{4}(-\d{2})?|\d{1,2}", x)):
                    errores.append(f"landing: referencia inexistente '{x}' en {{{{{expr}}}}}")
            if p[0] not in OPS:
                errores.append(f"landing: marcador desconocido {{{{{expr}}}}}")
    return errores


# ---------------------------------------------------------------------------
# Afirmaciones fijas: frases de los textos que dependen del signo o del orden de una comparación.
# ---------------------------------------------------------------------------

class Cifras:
    """Evalúa marcadores numéricos con los datos procesados (solo agregados)."""

    def __init__(self, u: Universo):
        df = pd.read_parquet(PROC / "indicadores.parquet")
        df = df[df["entidad"].map(lambda x: bool(AGREGADOS.match(x)))]
        self.s = {k: g.set_index("fecha")["valor"].sort_index() for k, g in df.groupby(["indicador", "entidad"])}
        self.ult = df.groupby("indicador")["fecha"].max().to_dict()
        self.inf, self.base = u.inf["corte_informe"], u.inf["corte_base"]

    def fecha(self, ind, corte):
        if corte in ("informe", "", None):
            return self.inf
        if corte == "base":
            return self.base
        if corte == "ultimo":
            return self.ult.get(ind)
        if corte == "ultimo12":
            u = pd.Timestamp(self.ult.get(ind)) - pd.DateOffset(years=1)
            return (u + pd.offsets.MonthEnd(0)).strftime("%Y-%m-%d")
        return corte

    def v(self, ind, ent, corte="informe"):
        s, f = self.s.get((ind, ent)), self.fecha(ind, corte)
        if s is None or f is None:
            return None
        if f in s.index:
            return float(s[f])
        prev = s[s.index < f]
        if len(prev) and (pd.Timestamp(f) - pd.Timestamp(prev.index[-1])).days <= 95:
            return float(prev.iloc[-1])
        return None

    def ratio(self, num, den, ent, corte="informe"):
        a, b = self.v(num, ent, corte), self.v(den, ent, corte)
        return a / b if a is not None and b else None

    def crec(self, ind, ent):
        a, b = self.v(ind, ent, "informe"), self.v(ind, ent, "base")
        return a / b - 1 if a is not None and b else None

    def crec12(self, ind, ent):
        a, b = self.v(ind, ent, "ultimo"), self.v(ind, ent, "ultimo12")
        return a / b - 1 if a is not None and b else None

    def evaluar(self, expr: str):
        p = expr.strip().split(":")
        f = getattr(self, p[0], None)
        if f is None:
            raise ValueError(f"operación no soportada en afirmaciones: {p[0]}")
        return f(*p[1:])


def revisar_afirmaciones(u: Universo) -> list[tuple[bool, str]]:
    import yaml
    ruta = RAIZ / "content" / "afirmaciones.yaml"
    if not ruta.exists():
        return []
    c = Cifras(u)
    out = []
    for a in yaml.safe_load(ruta.read_text(encoding="utf-8")) or []:
        izq, op, der = a["condicion"].split()
        x = c.evaluar(izq)
        y = float(der) if re.fullmatch(r"-?[\d.]+", der) else c.evaluar(der)
        ok = x is not None and y is not None and {"<": x < y, ">": x > y, "<=": x <= y, ">=": x >= y}[op]
        out.append((ok, f"{'OK ' if ok else 'FALLA'} [{a['bloque']}] «{a['frase']}»: {a['condicion']} "
                        f"({'n.d.' if x is None else round(x, 4)} {op} {'n.d.' if y is None else round(y, 4)})"))
    return out


def resumen(u: Universo) -> str:
    c = Cifras(u)
    filas = [("Depósitos totales (billones)", "depositos_total", 1e12), ("Activos (billones)", "activo", 1e12),
             ("Cartera bruta (billones)", "cartera_bruta", 1e12), ("Clientes de ahorro (millones)", "clientes_ahorro", 1e6),
             ("Depósitos de bajo monto (millones)", "bm_cuentas", 1e6), ("Resultado del año (miles de millones)", "utilidad", 1e9),
             ("Solvencia (%)", "solvencia", 1)]
    out = ["| Cifra | Corte del informe | Último dato | Fecha del último dato | Variación 12 meses |", "|---|---|---|---|---|"]
    for nombre, ind, esc in filas:
        a, b, cr = c.v(ind, "universo", "informe"), c.v(ind, "universo", "ultimo"), c.crec12(ind, "universo")
        fmt = lambda x: "n.d." if x is None else f"{x / esc:,.1f}"
        out.append(f"| {nombre} | {fmt(a)} | {fmt(b)} | {c.ult.get(ind)} | {'n.d.' if cr is None else f'{cr:.1%}'} |")
    return "\n".join(out)


def main(argv: list[str]) -> int:
    cmd = argv[0] if argv else ""
    u = Universo()
    df = pd.read_parquet(PROC / "indicadores.parquet", columns=["indicador", "entidad"])
    indicadores, entidades = set(df["indicador"]), set(df["entidad"])
    if cmd == "cifras":
        t = tabla_cifras(u)
        ruta = PROC / "cifras_textos.csv"
        t.to_csv(ruta, index=False, encoding="utf-8")
        print(f"Cifras: {ruta} ({len(t)} filas). Corte del informe {u.inf['corte_informe']}, base {u.inf['corte_base']}.")
        for k, v in leer_bloques().items():
            print(f"- {k} ({v['archivo']})")
        return 0
    if cmd == "afirmaciones":
        r = revisar_afirmaciones(u)
        for _, linea in r:
            print(linea)
        fallas = sum(1 for ok, _ in r if not ok)
        print("Afirmaciones OK" if not fallas else f"{fallas} afirmación(es) dejaron de cumplirse: revisar el texto")
        return 1 if fallas else 0
    if cmd == "resumen":
        print(resumen(u))
        return 0
    if cmd == "validar":
        malos = 0
        for k, v in leer_bloques().items():
            errores = validar_texto(v["texto"], indicadores, entidades, v["tipo"], k)
            if errores:
                malos += 1
                print(f"✗ {k} ({v['archivo']}): {'; '.join(errores)}")
        for e in validar_graficas(indicadores, entidades) + validar_landing(indicadores, entidades):
            malos += 1
            print(f"✗ {e}")
        print("Textos OK" if not malos else f"{malos} problema(s)")
        return 1 if malos else 0
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
