## II. La vertical en cifras

<!-- analisis:entidades-sintesis -->
En {{anio}}, los depósitos de los neobancos y las billeteras digitales asociados a Colombia Fintech y vigilados por la SFC crecieron {{crec:depositos_total:universo}}, frente a {{crec:depositos_total:sis_total}} del sistema financiero.

El crecimiento está concentrado: la entidad más grande de la vertical reúne {{conc:depositos_total:informe}} de sus depósitos y explica {{conc_aumento:depositos_total}} del aumento del año. La vertical ganó participación en el sistema, redujo su pérdida agregada y mantiene una solvencia comparable con la de los establecimientos de crédito.

Con el último dato, de {{mes:depositos_total}}, los depósitos crecían {{crec12:depositos_total:universo}} anual, frente a {{crec12:depositos_total:sis_total}} del sistema.
<!-- /analisis -->

### Tamaño y crecimiento
<!-- analisis:tamano -->
A {{mes:informe}}, las entidades de la vertical sumaban activos por {{v:activo:universo:informe:billones}}, frente a {{v:activo:universo:base:billones}} un año antes. El crecimiento fue de {{crec:activo:universo}}, mientras los establecimientos de crédito crecieron {{crec:activo:sis_ec}}.

En {{mes:activo}} sumaban {{v:activo:universo:ultimo:billones}}, {{crec12:activo:universo}} más que un año antes; el sistema creció {{crec12:activo:sis_total}}.

Con ese ritmo, la vertical pasó de {{part:activo:universo:sis_total:base}} a {{part:activo:universo:sis_total:informe}} de los activos del sistema en un año, y llegó a {{part:activo:universo:sis_total:ultimo}} en {{mes:activo}}. Es todavía una porción pequeña del sistema.

Por grupo de licencia, los activos de las compañías de financiamiento de la vertical, que concentran la mayor parte del balance, crecieron {{crec:activo:grupo_cf}}; los de las SEDPE de la vertical, especializadas en pagos y depósitos electrónicos, {{crec:activo:grupo_sedpe}}. En los doce meses a {{mes:activo}}, los dos grupos crecieron {{crec12:activo:grupo_cf}} y {{crec12:activo:grupo_sedpe}}.

Las cifras incluyen a las entidades que empezaron a reportar en el periodo (n = {{n_ent:activo:base}} en {{base}} y {{n_ent:activo:informe}} en {{corte}}). A panel constante, los activos crecieron {{crec_pc:activo}} en {{anio}}.
<!-- /analisis -->

```grafico
{"id": "activos_crec", "tipo": "barras", "indicador": "activo", "crec": true, "formato": "pct", "entidades": ["universo", "grupo_cf", "grupo_sedpe", "sis_ec"], "rotulo": "Crecimiento anual de los activos, {{base}} a {{corte}}", "titulo": "Los activos de la vertical crecieron {{crec:activo:universo}}; los de los establecimientos de crédito, {{crec:activo:sis_ec}}"}
```

```grafico
{"id": "activos_indice", "tipo": "lineas", "indicador": "activo", "indice": "2024-12-31", "entidades": ["universo", "sis_ec"], "rotulo": "Evolución de los activos desde {{base}}", "titulo": "La vertical mantiene un ritmo de crecimiento muy superior al del sistema", "nota": "Índice: el valor de cada serie en {{base}} es 100. Incluye las entidades que empezaron a reportar después de esa fecha."}
```

### Participación en el sistema financiero
<!-- analisis:participacion -->
La ganancia de participación se ve en todos los frentes del balance. En depósitos, la vertical pasó de {{part:depositos_total:universo:sis_total:base}} a {{part:depositos_total:universo:sis_total:informe}} del sistema; en tarjetas de crédito vigentes ya reúne {{part:tarjetas_credito:universo:sis_total:informe}} del total del país. En {{mes:depositos_total}}, esas participaciones eran {{part:depositos_total:universo:sis_total:ultimo}} y {{part:tarjetas_credito:universo:sis_total:ultimo}}.

Ese contraste entre el peso en el balance y el peso en productos es propio de los modelos digitales: atienden a muchas personas con saldos moderados. Por eso su huella en el número de clientes y de cuentas es mayor que su huella en pesos.
<!-- /analisis -->

```grafico
{"id": "participacion", "tipo": "lineas", "indicador": "depositos_total", "part_de": "sis_total", "entidades": ["universo"], "formato": "pct", "escala_libre": true, "desde": "2024-01-31", "rotulo": "Participación de la vertical en los depósitos del sistema", "titulo": "La vertical llegó a {{part:depositos_total:universo:sis_total:ultimo}} de los depósitos del sistema en {{fecha:depositos_total}}", "nota": "Sistema: establecimientos de crédito y SEDPE. La entidad más grande reúne {{conc:depositos_total:ultimo}} de los depósitos de la vertical."}
```

### Patrimonio y solvencia
<!-- analisis:solvencia -->
El patrimonio conjunto de la vertical llegó a {{v:patrimonio:universo:informe:billones}} a {{mes:informe}}. La relación de solvencia total de las entidades que la reportan fue {{v:solvencia:universo:informe:dec}} %, frente a {{v:solvencia:sis_ec:informe:dec}} % de los establecimientos de crédito. Bajó desde {{v:solvencia:universo:base:dec}} % en {{mes:base}}, por el crecimiento de los activos.

En {{mes:solvencia}}, el patrimonio era {{v:patrimonio:universo:ultimo:billones}} y la solvencia, {{v:solvencia:universo:ultimo:dec}} %, frente a {{v:solvencia:sis_ec:ultimo:dec}} % de los establecimientos de crédito. Ambas cifras superan el mínimo regulatorio. Las SEDPE no reportan relación de solvencia en este formato.
<!-- /analisis -->

```grafico
{"id": "solvencia", "tipo": "barras", "indicador": "solvencia", "fecha": "informe", "formato": "tasa", "unidad": "Relación de solvencia total (%)", "entidades": ["universo", "sis_ec"], "rotulo": "Relación de solvencia total", "titulo": "La solvencia de la vertical ({{v:solvencia:universo:informe:dec}} %) es comparable con la de los establecimientos de crédito ({{v:solvencia:sis_ec:informe:dec}} %)", "nota": "Las SEDPE no reportan relación de solvencia en este formato."}
```

### El camino a la rentabilidad
<!-- analisis:rentabilidad -->
Construir una entidad financiera digital exige invertir primero en tecnología, en seguridad y en adquirir clientes. La vertical está en esa etapa. Su resultado neto pasó de {{v:utilidad:universo:base:milm}} en {{mes:base}} a {{v:utilidad:universo:informe:milm}} en {{mes:informe}}: la pérdida agregada se redujo en un año.

A {{mes:utilidad}}, la vertical registraba {{resultado:utilidad:universo:ultimo:milm}} en lo corrido del año. Como en los depósitos, el resultado agregado refleja en buena medida el de la entidad más grande.
<!-- /analisis -->

<!-- contexto:rentabilidad-contexto -->
La experiencia internacional muestra que llegar a la rentabilidad toma tiempo. El Banco Central Europeo encontró que los bancos en línea destinan a costos operativos de tecnología 2,4 % de sus activos, frente a 1,3 % de la banca tradicional, y a mercadeo 0,9 % frente a 0,3 % (BCE, 2025). Son inversiones de etapa temprana que pesan menos a medida que crece la base de clientes.

El Banco Central de Brasil señala que el crédito es la vía hacia la rentabilidad de las entidades digitales, una vez construyen su base de clientes (Banco Central do Brasil, 2022). El camino puede ser largo: en Hong Kong, ninguno de los ocho bancos virtuales era rentable a finales de 2023 (HKMA, 2024).
<!-- /contexto -->

### Después del corte: nuevas licencias
<!-- analisis:despues -->
La vertical siguió creciendo después del corte del informe. En {{mes:activo}}, sus activos sumaban {{v:activo:universo:ultimo:billones}}, {{crec12:activo:universo}} más que un año antes, con {{n_ent:activo:ultimo}} entidades reportando información.

Parte de ese impulso viene de las licencias otorgadas en 2025 y 2026, que suman un banco digital y nuevas compañías de financiamiento. Sus cifras entran en las series y en las variaciones: el número de entidades con activos pasó de {{n_ent:activo:ultimo12}} a {{n_ent:activo:ultimo}} en los doce meses a {{mes:activo}}. A panel constante, los activos crecieron {{crec12_pc:activo}} en ese periodo.
<!-- /analisis -->
