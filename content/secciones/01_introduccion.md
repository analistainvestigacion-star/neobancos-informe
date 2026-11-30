## I. Introducción y metodología

<!-- analisis:sintesis -->
Los neobancos y las billeteras digitales se han convertido en una de las verticales más dinámicas del sistema financiero colombiano. Crecen varias veces más rápido que el sistema, atienden a millones de personas con cuentas que se usan todos los días y llevan el ahorro, los pagos y el crédito formal a quienes antes estaban por fuera.
<!-- /analisis -->

```cifras
[{"valor": "{{v:activo:universo:informe:billones}}", "texto": "en activos a {{mes:informe}}, {{crec:activo:universo}} más que un año antes", "fuente": "SFC, CUIF"},
 {"valor": "{{v:depositos_total:universo:informe:billones}}", "texto": "en depósitos, {{part:depositos_total:universo:sis_total:informe}} del sistema", "fuente": "SFC, CUIF"},
 {"valor": "{{v:bm_cuentas:universo:informe:millones}}", "texto": "de depósitos de bajo monto, {{ratio:bm_activos:bm_cuentas:universo:informe}} de ellos activos", "fuente": "SFC, inclusión financiera"},
 {"valor": "{{v:tarjetas_credito:universo:informe:millones}}", "texto": "de tarjetas de crédito vigentes, {{part:tarjetas_credito:universo:sis_total:informe}} de las del país", "fuente": "SFC, tarjetas"}]
```

### Por qué este informe
<!-- contexto:por-que -->
Colombia vive un momento de cambio en la forma en que las personas guardan, mueven y piden dinero. El 6 de octubre de 2025 entró en operación plena Bre-B, el sistema de pagos inmediatos interoperado del Banco de la República. En su primer año movió más de 1.700 millones de transferencias (Banco de la República, citado por El Universal, 2026).

En abril de 2026 entró en vigor el régimen obligatorio de finanzas abiertas (Decreto 368 de 2026), y entre 2025 y 2026 la Superintendencia Financiera autorizó nuevas licencias para entidades digitales. Los neobancos y las billeteras están en el centro de esos cambios.

En ese contexto, Colombia Fintech publica este informe como un bien público: una medición periódica, con datos oficiales y abiertos, del tamaño y la evolución de la vertical. Su propósito es ofrecer a reguladores, entidades, academia y medios una base común de cifras para conversar sobre su futuro.
<!-- /contexto -->

### Qué son los neobancos y las billeteras digitales
<!-- contexto:que-son -->
En este informe, un neobanco es una entidad vigilada por la SFC que ofrece depósitos, pagos y, según su licencia, crédito, a través de canales digitales y sin red de oficinas. Una billetera digital es un depósito electrónico o de bajo monto que se abre y se usa desde el celular para guardar dinero, pagar y transferir.

Ambos modelos comparten tres rasgos: apertura remota y simplificada, operación sobre tecnología propia y una relación con el cliente que ocurre casi por completo en la aplicación. Eso les permite atender a menor costo a personas que la banca tradicional no alcanzaba: adquirir un cliente digital cuesta entre 5 % y 15 % de lo que cuesta en un banco tradicional (CGAP, 2020).
<!-- /contexto -->

### Tres licencias, un mismo propósito
<!-- contexto:licencias -->
La vertical se construyó por tres vías de licencia, todas vigiladas por la SFC. El banco puede captar en cualquier tipo de depósito y otorgar crédito. La compañía de financiamiento también capta y presta, con un capital mínimo menor: $37.984 millones en 2026, frente a $147.407 millones para un banco (SFC, capitales mínimos, 2026).

La sociedad especializada en depósitos y pagos electrónicos (SEDPE), creada por la Ley 1735 de 2014, capta mediante depósitos electrónicos y presta servicios de pagos, transferencias y giros, pero no otorga crédito. Su capital mínimo es de $11.196 millones en 2026 (SFC, capitales mínimos, 2026). Desde la expedición del Decreto 1069 de 2025, las SEDPE también pueden actuar como adquirentes.

Los depósitos de la vertical están amparados por el seguro de depósitos de Fogafín, con una cobertura de hasta $50 millones por persona en cada entidad, también en las SEDPE (Fogafín, resoluciones JD 001 y 002 de 2026).

El producto de entrada de muchas billeteras es el depósito de bajo monto: apertura simplificada y sin presencia física, con saldo y débitos mensuales de hasta 8 salarios mínimos (Decreto 222 de 2020).

La historia de la vertical es reciente. Las primeras SEDPE recibieron su autorización de funcionamiento entre 2017 y 2019, el primer banco digital del universo en 2021 y las compañías de financiamiento digitales, sobre todo desde 2022. Entre 2025 y 2026, la SFC autorizó cuatro nuevas licencias de la vertical (SFC, resoluciones de autorización, 2017-2026).
<!-- /contexto -->

### Universo
<!-- analisis:universo -->
El universo son las asociadas de Colombia Fintech vigiladas por la SFC que operan como banco digital, compañía de financiamiento digital o sociedad especializada en depósitos y pagos electrónicos (SEDPE). A {{mes:informe}}, {{n_ent:activo:informe}} de ellas reportaban información; las que recibieron su licencia en 2026 aparecen en las series recientes.
<!-- /analisis -->

```grafico
{"tipo": "universo"}
```

### Fuentes, corte y comparabilidad
<!-- analisis:metodologia -->
Todas las cifras provienen de datos abiertos de la Superintendencia Financiera de Colombia (SFC) y de Fogafín, publicados en datos.gov.co, con cálculos de Colombia Fintech. Las comparaciones anuales usan el corte de {{mes:informe}} frente a {{mes:base}}; las series llegan hasta el último dato publicado y se actualizan cada mes.

El informe presenta la vertical en agregado y la compara con el sistema. El sistema de referencia son los establecimientos de crédito: bancos, corporaciones financieras, compañías de financiamiento y cooperativas financieras. Las participaciones se calculan sobre el sistema con las SEDPE incluidas.

Fogafín publica cortes trimestrales sin diciembre, por lo que se usa el más cercano disponible. Los datos de inclusión financiera son trimestrales. La calificación de la cartera por categorías de riesgo no se analiza, porque solo una parte de la cartera de la vertical la reporta.
<!-- /analisis -->

### Definiciones
- **Cliente:** titular de al menos un producto de depósito en la entidad, según los reportes de captaciones de la SFC. La suma entre entidades cuenta más de una vez a quien tenga productos en varias.
- **Depositante:** persona con al menos un depósito en la entidad, según Fogafín; no se repite entre productos de la misma entidad.
- **Cuenta activa:** producto con movimientos en el periodo definido por cada fuente.
- **Depósito de bajo monto:** producto de apertura simplificada, con límites de saldo y de transacciones mensuales.
- **Cartera de consumo vencida:** cartera de consumo en mora sobre la cartera de consumo total.
- **Vertical:** conjunto de neobancos y billeteras digitales del universo, sumados.
