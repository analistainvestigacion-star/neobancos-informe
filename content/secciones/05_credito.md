## V. Crédito

<!-- analisis:credito-sintesis -->
El crédito es la siguiente etapa de la vertical. Su cartera crece más rápido que la del sistema, con una mora de consumo por debajo del promedio, y la proporción de los depósitos que se convierte en préstamos va en aumento. El espacio para crecer es grande: hoy la vertical presta menos de lo que capta.
<!-- /analisis -->

### Cartera y crecimiento
<!-- analisis:cartera -->
La cartera bruta de la vertical sumó {{v:cartera_bruta:universo:informe:billones}} a {{mes:informe}}, {{crec:cartera_bruta:universo}} más que un año antes, frente a {{crec:cartera_bruta:sis_ec}} de los establecimientos de crédito. Es sobre todo crédito de consumo ({{ratio:cartera_consumo:cartera_bruta:universo:informe}}), con un peso alto de la tarjeta de crédito. En {{mes:cartera_bruta}}, el consumo era {{ratio:cartera_consumo:cartera_bruta:universo:ultimo}} de la cartera.

El ritmo se aceleró después del corte. En {{mes:cartera_bruta}}, la cartera llegaba a {{v:cartera_bruta:universo:ultimo:billones}}, {{crec12:cartera_bruta:universo}} más que un año antes, con el aporte de las nuevas licencias de crédito digital.
<!-- /analisis -->

```grafico
{"id": "cartera_serie", "tipo": "lineas", "indicador": "cartera_bruta", "indice": "2024-12-31", "entidades": ["universo", "sis_ec"], "rotulo": "Evolución de la cartera bruta desde {{base}}", "titulo": "La cartera de la vertical crece a un ritmo varias veces mayor que la del sistema", "nota": "Índice: el valor de cada serie en {{base}} es 100. Incluye las entidades que empezaron a reportar después de esa fecha."}
```

```grafico
{"id": "cartera_modalidad", "tipo": "apiladas", "proporcion": true, "fecha": "informe", "entidades": ["universo", "sis_ec"], "rotulo": "Cartera bruta por modalidad, {{corte}}", "titulo": "El consumo es {{ratio:cartera_consumo:cartera_bruta:universo:informe}} de la cartera de la vertical",
 "indicadores": [{"id": "cartera_consumo", "nombre": "Consumo"}, {"id": "cartera_comercial", "nombre": "Comercial"}, {"id": "cartera_microcredito", "nombre": "Microcrédito"}, {"id": "cartera_vivienda", "nombre": "Vivienda"}]}
```

### De los depósitos al crédito
<!-- analisis:intermediacion -->
A {{mes:informe}}, la cartera de la vertical equivalía a {{ratio:cartera_bruta:depositos_total:universo:informe}} de sus depósitos; en los establecimientos de crédito, a {{ratio:cartera_bruta:depositos_total:sis_ec:informe}}. La diferencia refleja una etapa: varias entidades empezaron por la cuenta y los pagos, y construyen su oferta de crédito a medida que conocen a sus clientes.

La brecha se está cerrando. En {{mes:cartera_bruta}}, la relación llegó a {{ratio:cartera_bruta:depositos_total:universo:ultimo}}, frente a {{ratio:cartera_bruta:depositos_total:sis_ec:ultimo}} en los establecimientos de crédito. Los recursos que aún no se prestan se mantienen en liquidez e inversiones, un colchón que respalda a los depositantes y que es, a la vez, la base del crédito que viene.
<!-- /analisis -->

```grafico
{"id": "intermediacion", "tipo": "lineas", "ratio": ["cartera_bruta", "depositos_total"], "entidades": ["universo", "sis_ec"], "formato": "pct", "escala_libre": true, "desde": "2024-01-31", "rotulo": "Cartera bruta sobre depósitos", "titulo": "La vertical presta una proporción creciente de lo que capta: {{ratio:cartera_bruta:depositos_total:universo:ultimo}} en {{fecha:cartera_bruta}}"}
```

<!-- contexto:intermediacion-contexto -->
La secuencia de captar primero y prestar después es común a los neobancos de la región. En Brasil, el banco central documentó que las entidades digitales ganaron primero clientes, con relaciones activas que pasaron de 54 a 261 millones, y luego avanzaron hacia el crédito (Banco Central do Brasil, 2022).

Para prestar a personas sin historial crediticio, la información alternativa es clave: los datos transaccionales mejoran la evaluación del riesgo justo donde la información tradicional no alcanza (BIS, documento de trabajo 834, 2019). El régimen obligatorio de finanzas abiertas del Decreto 368 de 2026 abre esa puerta en Colombia.
<!-- /contexto -->

### Calidad de la cartera
<!-- analisis:calidad -->
La cartera de consumo vencida fue {{ratio:cartera_vencida:cartera_consumo_dist:universo:informe}} de la cartera de consumo de la vertical a {{mes:informe}}. En los establecimientos de crédito fue {{ratio:cartera_vencida:cartera_consumo_dist:sis_ec:informe}} y en las compañías de financiamiento, {{ratio:cartera_vencida:cartera_consumo_dist:sis_cf:informe}}. En {{mes:cartera_vencida}}: {{ratio:cartera_vencida:cartera_consumo_dist:universo:ultimo}} en la vertical, {{ratio:cartera_vencida:cartera_consumo_dist:sis_ec:ultimo}} en los establecimientos de crédito y {{ratio:cartera_vencida:cartera_consumo_dist:sis_cf:ultimo}} en las compañías de financiamiento.

El resultado es valioso porque la vertical atiende a muchas personas con poco historial crediticio. Los modelos de riesgo que usan datos transaccionales y de comportamiento digital permiten prestar a ese público sin deteriorar la calidad de la cartera. Como toda cartera joven, su mora se seguirá de cerca a medida que madure.
<!-- /analisis -->

```grafico
{"id": "icv_serie", "tipo": "lineas", "ratio": ["cartera_vencida", "cartera_consumo_dist"], "entidades": ["universo", "sis_ec", "sis_cf"], "formato": "pct", "escala_libre": true, "desde": "2024-01-31", "fuente": "SFC, distribución de cartera por producto", "rotulo": "Cartera de consumo vencida", "titulo": "La mora de consumo de la vertical fue {{ratio:cartera_vencida:cartera_consumo_dist:universo:ultimo}} en {{fecha:cartera_vencida}}", "nota": "Cartera vencida sobre cartera de consumo."}
```

### Desembolsos y tasas
<!-- analisis:desembolsos -->
En {{anio}}, las entidades de la vertical desembolsaron {{anual:desembolsos:universo:informe:billones}} en {{anual:creditos:universo:informe:miles}} créditos, sin contar el uso de tarjetas de crédito. De ese monto, {{anual:desembolsos_consumo:universo:informe:billones}} fueron crédito de consumo y {{anual:desembolsos_comercial:universo:informe:billones}} crédito comercial.

Entre enero y {{mes:desembolsos}}, con el aporte de las nuevas licencias, desembolsaron {{ytd:desembolsos:universo:billones}} en {{ytd:creditos:universo:miles}} créditos: {{ytd:desembolsos_consumo:universo:billones}} en consumo y {{ytd:desembolsos_comercial:universo:billones}} en crédito comercial.

Las tarjetas de crédito de la vertical, por su parte, registraron utilizaciones por {{anual:desembolsos_tc:universo:informe:billones}} en el año. Entre enero y {{mes:desembolsos_tc}} sumaron {{ytd:desembolsos_tc:universo:billones}}, {{crec_ytd:desembolsos_tc:universo}} más que en el mismo periodo de {{anio}}.
<!-- /analisis -->

<!-- analisis:tasas-credito -->
La tasa promedio ponderada de los créditos de consumo de la vertical fue {{v:tasa_consumo:universo:informe:tasa}} en {{mes:informe}}, frente a {{v:tasa_consumo:sis_ec:informe:tasa}} en los establecimientos de crédito y {{v:tasa_consumo:sis_cf:informe:tasa}} en las compañías de financiamiento. En {{mes:tasa_consumo}} fue {{v:tasa_consumo:universo:ultimo:tasa}}, frente a {{v:tasa_consumo:sis_ec:ultimo:tasa}} y {{v:tasa_consumo:sis_cf:ultimo:tasa}}.

La comparación debe leerse con el perfil de cada cartera. Una parte importante de los clientes de la vertical tiene poco historial crediticio y un perfil de riesgo distinto al de la clientela bancaria tradicional. Para muchos de ellos, la alternativa no es un crédito bancario más barato, sino el crédito informal.
<!-- /analisis -->

```grafico
{"id": "tasa_consumo", "tipo": "lineas", "indicador": "tasa_consumo", "entidades": ["universo", "sis_ec", "sis_cf"], "formato": "tasa", "escala_libre": true, "rotulo": "Tasa de los desembolsos de consumo", "titulo": "Tasa del crédito de consumo: {{v:tasa_consumo:universo:ultimo:tasa}} en la vertical en {{fecha:tasa_consumo}}", "nota": "Promedio ponderado por monto de los desembolsos de consumo, sin tarjetas de crédito."}
```

<!-- contexto:tasas-contexto -->
Las tasas del crédito en Colombia tienen un techo legal. La SFC certifica cada mes el interés bancario corriente por modalidad, y la tasa de usura equivale a 1,5 veces ese valor (Decreto 455 de 2023). Para consumo y ordinario, la usura fue 25,02 % efectivo anual en diciembre de 2025 y 28,34 % en noviembre de 2026 (SFC, resoluciones 2134 de 2025 y 1707 de 2026).

El crédito de consumo de bajo monto, de hasta 106 UVT y apertura simplificada, tiene una certificación propia, porque su costo de originación y cobranza por peso prestado es mayor: su tasa de usura fue 71,82 % en noviembre de 2026 (SFC, 2026). Es la herramienta que la regulación creó para ofrecer una alternativa formal al crédito informal (Decreto 1459 de 2022).
<!-- /contexto -->

### Tarjetas de crédito y débito
<!-- analisis:tarjetas -->
La tarjeta de crédito es la puerta de entrada al crédito en la vertical. A {{mes:informe}} había {{v:tarjetas_credito:universo:informe:millones}} de tarjetas de crédito vigentes, {{crec:tarjetas_credito:universo}} más que un año antes; en el sistema crecieron {{crec:tarjetas_credito:sis_ec}}. La vertical ya reúne {{part:tarjetas_credito:universo:sis_total:informe}} de las tarjetas de crédito del país.

En {{mes:tarjetas_credito}} eran {{v:tarjetas_credito:universo:ultimo:millones}}, {{crec12:tarjetas_credito:universo}} más que un año antes, y {{part:tarjetas_credito:universo:sis_total:ultimo}} de las del país.

A eso se suman {{v:tarjetas_debito:universo:informe:millones}} de tarjetas débito. El valor promedio de una compra con tarjeta de crédito de la vertical fue de {{ratio:tc_compras_monto:tc_compras_n:universo:informe:entero}} pesos, frente a {{ratio:tc_compras_monto:tc_compras_n:sis_ec:informe:entero}} pesos en el sistema: compras más pequeñas y frecuentes.

En {{mes:tarjetas_debito}} había {{v:tarjetas_debito:universo:ultimo:millones}} de tarjetas débito y la compra promedio con tarjeta de crédito fue de {{ratio:tc_compras_monto:tc_compras_n:universo:ultimo:entero}} pesos, frente a {{ratio:tc_compras_monto:tc_compras_n:sis_ec:ultimo:entero}} pesos en el sistema.
<!-- /analisis -->

```grafico
{"id": "tarjetas_part", "tipo": "lineas", "indicador": "tarjetas_credito", "part_de": "sis_total", "entidades": ["universo"], "formato": "pct", "escala_libre": true, "desde": "2024-01-31", "rotulo": "Participación en las tarjetas de crédito vigentes del país", "titulo": "La vertical tiene {{part:tarjetas_credito:universo:sis_total:ultimo}} de las tarjetas de crédito del país en {{fecha:tarjetas_credito}}"}
```
