/*
 * Informe vivo de Neobancos y Billeteras Digitales (Colombia Fintech).
 * Uso en WordPress (bloque "HTML personalizado"):
 *   <div id="cf-neobancos"></div>
 *   <script src="https://analistainvestigacion-star.github.io/neobancos-informe/embed.js" defer></script>
 * Lee data/informe.json del mismo lugar donde vive este script.
 *
 * Diseño: el mismo sistema visual de los landings de informes de Colombia Fintech (Cripto 2026):
 * hero navy, cifras en tarjetas sobre crema, cita destacada, índice numerado y cierre con cita sugerida.
 * Tipografías: Wasa y PP Supply Mono, servidas desde fonts/ (recortadas a latín).
 * Librerías: ECharts y marked, copiadas en vendor/ (sin depender de un CDN externo).
 *
 * El informe presenta la vertical en agregado (universo, grupos de licencia y sistema) y no compara
 * entidades. Cada gráfica y tarjeta indica cuántas entidades (n) hay detrás de la cifra; los datos de
 * cada entidad son públicos en datos.gov.co.
 */
(function () {
  "use strict";
  var script = document.currentScript;
  var BASE = script ? script.src.replace(/[^/]*$/, "").replace(/\?.*$/, "") : "./";
  var CDN = {
    echarts: BASE + "vendor/echarts.min.js",
    marked: BASE + "vendor/marked.min.js",
  };
  var C = {
    navy: "#2b3241", navy2: "#353d4f", mint: "#add5c2", lime: "#d2d691", cream: "#f9fae1",
    olive: "#888d71", oliveInk: "#5d6148", body: "#3b4152", muted: "#5a6070", line: "#e3e4cf",
    grid: "#ecede0", sage: "#9dc4ac", gris: "#b9bcc4",
  };
  // Color fijo por serie: la vertical siempre en navy; el sistema en oliva; los grupos en menta y lima.
  var COLOR_SERIE = { universo: C.navy, sis_ec: C.olive, sis_total: C.olive, sis_bancos: C.gris, sis_cf: C.sage,
    sis_sedpe: C.oliveInk, grupo_cf: C.mint, grupo_sedpe: C.lime };
  var PALETA = [C.navy, C.mint, C.olive, C.lime, C.sage, C.gris, C.oliveInk];
  var MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  var MESES_L = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre",
    "octubre", "noviembre", "diciembre"];

  function cargar(src) {
    return new Promise(function (ok, mal) {
      var s = document.createElement("script");
      s.src = src; s.onload = ok; s.onerror = mal; document.head.appendChild(s);
    });
  }
  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  // ------------------------------------------------------------------ datos
  var D = null;
  var NOMBRES = {};

  function serie(ind, ent) {
    return (D.series[ind] && D.series[ind][ent]) || [];
  }
  function resolverFecha(ind, corte) {
    if (!corte || corte === "informe") return D.meta.corte_informe;
    if (corte === "base") return D.meta.corte_base;
    if (corte === "ultimo") return D.ultimo[ind];
    if (corte === "ultimo12") {
      var u = D.ultimo[ind]; if (!u) return null;
      var d12 = new Date(Date.UTC(+u.slice(0, 4) - 1, +u.slice(5, 7), 0));
      return d12.toISOString().slice(0, 10);
    }
    if (/^\d{4}-\d{2}$/.test(corte)) {
      var d = new Date(Date.UTC(+corte.slice(0, 4), +corte.slice(5, 7), 0));
      return d.toISOString().slice(0, 10);
    }
    return corte;
  }
  // Valor en una fecha; para series trimestrales usa el último dato <= fecha (máx. 3 meses atrás).
  function valor(ind, ent, corte) {
    var f = resolverFecha(ind, corte), s = serie(ind, ent), mejor = null;
    for (var i = 0; i < s.length; i++) {
      if (s[i][0] === f) return s[i][1];
      if (s[i][0] < f && mesesEntre(s[i][0], f) <= 3) mejor = s[i][1];
    }
    return mejor;
  }
  function mesesEntre(a, b) {
    return (+b.slice(0, 4) - +a.slice(0, 4)) * 12 + (+b.slice(5, 7) - +a.slice(5, 7));
  }
  // Suma de un flujo en el año; solo si el total de la vertical tiene los 12 meses.
  function anual(ind, ent, anio) {
    var y = String(anio), meses = serie(ind, "universo").filter(function (p) { return p[0].slice(0, 4) === y; }).length;
    if (meses < 12) return null;
    var s = serie(ind, ent), t = 0, n = 0;
    for (var i = 0; i < s.length; i++) if (s[i][0].slice(0, 4) === y) { t += s[i][1]; n++; }
    return n ? t : null;
  }
  function anioInforme() { return +D.meta.corte_informe.slice(0, 4); }
  // Año corrido: suma de enero al último mes publicado; atras=1 da el mismo periodo del año anterior.
  function ytd(ind, ent, atras) {
    var u = D.ultimo[ind]; if (!u) return null;
    var y = +u.slice(0, 4) - (atras || 0), m = u.slice(5, 7), s = serie(ind, ent), t = 0, n = 0;
    for (var i = 0; i < s.length; i++) {
      var f = s[i][0];
      if (+f.slice(0, 4) === y && f.slice(5, 7) <= m) { t += s[i][1]; n++; }
    }
    return n ? t : null;
  }
  function crec12(ind, ent) {
    var fu = D.ultimo[ind], fa = fu ? (+fu.slice(0, 4) - 1) + fu.slice(4, 7) : null;
    var u1 = valor(ind, ent, "ultimo"), u0 = fa ? valor(ind, ent, fa) : null;
    return u1 !== null && u0 ? u1 / u0 - 1 : null;
  }
  function fechaDato(ind, ent, corte) {
    var f = resolverFecha(ind, corte), s = serie(ind, ent), mejor = null;
    for (var i = 0; i < s.length; i++) {
      if (s[i][0] === f) return f;
      if (s[i][0] < f && mesesEntre(s[i][0], f) <= 3) mejor = s[i][0];
    }
    return mejor;
  }

  // ------------------------------------------------------------- formatos
  var nf = function (d) { return new Intl.NumberFormat("es-CO", { maximumFractionDigits: d, minimumFractionDigits: d }); };
  function fmt(v, f) {
    if (v === null || v === undefined || isNaN(v)) return "n.d.";
    switch (f) {
      case "billones": return (v < 0 ? "-$" : "$") + nf(1).format(Math.abs(v) / 1e12) + " billones";
      case "milm": return (v < 0 ? "-$" : "$") + nf(0).format(Math.abs(v) / 1e9) + " mil millones";
      case "dec": return nf(1).format(v);
      case "millones": return nf(1).format(v / 1e6) + " millones";
      case "miles": return nf(0).format(v / 1e3) + " mil";
      case "pct": return nf(1).format(v * 100) + " %";
      case "tasa": return nf(1).format(v) + " % E.A.";
      case "pp": return nf(1).format(v * 100) + " p. p.";
      case "entero": return nf(0).format(v);
      default: return nf(0).format(v);
    }
  }
  function fmtFecha(f) {
    if (!f) return "n.d.";
    return MESES[+f.slice(5, 7) - 1] + "-" + f.slice(0, 4);
  }
  function fmtMes(f) {
    if (!f) return "n.d.";
    return MESES_L[+f.slice(5, 7) - 1] + " de " + f.slice(0, 4);
  }
  // Formato de los ejes. "max" es el mayor valor de la gráfica: define cuántos decimales hacen falta para
  // que las marcas no se repitan (p. ej. 0,3 % 0,6 % 0,9 % en lugar de 0% 1% 1%).
  function eje(f, max) {
    var dp = max === undefined ? 0 : Math.abs(max) < 0.02 ? 2 : Math.abs(max) < 0.1 ? 1 : 0;
    return {
      billones: function (v) { return nf(1).format(v / 1e12); },
      milm: function (v) { return nf(0).format(v / 1e9); },
      millones: function (v) { return nf(1).format(v / 1e6); },
      miles: function (v) { return nf(0).format(v / 1e3); },
      pct: function (v) { return nf(dp).format(v * 100) + " %"; },
      tasa: function (v) { return nf(1).format(v) + "%"; },
      indice: function (v) { return nf(0).format(v); },
    }[f] || function (v) { return nf(0).format(v); };
  }
  var UNIDAD = { billones: "Billones de pesos", milm: "Miles de millones de pesos", millones: "Millones",
    miles: "Miles", pct: "Porcentaje", tasa: "Porcentaje efectivo anual", indice: "Índice" };

  // ---------------------------------------------------------- marcadores
  // {{v:ind:ent:corte:fmt}}  {{crec:ind:ent}}  {{anual:ind:ent:anio:fmt}}  {{crec_anual:ind:ent}}
  // {{part:ind:ent:comp:corte}}  {{ratio:num:den:ent:corte:fmt}}  {{verbo:ind:ent}}  {{fecha:ind}}
  // {{mes:informe|base|ind}}  {{n_ent:ind:corte}}  {{crec_rel:ind:ent:comp}}  {{veces:ind:ent:comp}}
  // {{nombre:ent}}  {{corte}}  {{base}}  {{anio}}  {{csv}}
  function crec(ind, ent) {
    var a = valor(ind, ent, "informe"), b = valor(ind, ent, "base");
    return a !== null && b ? a / b - 1 : null;
  }
  function pc(ind, k) { var x = (D.panel || {})[ind]; return x && x[k] !== undefined ? x[k] : null; }
  // Número de entidades del universo con dato en una fecha (o la más cercana anterior, hasta 3 meses).
  function nEnt(ind, fecha) {
    var t = (D.n_entidades || {})[ind]; if (!t || !fecha) return null;
    if (t[fecha] !== undefined) return t[fecha];
    var mejor = null;
    Object.keys(t).sort().forEach(function (f) { if (f < fecha && mesesEntre(f, fecha) <= 3) mejor = t[f]; });
    return mejor;
  }
  function crecAnual(ind, ent) {
    var y = anioInforme(), a = anual(ind, ent, y), b = anual(ind, ent, y - 1);
    return a !== null && b ? a / b - 1 : null;
  }
  function marcador(expr) {
    var p = expr.trim().split(":"), op = p[0];
    try {
      switch (op) {
        case "v": return fmt(valor(p[1], p[2], p[3]), p[4]);
        case "crec": return fmt(crec(p[1], p[2]), "pct");
        case "crec_anual": return fmt(crecAnual(p[1], p[2]), "pct");
        case "ytd": return fmt(ytd(p[1], p[2], 0), p[3]);
        case "crec_ytd": {
          var y1 = ytd(p[1], p[2], 0), y0 = ytd(p[1], p[2], 1);
          return fmt(y1 !== null && y0 ? y1 / y0 - 1 : null, "pct");
        }
        case "ratio_ytd": {
          var rn = ytd(p[1], p[3], 0), rd = p[2].split("+").reduce(function (t, i) {
            var x = ytd(i, p[3], 0); return t === null || x === null ? null : t + x; }, 0);
          return fmt(rn !== null && rd ? rn / rd : null, p[4] || "pct");
        }
        case "veces_txt": {
          // {{veces_txt:ind:ent:comp[:ultimo]}} "cuatro" (redondeado), para frases como "cuatro veces más rápido".
          var a1, a2;
          if (p[4] === "ultimo") { a1 = crec12(p[1], p[2]); a2 = crec12(p[1], p[3]); }
          else { a1 = crec(p[1], p[2]); a2 = crec(p[1], p[3]); }
          if (a1 === null || !a2) return "n.d.";
          var k = Math.round(a1 / a2);
          return ["cero", "una", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez"][k] || String(k);
        }
        case "mes_en": {
          // Mes del dato que realmente se usa en un corte (p. ej. Fogafín no publica diciembre).
          return fmtMes(fechaDato(p[1], p[2] || "universo", p[3] || "informe"));
        }
        case "crec12": return fmt(crec12(p[1], p[2]), "pct");
        case "anual": return fmt(anual(p[1], p[2], p[3] === "informe" || !p[3] ? anioInforme() : p[3]), p[4]);
        case "part": {
          var a = valor(p[1], p[2], p[4]), b = valor(p[1], p[3], p[4]);
          return fmt(a !== null && b ? a / b : null, "pct");
        }
        case "ratio": {
          var n = valor(p[1], p[3], p[4]), d = valor(p[2], p[3], p[4]);
          return fmt(n !== null && d ? n / d : null, p[5] || "pct");
        }
        case "ratio_anual": {
          // {{ratio_anual:num:den:ent:anio:fmt}} cociente de las sumas del año (flujos); den puede ser "a+b".
          var y0 = p[4] === "informe" || !p[4] ? anioInforme() : p[4];
          var na = anual(p[1], p[3], y0), da = p[2].split("+").reduce(function (t, i) {
            var x = anual(i, p[3], y0); return t === null || x === null ? null : t + x; }, 0);
          return fmt(na !== null && da ? na / da : null, p[5] || "pct");
        }
        case "verbo": {
          var c = p[3] === "anual" ? crecAnual(p[1], p[2]) : p[3] === "ultimo" ? crec12(p[1], p[2]) : crec(p[1], p[2]);
          return c === null ? "varió" : c >= 0 ? "creció" : "se redujo";
        }
        // Panel constante: solo entidades con dato en las dos fechas (o periodos) comparadas.
        case "crec_pc": return fmt(pc(p[1], "crec"), "pct");
        case "crec12_pc": return fmt(pc(p[1], "crec12"), "pct");
        case "crec_anual_pc": return fmt(pc(p[1], "crec_anual"), "pct");
        case "crec_ytd_pc": return fmt(pc(p[1], "crec_ytd"), "pct");
        // Concentración: peso de la entidad más grande (sin identificarla).
        case "conc": return fmt(((D.concentracion || {})[p[1]] || {})[p[2] || "informe"], "pct");
        case "conc_aumento": return fmt(((D.concentracion || {})[p[1]] || {}).aumento, "pct");
        case "resultado": {
          var rv = valor(p[1], p[2], p[3]);
          if (rv === null) return "n.d.";
          return (rv >= 0 ? "una utilidad de " : "una pérdida de ") + fmt(Math.abs(rv), p[4] || "milm");
        }
        case "cmp": {
          var ca = valor(p[1], p[2], p[4]), cb = valor(p[1], p[3], p[4]);
          return ca === null || cb === null ? "n.d." : ca >= cb ? "mayor" : "menor";
        }
        case "cmp_ratio": {
          var ra = valor(p[1], p[3], p[5]), rb = valor(p[2], p[3], p[5]), sa = valor(p[1], p[4], p[5]), sb = valor(p[2], p[4], p[5]);
          return ra === null || !rb || sa === null || !sb ? "n.d." : ra / rb >= sa / sb ? "mayor" : "menor";
        }
        case "version": return fmtMes((D.meta.version || D.meta.generado.slice(0, 7)) + "-01");
        case "crec_rel": {
          var c1 = crec(p[1], p[2]), c2 = crec(p[1], p[3]);
          return fmt(c1 !== null && c2 !== null ? c1 - c2 : null, "pp");
        }
        case "veces": {
          var x1 = crec(p[1], p[2]), x2 = crec(p[1], p[3]);
          return x1 !== null && x2 ? nf(1).format(x1 / x2) : "n.d.";
        }
        case "n_ent": {
          // Entidades del universo con dato en esa fecha.
          var ne = nEnt(p[1], resolverFecha(p[1], p[2]));
          return ne === null ? "n.d." : String(ne);
        }
        case "fecha": return fmtFecha(D.ultimo[p[1]]);
        case "mes": return fmtMes(p[1] === "informe" || !p[1] ? D.meta.corte_informe : p[1] === "base" ? D.meta.corte_base : D.ultimo[p[1]]);
        case "nombre": return NOMBRES[p[1]] || p[1];
        case "corte": return fmtFecha(D.meta.corte_informe);
        case "base": return fmtFecha(D.meta.corte_base);
        case "anio": return String(anioInforme());
        case "csv": return BASE + "data/indicadores.csv";
        default: return "{{" + expr + "}}";
      }
    } catch (e) { return "n.d."; }
  }
  function rellenar(md) {
    return String(md || "").replace(/\{\{([^}]+)\}\}/g, function (_, e) { return marcador(e); }).replace(/E\.A\.\./g, "E.A.");
  }

  // ------------------------------------------------------------- gráficas
  function entidadesDe(spec) { return spec.entidades || ["universo"]; }
  function valorSpec(spec, ent, fecha) {
    if (spec.crec) return crec(spec.indicador, ent);
    if (spec.crec_anual) return crecAnual(spec.indicador, ent);
    if (spec.ratio) {
      var n = valor(spec.ratio[0], ent, fecha), d = valor(spec.ratio[1], ent, fecha);
      return n !== null && d ? n / d : null;
    }
    if (spec.anual) return anual(spec.indicador, ent, spec.anual === "informe" ? anioInforme() : spec.anual);
    return valor(spec.indicador, ent, fecha);
  }
  function colorDe(ent, i) { return COLOR_SERIE[ent] || PALETA[i % PALETA.length]; }

  function opcionesBase(spec) {
    return {
      color: PALETA,
      textStyle: { fontFamily: "inherit", color: C.body },
      grid: { left: 8, right: 20, top: 16, bottom: 8, containLabel: true },
      tooltip: { trigger: "axis", valueFormatter: function (v) { return fmt(v, spec.formato); } },
      legend: { show: false },  // la leyenda va en HTML, debajo del título (no se pagina en celular)
    };
  }

  // Barras horizontales: una por serie agregada (vertical, grupos, sistema).
  function barras(spec) {
    var f = spec.fecha || "informe", ind = spec.indicador || (spec.ratio && spec.ratio[0]);
    var datos = entidadesDe(spec).map(function (e, i) { return { e: e, v: valorSpec(spec, e, f), c: colorDe(e, i) }; })
      .filter(function (x) { return x.v !== null; });
    var o = opcionesBase(spec);
    o.tooltip.trigger = "item";
    var maxB = Math.max.apply(null, datos.map(function (x) { return Math.abs(x.v); }).concat([0]));
    o.yAxis = { type: "category", inverse: true, data: datos.map(function (x) { return NOMBRES[x.e] || x.e; }),
      axisTick: { show: false }, axisLine: { lineStyle: { color: C.line } }, axisLabel: { color: C.body, fontSize: 12 } };
    o.xAxis = { type: "value", axisLabel: { formatter: eje(spec.formato, maxB), color: C.muted, hideOverlap: true }, splitLine: { lineStyle: { color: C.grid } } };
    o.series = [{ type: "bar", barMaxWidth: 34, data: datos.map(function (x) { return { value: x.v, itemStyle: { color: x.c } }; }),
      itemStyle: { borderRadius: [0, 4, 4, 0] },
      label: { show: true, position: "right", formatter: function (p) { return fmt(p.value, spec.formato).replace(" E.A.", ""); }, color: C.navy, fontSize: 12, fontWeight: 500 } }];
    o.grid.right = 70;
    return { o: o, alto: Math.max(170, 52 * datos.length + 50), fecha: resolverFecha(ind, f), ind: ind,
      n: spec.crec ? [resolverFecha(ind, "base"), resolverFecha(ind, "informe")] : [resolverFecha(ind, f)] };
  }

  function lineas(spec) {
    var ents = entidadesDe(spec), fechas = {}, desde = spec.desde || spec.indice || "0000";
    var series = ents.map(function (e, i) {
      var pares = spec.part_de
        ? serie(spec.indicador, e).map(function (p) { var d = valor(spec.indicador, spec.part_de, p[0]); return [p[0], d ? p[1] / d : null]; })
        : spec.ratio
        ? serie(spec.ratio[0], e).map(function (p) { var d = valor(spec.ratio[1], e, p[0]); return [p[0], d ? p[1] / d : null]; })
        : serie(spec.indicador, e);
      pares = pares.filter(function (p) { return p[0] >= desde; });
      if (spec.indice) {
        // Índice base 100 en la fecha indicada: compara ritmos de crecimiento de series de tamaños muy distintos.
        var b0 = pares.length && pares[0][0] === spec.indice ? pares[0][1] : null;
        pares = b0 ? pares.map(function (p) { return [p[0], p[1] / b0 * 100]; }) : [];
      }
      pares.forEach(function (p) { fechas[p[0]] = 1; });
      return { name: NOMBRES[e] || e, type: "line", showSymbol: false, data: pares, connectNulls: true,
        color: colorDe(e, i), lineStyle: { width: e === "universo" ? 3.2 : 2, type: /^sis_/.test(e) ? "solid" : "solid" },
        emphasis: { focus: "series" } };
    }).filter(function (s) { return s.data.length; });
    var o = opcionesBase(spec);
    var maxL = 0;
    series.forEach(function (s) { s.data.forEach(function (p) { if (p[1] !== null && Math.abs(p[1]) > maxL) maxL = Math.abs(p[1]); }); });
    var angosto = window.innerWidth < 600;
    o.xAxis = { type: "time", splitNumber: angosto ? 3 : 6,
      axisLabel: { color: C.muted, fontSize: 11, hideOverlap: true,
        formatter: function (v) { var d = new Date(v); return MESES[d.getUTCMonth()] + " " + String(d.getUTCFullYear()).slice(2); } },
      axisLine: { lineStyle: { color: C.line } }, splitLine: { show: false } };
    o.yAxis = { type: "value", axisLabel: { formatter: eje(spec.indice ? "indice" : spec.formato, spec.indice ? undefined : maxL), color: C.muted, hideOverlap: true },
      splitLine: { lineStyle: { color: C.grid } }, scale: !!spec.escala_libre || !!spec.indice };
    if (spec.formato === "pct" && !spec.indice && spec.escala_libre) { o.yAxis.scale = false; o.yAxis.min = 0; }
    if (spec.indice) o.tooltip.valueFormatter = function (v) { return nf(1).format(v); };
    o.series = series;
    var fs = Object.keys(fechas).sort(), ult = fs[fs.length - 1];
    var indL = spec.indicador || (spec.ratio && spec.ratio[0]);
    var pri = (series[0] && series[0].data[0] && series[0].data[0][0]) || fs[0];
    return { o: o, alto: angosto ? 300 : 340, fecha: ult, ind: indL, n: [pri, ult] };
  }

  // Composición: una barra por serie agregada, apilando varios indicadores (p. ej. depósitos por producto).
  function apiladas(spec) {
    var f = spec.fecha || "informe", ents = entidadesDe(spec);
    var orden = ents.map(function (e) {
      return { e: e, t: spec.indicadores.reduce(function (a, i) { return a + (valor(i.id, e, f) || 0); }, 0) };
    }).filter(function (x) { return x.t > 0; });
    var o = opcionesBase(spec);
    o.tooltip.trigger = "axis";
    o.color = [C.navy, C.mint, C.lime, C.olive, C.sage, C.gris];
    o.yAxis = { type: "category", inverse: true, data: orden.map(function (x) { return NOMBRES[x.e] || x.e; }), axisTick: { show: false },
      axisLabel: { color: C.body, fontSize: 12 }, axisLine: { lineStyle: { color: C.line } } };
    o.xAxis = { type: "value", axisLabel: { formatter: eje(spec.proporcion ? "pct" : spec.formato), color: C.muted },
      splitLine: { lineStyle: { color: C.grid } }, max: spec.proporcion ? 1 : null };
    o.series = spec.indicadores.map(function (i, k) {
      return { name: i.nombre, type: "bar", stack: "t", barMaxWidth: 34, data: orden.map(function (x) {
        var v = valor(i.id, x.e, f) || 0; return spec.proporcion ? v / x.t : v; }),
        label: { show: !!spec.proporcion, position: "inside", fontSize: 11, color: k === 0 ? "#fff" : C.navy,
          formatter: function (q) { return q.value >= 0.05 ? nf(0).format(q.value * 100) + " %" : ""; } } };
    });
    if (spec.proporcion) o.tooltip.valueFormatter = function (v) { return fmt(v, "pct"); };
    return { o: o, alto: Math.max(150, 56 * orden.length + 50), fecha: resolverFecha(spec.indicadores[0].id, f),
      ind: spec.indicadores[0].id, n: [resolverFecha(spec.indicadores[0].id, f)] };
  }

  function rangos(spec) {
    var t = D.tablas.rangos_saldo || {}, fechas = Object.keys(t).sort();
    var f = spec.fecha === "ultimo" ? fechas[fechas.length - 1] : (fechas.indexOf(D.meta.corte_informe) >= 0 ? D.meta.corte_informe : fechas[fechas.length - 1]);
    var filas = t[f] || [], total = filas.reduce(function (a, r) { return a + r.cuentas; }, 0);
    // Tres grupos: hasta 3 SMMLV, más de 3 y hasta 11, más de 11 (el detalle por tramo no se ve en una gráfica).
    var grupos = [["Hasta 3 SMMLV", 0], ["Más de 3 y hasta 11 SMMLV", 0], ["Más de 11 SMMLV", 0]];
    filas.forEach(function (r) {
      var m = /Mas de (\d+)/.exec(r.rango), desde = m ? +m[1] : 0;
      grupos[desde === 0 ? 0 : desde < 11 ? 1 : 2][1] += r.cuentas;
    });
    var o = opcionesBase({ formato: "pct" });
    o.tooltip.trigger = "item";
    o.yAxis = { type: "category", inverse: true, data: grupos.map(function (g) { return g[0]; }), axisTick: { show: false },
      axisLabel: { color: C.body, fontSize: 12 }, axisLine: { lineStyle: { color: C.line } } };
    o.xAxis = { type: "value", max: 1, axisLabel: { formatter: eje("pct"), color: C.muted }, splitLine: { lineStyle: { color: C.grid } } };
    o.series = [{ type: "bar", barMaxWidth: 34, data: grupos.map(function (g) { return total ? g[1] / total : 0; }),
      itemStyle: { color: C.navy, borderRadius: [0, 4, 4, 0] },
      label: { show: true, position: "right", color: C.navy, fontSize: 12, fontWeight: 500, formatter: function (q) { return fmt(q.value, "pct"); } } }];
    o.grid.right = 70;
    o.tooltip.valueFormatter = function (v) { return fmt(v, "pct"); };
    return { o: o, alto: 200, fecha: f, ind: "clientes_dep_total", n: [f] };
  }

  function cdtPlazos(spec) {
    // Tasa promedio de los CDT emitidos por plazo: la vertical frente a los establecimientos de crédito.
    var t = D.tablas.cdt_plazos || {}, fechas = Object.keys(t).sort();
    var f = spec.fecha === "informe" && t[D.meta.corte_informe] ? D.meta.corte_informe : fechas[fechas.length - 1];
    var filas = (t[f] || []).filter(function (r) { return r.tasa_s !== null && r.tasa_u !== null; });
    var o = opcionesBase({ formato: "tasa" });
    o.xAxis = { type: "category", data: filas.map(function (r) { return r.plazo.replace("Entre ", "").replace(" Dias", " d").replace("A ", "").replace(" Y ", "-"); }), axisLabel: { rotate: 35, fontSize: 10, color: C.muted } };
    o.yAxis = { type: "value", min: 0, axisLabel: { formatter: eje("tasa"), color: C.muted }, splitLine: { lineStyle: { color: C.grid } } };
    o.series = [
      { name: NOMBRES.universo, type: "bar", data: filas.map(function (r) { return r.tasa_u; }), itemStyle: { color: C.navy } },
      { name: NOMBRES.sis_ec, type: "bar", data: filas.map(function (r) { return r.tasa_s; }), itemStyle: { color: C.olive } },
    ];
    return { o: o, alto: 340, fecha: f, ind: "cdt_emitido", n: [f] };
  }

  var TIPOS = { barras: barras, lineas: lineas, apiladas: apiladas, rangos: rangos, cdt_plazos: cdtPlazos };

  // Universo: nombres y licencia, sin cifras.
  function listaEntidades() {
    var porGrupo = {};
    D.entidades.forEach(function (e) { (porGrupo[e.licencia] = porGrupo[e.licencia] || []).push(e); });
    return '<div class="nb-universo">' + Object.keys(porGrupo).map(function (lic) {
      return '<div class="nb-uni-g"><p class="nb-mono">' + esc(lic) + " · " + porGrupo[lic].length + '</p><ul>' +
        porGrupo[lic].map(function (e) {
          return "<li>" + esc(e.marca) + (e.licencia_2026 ? ' <span class="nb-tag">2026</span>' : "") + "</li>";
        }).join("") + "</ul></div>";
    }).join("") + "</div>";
  }

  function csvDe(chart) {
    var o = chart.getOption(), filas = [];
    var val = function (v) { return v && v.value !== undefined ? v.value : v; };
    if (o.yAxis && o.yAxis[0] && o.yAxis[0].type === "category") {
      filas.push(["categoria"].concat(o.series.map(function (s) { return s.name || "valor"; })).join(","));
      o.yAxis[0].data.forEach(function (c, i) {
        filas.push(['"' + c + '"'].concat(o.series.map(function (s) { return val(s.data[i]); })).join(","));
      });
    } else if (o.xAxis && o.xAxis[0] && o.xAxis[0].type === "category") {
      filas.push(["categoria"].concat(o.series.map(function (s) { return s.name || "valor"; })).join(","));
      o.xAxis[0].data.forEach(function (c, i) { filas.push(['"' + c + '"'].concat(o.series.map(function (s) { return val(s.data[i]); })).join(",")); });
    } else {
      filas.push("serie,fecha,valor");
      o.series.forEach(function (s) { s.data.forEach(function (p) { filas.push('"' + s.name + '",' + p[0] + "," + p[1]); }); });
    }
    return filas.join("\n");
  }

  function montarGrafica(nodo, spec) {
    if (spec.tipo === "tabla_entidades" || spec.tipo === "universo") { nodo.outerHTML = listaEntidades(); return; }
    var r = TIPOS[spec.tipo](spec);
    var fig = document.createElement("figure");
    fig.className = "nb-fig";
    var fuente = spec.fuente || D.fuente_indicador[spec.indicador || (spec.ratio && spec.ratio[0]) || (spec.indicadores && spec.indicadores[0].id)] ||
      (spec.tipo === "rangos" ? "SFC, captaciones por rangos" : spec.tipo === "cdt_plazos" ? "SFC, tasas de captación por monto (formato 441)" : "");
    var unidad = spec.indice ? "Índice " + fmtFecha(spec.indice) + " = 100" : spec.proporcion ? "Participación (%)" : (spec.unidad || UNIDAD[spec.formato] || "");
    fig.innerHTML = (spec.rotulo ? '<p class="nb-mono nb-rotulo">' + rellenar(spec.rotulo) + "</p>" : "") +
      '<figcaption class="nb-tit">' + rellenar(spec.titulo || "") + "</figcaption>" +
      (unidad ? '<p class="nb-unidad">' + unidad + "</p>" : "") + leyenda(r.o) +
      '<div class="nb-canvas" style="height:' + r.alto + 'px"></div>' +
      '<div class="nb-pie"><p>Fuente: ' + fuente + "; cálculos de Colombia Fintech. Corte: " + fmtFecha(r.fecha) + "." +
      nTexto(spec.n_indicador || r.ind, r.n || [r.fecha]) + (spec.nota ? " " + rellenar(spec.nota) : "") +
      '</p><button type="button" class="nb-csv">Descargar datos</button></div>';
    nodo.replaceWith(fig);
    var ch = window.echarts.init(fig.querySelector(".nb-canvas"), null, { renderer: "svg" });
    ch.setOption(r.o);
    new ResizeObserver(function () { ch.resize(); }).observe(fig);
    fig.querySelector(".nb-csv").addEventListener("click", function () {
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob(["﻿" + csvDe(ch)], { type: "text/csv" }));
      a.download = (spec.id || spec.indicador || "grafica") + ".csv"; a.click();
    });
  }

  // Leyenda en HTML: se acomoda en varias filas y nunca esconde la serie del sistema.
  function leyenda(o) {
    var ss = (o.series || []).filter(function (s) { return s.name; });
    if (ss.length < 2) return "";
    return '<ul class="nb-leg">' + ss.map(function (s, i) {
      var col = s.color || (s.itemStyle && s.itemStyle.color) || (o.color || PALETA)[i % (o.color || PALETA).length];
      return '<li><span style="background:' + col + '"></span>' + esc(s.name) + "</li>";
    }).join("") + "</ul>";
  }
  // "n = X entidades": cuántas entidades de la vertical hay detrás de la cifra (en una o dos fechas).
  function nTexto(ind, fechas) {
    if (!ind) return "";
    var ns = fechas.map(function (f) { return nEnt(ind, f); });
    if (ns.some(function (x) { return x === null; })) return "";
    var txt = ns.length > 1 && ns[0] !== ns[1]
      ? " Vertical: n = " + ns[0] + " entidades en " + fmtFecha(fechas[0]) + " y " + ns[1] + " en " + fmtFecha(fechas[1]) + "."
      : " Vertical: n = " + ns[ns.length - 1] + " entidad" + (ns[ns.length - 1] === 1 ? "" : "es") + ".";
    if (Math.min.apply(null, ns) <= 3) txt += ' <span class="nb-pocas">Cifra calculada con pocas entidades: refleja sobre todo a cada una de ellas.</span>';
    return txt;
  }
  // n de una tarjeta: el indicador del primer marcador de su valor, al corte del informe y al último dato.
  function nTarjeta(c) {
    var m = /\{\{(\w+):(\w+)/.exec(c.valor || ""); if (!m) return "";
    var ind = m[2], fi = resolverFecha(ind, "informe"), fu = resolverFecha(ind, "ultimo");
    var a = nEnt(ind, fi), b = nEnt(ind, fu);
    if (a === null) return "";
    return "n = " + a + " entidades" + (c.reciente && b !== null ? " (" + fmtFecha(fi) + ") · " + b + " (" + fmtFecha(fu) + ")" : "") +
      (Math.min(a, b === null ? a : b) <= 3 ? " · pocas entidades" : "");
  }

  // Cifras destacadas dentro de un capítulo: ```cifras [{"valor":"{{...}}","texto":"...","fuente":"..."}]```
  function cifras(lista) {
    return '<div class="nb-stats nb-stats-in">' + lista.map(tarjeta).join("") + "</div>";
  }
  function tarjeta(c) {
    return '<div class="nb-stat"><p class="nb-stat-v">' + rellenar(c.valor) +
      (c.unidad ? ' <span class="nb-stat-u">' + rellenar(c.unidad) + "</span>" : "") +
      (c.vs ? ' <span class="nb-stat-vs">' + rellenar(c.vs) + "</span>" : "") + "</p>" +
      '<p class="nb-stat-l">' + rellenar(c.texto) + "</p>" +
      (c.reciente ? '<p class="nb-stat-l2">' + rellenar(c.reciente) + "</p>" : "") +
      (c.fuente ? '<p class="nb-stat-src">Fuente: ' + rellenar(c.fuente) + "</p>" : "") +
      (nTarjeta(c) ? '<p class="nb-stat-n">' + nTarjeta(c) + "</p>" : "") + "</div>";
  }

  // --------------------------------------------------------------- estilos
  var FUENTES = [["CF Wasa", "Wasa-Light", 300], ["CF Wasa", "Wasa-Regular", 400], ["CF Wasa", "Wasa-Medium", 500],
    ["CF Supply Mono", "PPSupplyMono-Medium", 500]].map(function (f) {
    return "@font-face{font-family:'" + f[0] + "';src:url(" + BASE + "fonts/" + f[1] + ".woff2) format('woff2');font-weight:" + f[2] + ";font-style:normal;font-display:swap}";
  }).join("");
  var CSS = [
    FUENTES,
    "#cf-neobancos{--navy:#2b3241;--navy2:#353d4f;--mint:#add5c2;--lime:#d2d691;--cream:#f9fae1;--olive:#888d71;--olive-ink:#5d6148;",
    "--body:#3b4152;--muted:#5a6070;--line:#e3e4cf;--sans:'CF Wasa','Helvetica Neue',Arial,sans-serif;",
    "--mono:'CF Supply Mono',ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;",
    "font-family:var(--sans);font-weight:400;color:var(--body);background:#fff;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:clip}",
    "#cf-neobancos *{box-sizing:border-box}",
    "#cf-neobancos p,#cf-neobancos li{color:inherit;margin:0}",
    "#cf-neobancos h1,#cf-neobancos h2,#cf-neobancos h3,#cf-neobancos h4{font-family:var(--sans);color:var(--navy);margin:0;padding:0;line-height:1.12;font-weight:500;text-transform:none;letter-spacing:-.015em}",
    "#cf-neobancos ul,#cf-neobancos ol{margin:0;padding:0}",
    "#cf-neobancos a{color:inherit}",
    "#cf-neobancos .nb-mono{font-family:var(--mono);font-weight:500;font-size:.78rem;letter-spacing:.16em;text-transform:uppercase}",
    "#cf-neobancos .nb-inner{max-width:1140px;margin:0 auto}",
    // botones
    "#cf-neobancos .nb-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;font-family:var(--sans);font-size:1rem;font-weight:500;padding:15px 28px;border-radius:999px;border:1px solid transparent;cursor:pointer;text-decoration:none;transition:transform .15s,box-shadow .15s,background-color .15s}",
    "#cf-neobancos .nb-btn-p{background:var(--lime);color:var(--navy);box-shadow:0 2px 10px rgba(0,0,0,.2)}",
    "#cf-neobancos .nb-btn-p:hover,#cf-neobancos .nb-btn-p:focus{background:var(--cream);transform:translateY(-2px);box-shadow:0 8px 22px rgba(0,0,0,.25)}",
    "#cf-neobancos .nb-btn-g{background:transparent;color:#fff;border-color:rgba(255,255,255,.38)}",
    "#cf-neobancos .nb-btn-g:hover,#cf-neobancos .nb-btn-g:focus{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.65)}",
    "#cf-neobancos .nb-btn-lg{font-size:1.08rem;padding:18px 38px}",
    // hero
    "#cf-neobancos .nb-hero{position:relative;isolation:isolate;overflow:hidden;padding:110px 40px 90px;background:radial-gradient(70% 90% at 88% 100%,rgba(173,213,194,.30),rgba(173,213,194,0) 70%),linear-gradient(160deg,var(--navy) 45%,#34404f 100%)}",
    "#cf-neobancos .nb-waves{position:absolute;inset:0;z-index:-1;pointer-events:none}#cf-neobancos .nb-waves svg{width:100%;height:100%;display:block}",
    "#cf-neobancos .nb-hero-in{max-width:1140px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:60px;align-items:center}",
    "#cf-neobancos .nb-eyebrow{color:var(--lime);margin-bottom:22px}",
    "#cf-neobancos .nb-title{color:#fff;font-size:clamp(2rem,1.1rem + 3vw,3.6rem);margin-bottom:14px}",
    "#cf-neobancos .nb-tagline{color:var(--mint);font-size:clamp(1.15rem,1rem + .6vw,1.5rem);font-weight:300;margin-bottom:24px}",
    "#cf-neobancos .nb-lede{color:rgba(255,255,255,.84);font-size:1.08rem;font-weight:300;line-height:1.7;max-width:40em;margin-bottom:26px}",
    "#cf-neobancos .nb-specs{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:30px;list-style:none}",
    "#cf-neobancos .nb-specs li{font-family:var(--mono);font-weight:500;font-size:.74rem;letter-spacing:.12em;text-transform:uppercase;color:var(--cream);background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:7px 14px}",
    "#cf-neobancos .nb-cta{display:flex;flex-wrap:wrap;gap:14px}",
    // portada (tarjeta a la derecha del hero)
    "#cf-neobancos .nb-cover{justify-self:end;width:100%;max-width:380px;aspect-ratio:3/4;border-radius:4px;padding:30px 28px;display:flex;flex-direction:column;background:linear-gradient(160deg,var(--cream) 0%,#eef0c4 55%,var(--lime) 100%);box-shadow:0 22px 60px rgba(0,0,0,.45),0 2px 6px rgba(0,0,0,.3);position:relative;overflow:hidden}",
    "#cf-neobancos .nb-cover-marca{font-weight:500;color:var(--navy);font-size:.95rem;line-height:1.1;margin-bottom:auto}",
    "#cf-neobancos .nb-cover-k{color:var(--olive-ink);font-size:.62rem;margin-bottom:10px}",
    "#cf-neobancos .nb-cover-t{color:var(--navy);font-size:1.7rem;line-height:1.08;font-weight:500;margin-bottom:10px}",
    "#cf-neobancos .nb-cover-s{color:var(--olive-ink);font-size:.95rem;margin-bottom:22px}",
    "#cf-neobancos .nb-cover-n{border-top:1px solid rgba(43,50,65,.2);padding-top:14px;display:flex;justify-content:space-between;align-items:baseline;gap:10px}",
    "#cf-neobancos .nb-cover-n b{font-size:2.2rem;font-weight:500;color:var(--navy);letter-spacing:-.02em;line-height:1;white-space:nowrap}",
    "#cf-neobancos .nb-cover-n span{font-size:.8rem;color:var(--olive-ink);text-align:right;max-width:12em;line-height:1.35}",
    "#cf-neobancos .nb-cover svg{position:absolute;right:-40px;top:70px;width:240px;opacity:.55}",
    // cifras
    "#cf-neobancos .nb-sec-stats{background:var(--cream);padding:80px 40px}",
    "#cf-neobancos .nb-kicker{color:var(--olive-ink);margin-bottom:14px}",
    "#cf-neobancos .nb-h2{font-size:clamp(1.6rem,1.15rem + 1.5vw,2.4rem);margin-bottom:14px}",
    "#cf-neobancos .nb-h2-sub{color:var(--muted);font-size:1.05rem;font-weight:300;max-width:52em;margin-bottom:40px}",
    "#cf-neobancos .nb-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}",
    "#cf-neobancos .nb-stat{background:#fff;border-radius:6px;padding:28px 26px 26px;box-shadow:0 2px 10px rgba(43,50,65,.06);border-top:4px solid var(--lime);display:flex;flex-direction:column}",
    "#cf-neobancos .nb-stat:nth-child(3n+2){border-top-color:var(--mint)}#cf-neobancos .nb-stat:nth-child(3n){border-top-color:var(--olive)}",
    "#cf-neobancos .nb-stat-v{font-weight:500;font-size:clamp(2rem,1.4rem + 2vw,2.9rem);line-height:1.02;letter-spacing:-.02em;color:var(--navy);margin-bottom:14px}",
    "#cf-neobancos .nb-stat-u{font-size:.5em;font-weight:400;letter-spacing:0}",
    "#cf-neobancos .nb-stat-vs{font-size:.42em;font-weight:400;color:var(--muted);letter-spacing:0}",
    "#cf-neobancos .nb-stat-l{font-size:1rem;line-height:1.55;margin-bottom:16px}",
    "#cf-neobancos .nb-stat-l2{font-size:.84rem;line-height:1.5;color:var(--muted);margin:-6px 0 14px;padding-top:10px;border-top:1px solid var(--line)}",
    "#cf-neobancos .nb-stat-l2 b{color:var(--navy);font-weight:500}",
    "#cf-neobancos .nb-stat-n{margin-top:auto;padding-top:8px;font-family:var(--mono);font-size:.64rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}",
    "#cf-neobancos .nb-stat-src+.nb-stat-n{margin-top:6px}",
    "#cf-neobancos .nb-stats-src{margin-top:22px;line-height:1.6}",
    "#cf-neobancos .nb-stat-src{margin-top:auto;font-family:var(--mono);font-weight:500;font-size:.68rem;letter-spacing:.1em;text-transform:uppercase;color:var(--olive-ink)}",
    // cita
    "#cf-neobancos .nb-quote{position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(120deg,var(--cream) 0%,var(--lime) 100%);padding:90px 40px}",
    "#cf-neobancos .nb-quote .nb-inner{max-width:940px}",
    "#cf-neobancos .nb-quote blockquote{border:0;background:none;padding:0;margin:0;quotes:none;font-style:normal}",
    "#cf-neobancos .nb-quote blockquote::before,#cf-neobancos .nb-quote blockquote::after{content:none;display:none}",
    "#cf-neobancos .nb-quote blockquote p{font-weight:400;font-size:clamp(1.6rem,1.05rem + 2.1vw,2.75rem);line-height:1.2;letter-spacing:-.015em;color:var(--navy)}",
    "#cf-neobancos .nb-quote figcaption{margin-top:26px;color:var(--olive-ink)}",
    // contenido
    "#cf-neobancos .nb-toc{background:#fff;padding:80px 40px}",
    "#cf-neobancos .nb-chapters{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 48px;list-style:none}",
    "#cf-neobancos .nb-chapters li{display:grid;grid-template-columns:58px 1fr;gap:6px 18px;padding-top:22px;border-top:1px solid var(--line)}",
    "#cf-neobancos .nb-ch-num{grid-row:span 3;font-family:var(--mono);font-weight:500;font-size:1.9rem;line-height:1;color:var(--olive-ink)}",
    "#cf-neobancos .nb-ch-t{font-size:1.18rem;font-weight:500;color:var(--navy)}",
    "#cf-neobancos .nb-ch-d{font-size:.98rem;line-height:1.6;color:var(--muted)}",
    "#cf-neobancos .nb-ch-a{color:var(--olive-ink);font-size:.68rem;text-decoration:none}#cf-neobancos .nb-ch-a:hover{text-decoration:underline}",
    // capítulos del informe
    "#cf-neobancos .nb-cap{padding:72px 40px;border-top:1px solid var(--line)}",
    "#cf-neobancos .nb-cap:nth-of-type(even){background:#fcfcf6}",
    "#cf-neobancos .nb-cap-in{max-width:860px;margin:0 auto}",
    "#cf-neobancos .nb-cap-k{color:var(--olive-ink);margin-bottom:12px}",
    "#cf-neobancos .nb-cap h2{font-size:clamp(1.6rem,1.15rem + 1.5vw,2.4rem);margin-bottom:18px}",
    "#cf-neobancos .nb-cap h3{font-size:1.3rem;margin:44px 0 12px}",
    "#cf-neobancos .nb-cap h4{font-size:1.05rem;margin:28px 0 8px}",
    "#cf-neobancos .nb-cap p{font-size:1.04rem;line-height:1.72;margin:0 0 16px;color:var(--body)}",
    "#cf-neobancos .nb-cap ul,#cf-neobancos .nb-cap ol{margin:0 0 18px 1.2em;padding:0}#cf-neobancos .nb-cap li{margin:0 0 10px;line-height:1.65;font-size:1.02rem}",
    "#cf-neobancos .nb-cap strong{color:var(--navy);font-weight:500}",
    "#cf-neobancos .nb-cap a{color:var(--navy);text-decoration:underline;text-decoration-color:var(--olive);text-underline-offset:3px}",
    "#cf-neobancos .nb-cap blockquote{margin:28px 0;padding:22px 26px;background:var(--cream);border-left:4px solid var(--lime);border-radius:0 6px 6px 0}",
    "#cf-neobancos .nb-cap blockquote p{margin:0;color:var(--navy);font-size:1.08rem}",
    "#cf-neobancos .nb-cap .nb-lead{font-size:1.2rem;line-height:1.6;color:var(--navy);font-weight:300;margin-bottom:26px}",
    "#cf-neobancos .nb-stats-in{grid-template-columns:repeat(auto-fit,minmax(220px,1fr));margin:28px 0 32px}",
    "#cf-neobancos .nb-stats-in .nb-stat-v{font-size:clamp(1.6rem,1.2rem + 1.2vw,2.2rem)}",
    "#cf-neobancos .nb-stats-in .nb-stat-l{font-size:.95rem;margin-bottom:0}",
    "#cf-neobancos table{border-collapse:collapse;width:100%;font-size:.95rem;margin:12px 0 24px;background:transparent}",
    "#cf-neobancos th,#cf-neobancos td{text-align:left;padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:top}",
    "#cf-neobancos th{color:var(--navy);font-weight:500;background:var(--cream)}#cf-neobancos tr{background:transparent!important}",
    // gráficas
    "#cf-neobancos .nb-fig{margin:30px 0;padding:24px 24px 18px;background:#fff;border-radius:6px;box-shadow:0 2px 10px rgba(43,50,65,.06);border-top:4px solid var(--lime)}",
    "#cf-neobancos .nb-rotulo{color:var(--olive-ink);font-size:.68rem;margin-bottom:8px}",
    "#cf-neobancos .nb-tit{font-weight:500;color:var(--navy);font-size:1.15rem;line-height:1.3}",
    "#cf-neobancos .nb-unidad{font-size:.82rem;color:var(--muted);margin:4px 0 6px}",
    "#cf-neobancos .nb-pie{display:flex;justify-content:space-between;gap:14px;align-items:flex-start;margin-top:10px}",
    "#cf-neobancos .nb-pie p{font-size:.8rem;line-height:1.5;color:var(--muted);margin:0}",
    "#cf-neobancos .nb-pocas{color:var(--olive-ink);font-weight:500}",
    "#cf-neobancos .nb-leg{list-style:none;display:flex;flex-wrap:wrap;gap:6px 16px;margin:6px 0 4px!important;padding:0}",
    "#cf-neobancos .nb-leg li{display:flex;align-items:center;gap:7px;font-size:.82rem;color:var(--body);margin:0}",
    "#cf-neobancos .nb-leg span{width:14px;height:8px;border-radius:2px;display:inline-block}",
    "#cf-neobancos .nb-tabla{margin:12px 0 24px}#cf-neobancos .nb-tabla-in{overflow-x:auto;-webkit-overflow-scrolling:touch}",
    "#cf-neobancos .nb-tabla table{margin:0;min-width:560px}#cf-neobancos .nb-desliza{display:none;font-size:.8rem;color:var(--olive-ink);margin:0 0 6px}",
    "#cf-neobancos .nb-end-dic{margin-top:16px}#cf-neobancos .nb-end-dic a{color:var(--mint);font-size:.92rem}",
    "#cf-neobancos .nb-arriba{position:fixed;right:18px;bottom:18px;z-index:50;background:var(--navy);color:#fff;text-decoration:none;font-family:var(--mono);font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;padding:10px 14px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.25);opacity:0;pointer-events:none;transition:opacity .2s}",
    "#cf-neobancos .nb-arriba.nb-visible{opacity:1;pointer-events:auto}",
    "#cf-neobancos .nb-csv{border:1px solid var(--line);background:var(--cream);color:var(--navy);border-radius:999px;padding:6px 14px;cursor:pointer;font:inherit;font-size:.78rem;white-space:nowrap}",
    "#cf-neobancos .nb-csv:hover{background:var(--lime)}",
    // universo
    "#cf-neobancos .nb-universo{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin:22px 0 30px}",
    "#cf-neobancos .nb-uni-g{background:var(--cream);border-radius:6px;padding:18px 20px}",
    "#cf-neobancos .nb-uni-g .nb-mono{color:var(--olive-ink);font-size:.66rem;margin-bottom:10px}",
    "#cf-neobancos .nb-uni-g ul{list-style:none;margin:0}#cf-neobancos .nb-uni-g li{font-size:1rem;color:var(--navy);margin:0 0 4px}",
    "#cf-neobancos .nb-tag{font-family:var(--mono);font-size:.62rem;letter-spacing:.08em;background:var(--lime);color:var(--navy);border-radius:999px;padding:2px 7px;vertical-align:middle}",
    // cierre
    "#cf-neobancos .nb-end{background:radial-gradient(60% 120% at 50% 120%,rgba(173,213,194,.28),rgba(173,213,194,0) 70%),var(--navy);padding:80px 40px 84px;text-align:center}",
    "#cf-neobancos .nb-end-in{max-width:720px;margin:0 auto}",
    "#cf-neobancos .nb-end h2{color:#fff;font-size:clamp(1.6rem,1.15rem + 1.5vw,2.4rem);margin-bottom:14px}",
    "#cf-neobancos .nb-end-specs{color:var(--lime);margin-bottom:32px}",
    "#cf-neobancos .nb-end-txt{color:rgba(255,255,255,.8);font-weight:300;margin:0 auto 28px;max-width:36em}",
    "#cf-neobancos .nb-cite{font-size:.92rem;line-height:1.65;color:rgba(255,255,255,.62);margin-top:40px;padding-top:24px;border-top:1px solid rgba(255,255,255,.14)}",
    "#cf-neobancos .nb-cite em{color:rgba(255,255,255,.8)}",
    "#cf-neobancos .nb-error{padding:16px;border-radius:6px;background:#fdf1ec;margin:20px}",
    "@media (max-width:1199px){#cf-neobancos .nb-hero-in{gap:44px}#cf-neobancos .nb-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}",
    "@media (max-width:991px){#cf-neobancos .nb-hero{padding:72px 28px 64px}#cf-neobancos .nb-hero-in{grid-template-columns:1fr;gap:40px}",
    "#cf-neobancos .nb-cover{order:1;justify-self:center;max-width:260px}#cf-neobancos .nb-cover-t{font-size:1.25rem}#cf-neobancos .nb-cover-n b{font-size:1.6rem}",
    "#cf-neobancos .nb-sec-stats,#cf-neobancos .nb-toc,#cf-neobancos .nb-cap{padding:60px 28px}#cf-neobancos .nb-quote{padding:68px 28px}",
    "#cf-neobancos .nb-end{padding:60px 28px 64px}#cf-neobancos .nb-chapters{grid-template-columns:1fr;gap:22px}#cf-neobancos .nb-universo{grid-template-columns:1fr}}",
    "@media (max-width:575px){#cf-neobancos .nb-hero{padding:56px 16px 52px}#cf-neobancos .nb-sec-stats,#cf-neobancos .nb-toc,#cf-neobancos .nb-cap{padding:48px 16px}",
    "#cf-neobancos .nb-quote{padding:54px 16px}#cf-neobancos .nb-end{padding:50px 16px 54px}#cf-neobancos .nb-stats{grid-template-columns:1fr}",
    "#cf-neobancos .nb-btn{width:100%}#cf-neobancos .nb-lede{font-size:1rem}#cf-neobancos .nb-chapters li{grid-template-columns:44px 1fr;gap:4px 14px}",
    "#cf-neobancos .nb-ch-num{font-size:1.5rem}#cf-neobancos .nb-fig{padding:16px 12px 14px}#cf-neobancos .nb-pie{flex-direction:column}",
    "#cf-neobancos .nb-desliza{display:block}}",
  ].join("");

  // Ondas decorativas del hero (mismo recurso gráfico de los landings del gremio).
  function ondas(color, opacidad) {
    var lineas = [];
    for (var k = 0; k < 22; k++) {
      var pts = [];
      for (var x = -20; x <= 236; x += 4.3) {
        var y = 150 + k * 5.5 + 38 * Math.sin((x + k * 3) / 26) * Math.cos((x - k * 7) / 61) + 10 * Math.sin(x / 9 + k / 4);
        pts.push(x.toFixed(1) + "," + y.toFixed(1));
      }
      lineas.push('<polyline vector-effect="non-scaling-stroke" points="' + pts.join(" ") + '"/>');
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 216 279" preserveAspectRatio="xMidYMid slice" focusable="false"><g fill="none" stroke="' +
      color + '" stroke-width="1" stroke-opacity="' + opacidad + '" stroke-linejoin="round">' + lineas.join("") + "</g></svg>";
  }

  // --------------------------------------------------------------- landing
  function landing(L, caps) {
    var h = "";
    var spec = (L.specs || []).map(function (s) { return "<li>" + rellenar(s) + "</li>"; }).join("");
    h += '<section class="nb-hero"><div class="nb-waves" aria-hidden="true">' + ondas(C.lime, 0.16) + "</div>" +
      '<div class="nb-hero-in"><div>' +
      '<p class="nb-mono nb-eyebrow">' + rellenar(L.kicker) + "</p>" +
      '<h1 class="nb-title">' + rellenar(L.titulo || D.meta.titulo) + "</h1>" +
      (L.subtitulo ? '<p class="nb-tagline">' + rellenar(L.subtitulo) + "</p>" : "") +
      '<p class="nb-lede">' + rellenar(L.lede) + "</p>" +
      '<ul class="nb-specs">' + spec + "</ul>" +
      '<div class="nb-cta"><a class="nb-btn nb-btn-p nb-btn-lg" href="#nb-capitulos">' + rellenar((L.botones || {}).principal || "Leer el informe") + "</a>" +
      '<a class="nb-btn nb-btn-g" href="#nb-contenido">' + rellenar((L.botones || {}).secundario || "Ver qué incluye") + "</a></div></div>";
    if (L.portada) {
      h += '<div class="nb-cover" aria-hidden="true">' + ondas(C.olive, 0.35) +
        '<p class="nb-cover-marca">Colombia<br>Fintech</p>' +
        '<p class="nb-mono nb-cover-k">' + rellenar(L.portada.kicker || "Fintech Snapshot") + "</p>" +
        '<p class="nb-cover-t">' + rellenar(L.portada.titulo) + "</p>" +
        '<p class="nb-cover-s">' + rellenar(L.portada.subtitulo || "") + "</p>" +
        '<div class="nb-cover-n"><b>' + rellenar(L.portada.cifra) + "</b><span>" + rellenar(L.portada.texto) + "</span></div></div>";
    }
    h += "</div></section>";

    if (L.cifras) {
      h += '<section class="nb-sec-stats"><div class="nb-inner"><p class="nb-mono nb-kicker">' + rellenar(L.cifras.kicker) + "</p>" +
        '<h2 class="nb-h2">' + rellenar(L.cifras.titulo) + "</h2>" +
        '<p class="nb-h2-sub">' + rellenar(L.cifras.subtitulo) + "</p>" +
        '<div class="nb-stats">' + (L.cifras.items || []).map(tarjeta).join("") + "</div>" +
        (L.cifras.fuente ? '<p class="nb-stat-src nb-stats-src">' + rellenar(L.cifras.fuente) + "</p>" : "") + "</div></section>";
    }
    if (L.cita) {
      h += '<section class="nb-quote"><div class="nb-inner"><figure><blockquote><p>«' + rellenar(L.cita.texto) + "»</p></blockquote>" +
        '<figcaption class="nb-mono">' + rellenar(L.cita.pie) + "</figcaption></figure></div></section>";
    }
    var co = L.contenido || {};
    h += '<section class="nb-toc" id="nb-contenido"><div class="nb-inner"><p class="nb-mono nb-kicker">' + rellenar(co.kicker || "Contenido") + "</p>" +
      '<h2 class="nb-h2">' + rellenar(co.titulo || "Qué encontrará en el informe") + "</h2>" +
      (co.subtitulo ? '<p class="nb-h2-sub">' + rellenar(co.subtitulo) + "</p>" : "") +
      '<ol class="nb-chapters">' + caps.map(function (c, i) {
        var d = (co.capitulos || [])[i] || {};
        return '<li><p class="nb-ch-num">' + (i < 9 ? "0" : "") + (i + 1) + "</p>" +
          '<h3 class="nb-ch-t">' + esc(d.titulo || c.titulo) + "</h3>" +
          '<p class="nb-ch-d">' + rellenar(d.texto || "") + "</p>" +
          '<a class="nb-mono nb-ch-a" href="#nb-' + c.id + '">Ir al capítulo →</a></li>';
      }).join("") + "</ol></div></section>";
    return h;
  }

  function cierre(L) {
    var c = L.cierre || {};
    return '<section class="nb-end"><div class="nb-end-in"><h2>' + rellenar(c.titulo || "Descargue los datos del informe") + "</h2>" +
      '<p class="nb-mono nb-end-specs">' + rellenar(c.specs || "") + "</p>" +
      (c.texto ? '<p class="nb-end-txt">' + rellenar(c.texto) + "</p>" : "") +
      '<a class="nb-btn nb-btn-p nb-btn-lg nb-bajar" href="' + BASE + 'data/indicadores.csv" data-nombre="neobancos-indicadores.csv" download>' + rellenar(c.boton || "Descargar los datos (CSV)") + "</a>" +
      '<p class="nb-end-dic"><a class="nb-bajar" href="' + BASE + 'data/diccionario.csv" data-nombre="neobancos-diccionario.csv" download>Diccionario de indicadores (CSV)</a></p>' +
      '<p class="nb-cite">' + rellenar(c.cita || "") + "</p></div></section>";
  }

  // --------------------------------------------------------------- render
  function capitulo(s, i, specs) {
    var md = s.md.replace(/```(grafico|cifras)\s*\n([\s\S]*?)```/g, function (_, tipo, cuerpo) {
      var json = JSON.parse(cuerpo);
      if (tipo === "cifras") return cifras(json);
      specs.push(json);
      return '<div class="nb-graf" data-i="' + (specs.length - 1) + '"></div>';
    });
    // El título del capítulo ("## I. Título") se dibuja aparte, con su número.
    md = md.replace(/^##\s+[^\n]*\n/, "");
    // Primer párrafo del capítulo como entradilla.
    var html = window.marked.parse(rellenar(md)).replace(/^\s*<p>/, '<p class="nb-lead">')
      .replace(/<table>/g, '<div class="nb-tabla"><p class="nb-desliza">Desliza la tabla para ver todas las columnas →</p><div class="nb-tabla-in"><table>')
      .replace(/<\/table>/g, "</table></div></div>");
    return '<section class="nb-cap" id="nb-' + s.id + '"><div class="nb-cap-in"><p class="nb-mono nb-cap-k">Capítulo ' +
      (i < 9 ? "0" : "") + (i + 1) + "</p><h2>" + esc(s.titulo) + "</h2>" + html + "</div></section>";
  }

  function render(raiz) {
    D.comparadores.forEach(function (c) { NOMBRES[c.id] = c.nombre; });
    Object.keys(D.grupos).forEach(function (g) { NOMBRES["grupo_" + g] = D.grupos[g]; });
    NOMBRES.universo = "Neobancos y billeteras digitales";
    NOMBRES.sis_ec = "Establecimientos de crédito";

    var caps = D.secciones.filter(function (s) { return s.titulo; });
    var specs = [];
    var cuerpo = caps.map(function (s, i) { return capitulo(s, i, specs); }).join("");
    raiz.innerHTML = landing(D.landing || {}, caps) + '<div id="nb-capitulos">' + cuerpo + "</div>" + cierre(D.landing || {});
    // El atributo download no funciona entre dominios: se baja el archivo y se entrega como Blob.
    raiz.querySelectorAll(".nb-bajar").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        fetch(a.href).then(function (r) { return r.blob(); }).then(function (b) {
          var x = document.createElement("a");
          x.href = URL.createObjectURL(new Blob([b], { type: "text/csv;charset=utf-8" }));
          x.download = a.getAttribute("data-nombre"); document.body.appendChild(x); x.click(); x.remove();
        }).catch(function () { window.open(a.href, "_blank"); });
      });
    });
    // Enlace fijo para volver al contenido (la página es larga en celular).
    var arriba = document.createElement("a");
    arriba.className = "nb-arriba"; arriba.href = "#nb-contenido"; arriba.textContent = "↑ Contenido";
    raiz.appendChild(arriba);
    var toc = raiz.querySelector("#nb-contenido");
    window.addEventListener("scroll", function () {
      var b = toc ? toc.getBoundingClientRect().bottom : 0;
      arriba.classList.toggle("nb-visible", b < 0);
    }, { passive: true });
    raiz.querySelectorAll(".nb-graf").forEach(function (n) {
      try { montarGrafica(n, specs[+n.getAttribute("data-i")]); }
      catch (e) { n.outerHTML = '<div class="nb-error">No se pudo dibujar esta gráfica.</div>'; console.error(e); }
    });
  }

  function iniciar() {
    var raiz = document.getElementById("cf-neobancos");
    if (!raiz) return;
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    raiz.innerHTML = '<p style="padding:40px;text-align:center">Cargando informe…</p>';
    Promise.all([
      window.echarts ? 0 : cargar(CDN.echarts),
      window.marked ? 0 : cargar(CDN.marked),
      fetch(BASE + "data/informe.json", { cache: "no-cache" }).then(function (r) { return r.json(); }),
    ]).then(function (res) { D = res[2]; render(raiz); })
      .catch(function (e) { console.error(e); raiz.innerHTML = '<div class="nb-error">No fue posible cargar los datos del informe.</div>'; });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
