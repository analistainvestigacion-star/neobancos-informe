## IV. Depósitos

<!-- analisis:depositos-sintesis -->
Los depósitos muestran la confianza de las personas en las entidades digitales. En {{anio}}, los de la vertical crecieron {{crec:depositos_total:universo}}, impulsados por cuentas de ahorro remuneradas que se abren y se usan desde el celular y por un salto en los CDT digitales. Más entidades de la vertical empezaron a ofrecerlos. En los doce meses a {{mes:depositos_total}} crecieron {{crec12:depositos_total:universo}}.
<!-- /analisis -->

### Saldo y composición
<!-- analisis:saldo -->
A {{mes:informe}}, los depósitos de la vertical sumaban {{v:depositos_total:universo:informe:billones}}: {{v:dep_ahorro_total:universo:informe:billones}} en cuentas de ahorro, {{v:dep_cdt:universo:informe:billones}} en CDT y {{v:dep_electronicos:universo:informe:billones}} en depósitos electrónicos.

En {{mes:depositos_total}} sumaban {{v:depositos_total:universo:ultimo:billones}}: {{v:dep_ahorro_total:universo:ultimo:billones}} en ahorro, {{v:dep_cdt:universo:ultimo:billones}} en CDT y {{v:dep_electronicos:universo:ultimo:billones}} en depósitos electrónicos.

La composición es distinta a la del sistema. El ahorro pesa {{ratio:dep_ahorro_total:depositos_total:universo:informe}} de los depósitos de la vertical, frente a {{ratio:dep_ahorro_total:depositos_total:sis_ec:informe}} en los establecimientos de crédito, y no hay cuentas corrientes. En {{mes:depositos_total}}: {{ratio:dep_ahorro_total:depositos_total:universo:ultimo}} frente a {{ratio:dep_ahorro_total:depositos_total:sis_ec:ultimo}}. El modelo se apoya en un producto sencillo, remunerado y disponible todo el tiempo.
<!-- /analisis -->

```grafico
{"id": "dep_composicion", "tipo": "apiladas", "proporcion": true, "fecha": "informe", "entidades": ["universo", "sis_ec"], "rotulo": "Composición de los depósitos, {{corte}}", "titulo": "El ahorro pesa {{ratio:dep_ahorro_total:depositos_total:universo:informe}} de los depósitos de la vertical",
 "indicadores": [{"id": "dep_ahorro_total", "nombre": "Ahorro"}, {"id": "dep_cdt", "nombre": "CDT"}, {"id": "dep_electronicos", "nombre": "Depósitos electrónicos"}, {"id": "dep_cuenta_corriente", "nombre": "Cuenta corriente"}]}
```

### Crecimiento
<!-- analisis:dep-crecimiento -->
El saldo pasó de {{v:depositos_total:universo:base:billones}} a {{v:depositos_total:universo:informe:billones}} en un año: {{crec:depositos_total:universo}}, frente a {{crec:depositos_total:sis_total}} del sistema. En los doce meses a {{mes:depositos_total}} crecieron {{crec12:depositos_total:universo}}, frente a {{crec12:depositos_total:sis_total}} del sistema.

Los CDT fueron el motor del año. Más entidades de la vertical entraron a ese mercado (de {{n_ent:dep_cdt:base}} a {{n_ent:dep_cdt:informe}}) y los ahorradores llevaron allí su ahorro a plazo: el saldo creció {{crec:dep_cdt:universo}} y las emisiones sumaron {{anual:cdt_emitido:universo:informe:billones}} en {{anio}}, {{crec_anual:cdt_emitido:universo}} más que el año anterior. Que el ahorro a plazo llegue a canales digitales muestra que la confianza en estas entidades ya no se limita a la cuenta transaccional.

Entre enero y {{mes:cdt_emitido}}, las emisiones de CDT sumaron {{ytd:cdt_emitido:universo:billones}}, {{crec_ytd:cdt_emitido:universo}} más que en el mismo periodo de {{anio}}, y el saldo de CDT llegó a {{v:dep_cdt:universo:ultimo:billones}} en {{mes:dep_cdt}}.
<!-- /analisis -->

```grafico
{"id": "dep_crec", "tipo": "barras", "indicador": "depositos_total", "crec": true, "formato": "pct", "entidades": ["universo", "grupo_cf", "grupo_sedpe", "sis_total"], "rotulo": "Crecimiento anual de los depósitos, {{base}} a {{corte}}", "titulo": "Los depósitos de la vertical crecieron {{crec:depositos_total:universo}}; los del sistema, {{crec:depositos_total:sis_total}}", "nota": "Sistema: establecimientos de crédito y SEDPE."}
```

```grafico
{"id": "dep_part", "tipo": "lineas", "indicador": "depositos_total", "part_de": "sis_total", "entidades": ["universo"], "formato": "pct", "escala_libre": true, "desde": "2024-01-31", "rotulo": "Participación en los depósitos del sistema", "titulo": "La vertical reúne {{part:depositos_total:universo:sis_total:ultimo}} de los depósitos del sistema en {{fecha:depositos_total}}", "nota": "Sistema: establecimientos de crédito y SEDPE."}
```

<!-- contexto:depositos-contexto -->
Las entidades digitales compiten por depósitos con tasa en todo el mundo. El Banco de Pagos Internacionales encontró que los bancos digitales pagan más por los depósitos y ajustan sus tasas más rápido (BIS, documento de trabajo 1357, 2026). La razón: sus clientes comparan con facilidad y pueden cambiar de entidad desde el celular. Para el ahorrador, el resultado es un mejor rendimiento; para el sistema, más competencia.

Esa competencia se sostiene en estructuras de costos distintas: sin red de oficinas, el costo de atender a cada cliente es menor y una parte de ese ahorro se traslada a la tasa que recibe el depositante (CGAP, 2020).
<!-- /contexto -->

### Saldos por cuenta
<!-- analisis:saldo-promedio -->
Una cuenta de ahorro de la vertical tenía en promedio {{ratio:saldo_capt_ahorro:cuentas_ahorro:universo:informe:millones}} de pesos a {{mes:informe}}, frente a {{ratio:saldo_capt_ahorro:cuentas_ahorro:sis_ec:informe:millones}} de pesos en los establecimientos de crédito. En {{mes:cuentas_ahorro}}, el promedio de la vertical era {{ratio:saldo_capt_ahorro:cuentas_ahorro:universo:ultimo:millones}} de pesos, porque entraron muchos clientes nuevos con saldos bajos; en el sistema era {{ratio:saldo_capt_ahorro:cuentas_ahorro:sis_ec:ultimo:millones}} de pesos. La mayoría de las cuentas tiene saldos por debajo de tres salarios mínimos.

Son, en su mayoría, saldos de personas que empiezan a construir un ahorro. Ahí está buena parte del aporte de la vertical: lleva el ahorro formal y remunerado a segmentos que antes lo tenían en efectivo o no lo tenían.
<!-- /analisis -->

```grafico
{"id": "rangos", "tipo": "rangos", "rotulo": "Cuentas de depósito por rango de saldo (SMMLV)", "titulo": "La gran mayoría de las cuentas de la vertical tiene saldos menores a tres salarios mínimos", "nota": "Total de la vertical: ahorro, CDT y depósitos electrónicos."}
```

### Tasas: el ahorro remunerado
<!-- analisis:tasas -->
Las entidades digitales compiten por depósitos pagando por ellos. En {{mes:informe}}, la tasa promedio ponderada del ahorro en la vertical fue {{v:tasa_ahorro:universo:informe:tasa}}, frente a {{v:tasa_ahorro:sis_ec:informe:tasa}} en los establecimientos de crédito. En {{mes:tasa_ahorro}}, la diferencia se mantenía: {{v:tasa_ahorro:universo:ultimo:tasa}} frente a {{v:tasa_ahorro:sis_ec:ultimo:tasa}}.

Para el cliente, esa diferencia es rendimiento real sobre el dinero del día a día. En CDT, en cambio, las tasas de la vertical están en línea con las del mercado en casi todos los plazos.
<!-- /analisis -->

```grafico
{"id": "tasa_ahorro", "tipo": "lineas", "indicador": "tasa_ahorro", "entidades": ["universo", "sis_ec"], "formato": "tasa", "escala_libre": true, "desde": "2023-01-31", "rotulo": "Tasa pagada por los depósitos de ahorro", "titulo": "El ahorro de la vertical rinde {{v:tasa_ahorro:universo:ultimo:tasa}}; el del sistema, {{v:tasa_ahorro:sis_ec:ultimo:tasa}}", "fuente": "SFC, tasas de captación por monto (formato 441)"}
```

```grafico
{"id": "cdt_plazos", "tipo": "cdt_plazos", "fecha": "informe", "rotulo": "Tasa de los CDT emitidos por plazo, {{corte}}", "titulo": "En CDT, las tasas de la vertical son similares a las del mercado", "nota": "Solo plazos con emisiones de la vertical en el mes."}
```
