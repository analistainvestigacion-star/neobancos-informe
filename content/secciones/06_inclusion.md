## VI. Inclusión y uso

<!-- analisis:inclusion-sintesis -->
La inclusión financiera es donde la vertical deja su huella más visible. Administra una parte importante de los depósitos de bajo monto del país y la mayoría están activos. Más de la mitad de sus titulares son mujeres, y el dinero que circula por ellos se queda en el sistema digital en lugar de volver al efectivo.
<!-- /analisis -->

<!-- contexto:inclusion-contexto -->
Colombia ha avanzado mucho en acceso. En 2025, 96,5 % de los adultos tenía al menos un depósito, y 76,9 % tenía un depósito de bajo monto, frente a 45,7 % en 2020 (Reporte de Inclusión Financiera 2025, SFC y Banca de las Oportunidades). El salto se apoyó en productos de apertura simplificada que se abren desde el celular.

Las transferencias de subsidios también abrieron camino: Ingreso Solidario llegó a más de tres millones de hogares y aumentó en 14 puntos porcentuales la probabilidad de que un hogar beneficiario abriera una cuenta (IPA, 2022).

Las brechas que quedan son territoriales y de crédito. En las zonas rurales dispersas, 12 % de los adultos tiene un crédito, frente a 45,7 % en las ciudades (Reporte de Inclusión Financiera 2025). Los canales digitales, que no dependen de oficinas, son la vía más directa para cerrarlas.
<!-- /contexto -->

### Depósitos de bajo monto
<!-- analisis:bajo-monto -->
Los depósitos de bajo monto son productos de apertura simplificada, pensados para quienes llegan por primera vez al sistema financiero. A {{mes:informe}}, la vertical administraba {{v:bm_cuentas:universo:informe:millones}} de estos depósitos, {{part:bm_cuentas:universo:sis_total:informe}} de los del país, con un crecimiento de {{crec:bm_cuentas:universo}} en el año.

Lo que más distingue a la vertical es el uso: {{ratio:bm_activos:bm_cuentas:universo:informe}} de sus depósitos de bajo monto estaban activos, frente a {{ratio:bm_activos:bm_cuentas:sis_ec:informe}} en los establecimientos de crédito. Son cuentas que las personas usan, no cuentas abiertas y olvidadas.
<!-- /analisis -->

```grafico
{"id": "bm_activos", "tipo": "barras", "ratio": ["bm_activos", "bm_cuentas"], "fecha": "informe", "formato": "pct", "entidades": ["universo", "grupo_sedpe", "sis_ec", "sis_total"], "rotulo": "Depósitos de bajo monto activos, {{corte}}", "titulo": "{{ratio:bm_activos:bm_cuentas:universo:informe}} de los depósitos de bajo monto de la vertical están activos", "nota": "Sistema: establecimientos de crédito y SEDPE."}
```

```grafico
{"id": "bm_part", "tipo": "lineas", "indicador": "bm_cuentas", "part_de": "sis_total", "entidades": ["universo"], "formato": "pct", "escala_libre": true, "rotulo": "Participación en los depósitos de bajo monto del país", "titulo": "La vertical administra {{part:bm_cuentas:universo:sis_total:ultimo}} de los depósitos de bajo monto del país en {{fecha:bm_cuentas}}", "nota": "Datos trimestrales."}
```

### Mujeres titulares
<!-- analisis:sexo -->
Las mujeres son titulares de {{ratio:bm_mujeres:bm_titulares_sexo:universo:informe}} de los depósitos de bajo monto de la vertical, calculado sobre los titulares con sexo reportado. En las cuentas de ahorro de la vertical, la participación femenina es {{ratio:ctas_ahorro_mujeres:ctas_ahorro_total:universo:informe}} del total de cuentas.

En un país donde la brecha de género en el acceso a productos financieros persiste, los canales digitales ayudan a reducirla: quitan barreras de desplazamiento, de horario y de trámite que pesan más sobre las mujeres.
<!-- /analisis -->

```grafico
{"id": "bm_sexo", "tipo": "apiladas", "proporcion": true, "fecha": "informe", "entidades": ["universo", "grupo_sedpe"], "rotulo": "Depósitos de bajo monto por sexo del titular, {{corte}}", "titulo": "Las mujeres son titulares de {{ratio:bm_mujeres:bm_titulares_sexo:universo:informe}} de los depósitos de bajo monto de la vertical",
 "indicadores": [{"id": "bm_mujeres", "nombre": "Mujeres"}, {"id": "bm_hombres", "nombre": "Hombres"}], "nota": "Sobre los titulares con sexo reportado."}
```

### Para qué se usan
<!-- analisis:transacciones -->
En el último trimestre de {{anio}}, los depósitos de bajo monto de la vertical registraron {{v:bm_trx_total:universo:informe:millones}} de transacciones por {{v:bm_trx_total_monto:universo:informe:billones}}.

Las transferencias dominan: las recibidas fueron {{ratio:bm_trx_recibo:bm_trx_total:universo:informe}} de las operaciones y las enviadas, {{ratio:bm_trx_envio:bm_trx_total:universo:informe}}.

Los pagos sumaron {{ratio:bm_trx_pago:bm_trx_total:universo:informe}} de las transacciones, más que en los establecimientos de crédito ({{ratio:bm_trx_pago:bm_trx_total:sis_ec:informe}}). Los retiros fueron apenas {{ratio:bm_trx_retiro:bm_trx_total:universo:informe}}: el dinero circula sin salir a efectivo.
<!-- /analisis -->

```grafico
{"id": "bm_trx", "tipo": "apiladas", "proporcion": true, "fecha": "informe", "entidades": ["universo", "sis_ec"], "rotulo": "Transacciones de los depósitos de bajo monto por tipo, trimestre a {{corte}}", "titulo": "Los retiros son apenas {{ratio:bm_trx_retiro:bm_trx_total:universo:informe}} de las transacciones de bajo monto de la vertical",
 "indicadores": [{"id": "bm_trx_recibo", "nombre": "Transferencias recibidas"}, {"id": "bm_trx_envio", "nombre": "Transferencias enviadas"}, {"id": "bm_trx_pago", "nombre": "Pagos"}, {"id": "bm_trx_deposito", "nombre": "Depósitos"}, {"id": "bm_trx_retiro", "nombre": "Retiros"}]}
```

### Crédito para mujeres
<!-- analisis:credito-sexo -->
En {{anio}}, las mujeres recibieron {{anual:desembolsos_mujer:universo:informe:milm}} en desembolsos de la vertical, sin contar tarjetas de crédito: {{ratio_anual:desembolsos_mujer:desembolsos_mujer+desembolsos_hombre:universo:informe}} del monto otorgado a personas naturales y {{ratio_anual:creditos_mujer:creditos_mujer+creditos_hombre:universo:informe}} del número de créditos.

Sus créditos son, en promedio, más pequeños que los de los hombres. Ampliar el monto al que acceden las mujeres, con información crediticia alternativa y productos a su medida, es una de las tareas pendientes para la vertical y para el sistema.
<!-- /analisis -->

<!-- contexto:genero-contexto -->
La brecha de género en el crédito existe en todo el sistema. En 2025, 38,4 % de los hombres adultos tenía un crédito, frente a 34,7 % de las mujeres (Reporte de Inclusión Financiera 2025). En la tenencia de cuentas, la brecha de Colombia es una de las más altas de la región según la encuesta Global Findex (Banco Mundial, 2025).

Por eso pesa que la mayoría de los titulares de depósitos de bajo monto de la vertical sean mujeres: la cuenta es el primer paso para construir el historial que después abre la puerta al crédito.
<!-- /contexto -->

### Operaciones en los canales
<!-- analisis:canales -->
Las operaciones son el mejor termómetro del uso. En {{anio}}, los canales de las entidades de la vertical registraron {{anual:operaciones:universo:informe:millones}} de operaciones por {{anual:monto_operaciones:universo:informe:billones}}, {{crec_anual:operaciones:universo}} más operaciones que el año anterior.

El crecimiento continuó después del corte: en {{mes:operaciones}}, la vertical registró {{v:operaciones:universo:ultimo:millones}} de operaciones en un solo mes.
<!-- /analisis -->

```grafico
{"id": "operaciones", "tipo": "lineas", "indicador": "operaciones", "entidades": ["universo"], "formato": "millones", "rotulo": "Operaciones mensuales en los canales de la vertical", "titulo": "La vertical registró {{v:operaciones:universo:ultimo:millones}} de operaciones en {{fecha:operaciones}}", "fuente": "SFC, operaciones por canal (formato 444)", "nota": "Operaciones monetarias y no monetarias en todos los canales."}
```

<!-- contexto:breb-contexto -->
Las operaciones digitales ya dominan el sistema financiero colombiano: en 2025, 82,8 % de las operaciones se hizo por canales no presenciales, y las aplicaciones móviles concentraron 70 % del total (SFC, informe de operaciones, 2026).

Bre-B aceleró esa tendencia. Entre el 6 de octubre de 2025 y enero de 2026, la mitad de sus operaciones se originó en depósitos de bajo monto (Banco de la República, 2026). Es el producto en el que la vertical tiene su mayor presencia. En su primer año superó los 116 millones de llaves registradas y movió $262 billones (Banco de la República, citado por El País, 2026).

Para los neobancos y las billeteras, la interoperabilidad es una oportunidad: el dinero de sus clientes puede llegar a cualquier entidad del país en segundos, y los pagos entre personas y comercios dejan de depender del efectivo.
<!-- /contexto -->
