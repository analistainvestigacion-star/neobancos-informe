## I. Introducción y metodología

<!-- analisis:sintesis -->
Los neobancos y las billeteras digitales se han convertido en una de las verticales más dinámicas del sistema financiero colombiano. Crecen varias veces más rápido que el sistema, atienden a millones de personas con cuentas que se usan todos los días y llevan el ahorro, los pagos y el crédito formal a quienes antes estaban por fuera.
<!-- /analisis -->

```cifras
[{"valor": "{{v:activo:universo:informe:billones}}", "texto": "en activos a {{mes:informe}}, {{crec:activo:universo}} más que un año antes; {{v:activo:universo:ultimo:billones}} en {{mes:activo}}"},
 {"valor": "{{v:depositos_total:universo:informe:billones}}", "texto": "en depósitos, {{part:depositos_total:universo:sis_total:informe}} del sistema; {{v:depositos_total:universo:ultimo:billones}} y {{part:depositos_total:universo:sis_total:ultimo}} en {{mes:depositos_total}}"},
 {"valor": "{{v:bm_cuentas:universo:informe:millones}}", "texto": "de depósitos de bajo monto, {{ratio:bm_activos:bm_cuentas:universo:informe}} de ellos activos; {{v:bm_cuentas:universo:ultimo:millones}} y {{ratio:bm_activos:bm_cuentas:universo:ultimo}} activos en {{mes:bm_cuentas}}"},
 {"valor": "{{v:tarjetas_credito:universo:informe:millones}}", "texto": "de tarjetas de crédito vigentes, {{part:tarjetas_credito:universo:sis_total:informe}} de las del país; {{v:tarjetas_credito:universo:ultimo:millones}} y {{part:tarjetas_credito:universo:sis_total:ultimo}} en {{mes:tarjetas_credito}}"}]
```

### Por qué este informe
<!-- contexto:por-que -->
Colombia vive un momento de cambio en la forma en que las personas guardan, mueven y piden dinero. El 6 de octubre de 2025 entró en operación plena Bre-B, el sistema de pagos inmediatos interoperado del Banco de la República. En sus primeros doce meses, de octubre de 2025 a septiembre de 2026, se hicieron 1.751 millones de transferencias por $257,6 billones.

En abril de 2026 entró en vigor el régimen obligatorio de finanzas abiertas, con obligaciones escalonadas (Decreto 368 de 2026), y entre 2025 y 2026 la Superintendencia Financiera autorizó nuevas licencias para entidades digitales. Los neobancos y las billeteras están en el centro de esos cambios.

En ese contexto, Colombia Fintech publica este informe como un bien público: una medición periódica, con datos oficiales y abiertos, del tamaño y la evolución de la vertical. Su propósito es ofrecer a reguladores, entidades, academia y medios una base común de cifras para conversar sobre su futuro.
<!-- /contexto -->

### Qué son los neobancos y las billeteras digitales
<!-- contexto:que-son -->
Un neobanco es una entidad financiera vigilada por la Superintendencia Financiera de Colombia (SFC) que ofrece sus productos por canales digitales, sin red de oficinas. Según su licencia, puede recibir depósitos, prestar servicios de pago y otorgar crédito. Una billetera digital es un producto de depósito, electrónico o de bajo monto, que se abre y se maneja desde el celular para guardar dinero, recibir pagos, pagar en comercios y transferir a otras personas.

Ambos modelos comparten tres características: la apertura del producto es remota y con trámite simplificado, la operación se apoya en tecnología propia y en la validación digital de la identidad, y la relación con el cliente ocurre casi por completo en la aplicación. Esas características reducen el costo de atender a cada cliente y permiten llegar a personas que la banca tradicional no alcanzaba: adquirir un cliente digital cuesta entre 5 % y 15 % de lo que cuesta en un banco tradicional (CGAP, 2020).

En Colombia no existe una licencia específica para neobancos. Las entidades digitales operan con las mismas figuras legales que el resto del sistema financiero y cumplen las mismas reglas prudenciales, de protección al consumidor y de prevención del lavado de activos. Lo que las distingue es su modelo de operación.

Ese modelo suele avanzar por etapas. Muchas entidades empiezan con una cuenta transaccional o un depósito de bajo monto para pagos y transferencias, después suman ahorro remunerado y CDT, y luego ofrecen crédito, en especial tarjetas y crédito de consumo.
<!-- /contexto -->

### Licencias de la vertical
<!-- contexto:licencias -->
Las entidades del informe operan con tres licencias que otorga la SFC. La autorización tiene dos etapas: primero la de constitución y después la de funcionamiento, con el certificado de autorización (Estatuto Orgánico del Sistema Financiero, Decreto 663 de 1993, artículo 53). Cada licencia habilita operaciones distintas y exige un capital mínimo de constitución diferente, que la SFC actualiza cada año con la inflación (Decreto 663 de 1993, artículo 80; SFC, capitales mínimos, 2026).

#### Establecimiento bancario

Es la licencia más amplia. El Estatuto Orgánico del Sistema Financiero define a los bancos (Decreto 663 de 1993, artículo 2, numeral 2). Son las instituciones que captan recursos en cuenta corriente y en otros depósitos a la vista o a término para hacer operaciones activas de crédito. Entre sus operaciones autorizadas están recibir depósitos en cuenta corriente, de ahorro y a término, otorgar crédito y hacer pagos y traspasos (artículo 7, literal e, modificado por la Ley 1328 de 2009, artículo 26). Capital mínimo en 2026: $147.407 millones (SFC, 2026).

#### Compañía de financiamiento

Capta recursos a término para hacer operaciones activas de crédito y de leasing (Decreto 663 de 1993, artículo 2, numeral 5, modificado por la Ley 510 de 1999, artículo 16). Sus operaciones autorizadas incluyen captar ahorro mediante depósitos a término y otorgar préstamos (artículo 24). No puede ofrecer cuentas corrientes. Capital mínimo en 2026: $37.984 millones (SFC, 2026).

#### Sociedad especializada en depósitos y pagos electrónicos (SEDPE)

La creó la Ley 1735 de 2014. Su objeto exclusivo es captar recursos mediante depósitos electrónicos, hacer pagos y traspasos, tomar préstamos para financiar su operación y enviar y recibir giros financieros (Ley 1735 de 2014, artículo 1). La misma ley le prohíbe otorgar crédito (artículo 1, parágrafo 1) y la obliga a inscribirse en el seguro de depósitos de Fogafín (artículo 1, parágrafo 2).

El Decreto 1491 de 2015 la reglamentó en el Libro 38 de la Parte 2 del Decreto 2555 de 2010. Los recursos que capta deben mantenerse en el Banco de la República o en depósitos a la vista en establecimientos de crédito. Desde el Decreto 1692 de 2020 también puede ser adquirente de pagos con tarjeta (Decreto 2555 de 2010, artículo 2.17.3.1.1). Capital mínimo en 2026: $11.196 millones (SFC, 2026).

#### Licenciamiento temporal: Espacio Controlado de Prueba

El Decreto 1234 de 2020 permite a una empresa probar, con supervisión de la SFC, actividades propias de una entidad vigilada mediante un certificado de operación temporal de hasta dos años. Al terminar la prueba puede solicitar la licencia completa y acreditar los requisitos que cumplió durante ella.

#### Billeteras dentro de entidades existentes

Algunos bancos ofrecen billeteras digitales como un producto propio, con depósitos de bajo monto. Esas billeteras no tienen una licencia separada y la SFC no publica sus cifras por aparte, por lo que no hacen parte del universo de este informe.

Los depósitos de la vertical están amparados por el seguro de depósitos de Fogafín, con una cobertura de hasta $50 millones por persona en cada entidad, también en las SEDPE (Fogafín, resoluciones JD 001 y 002 de 2026).

La historia de la vertical es reciente. Las primeras SEDPE recibieron su autorización de funcionamiento entre 2017 y 2019, el primer banco digital del universo en 2021 y las compañías de financiamiento digitales, sobre todo desde 2022. Entre 2025 y 2026, la SFC autorizó cuatro nuevas licencias de la vertical (SFC, resoluciones de autorización, 2017-2026).
<!-- /contexto -->

### Universo
<!-- analisis:universo -->
El universo son las asociadas de Colombia Fintech vigiladas por la SFC que operan como banco digital, compañía de financiamiento digital o sociedad especializada en depósitos y pagos electrónicos (SEDPE). A {{mes:informe}}, {{n_ent:activo:informe}} de ellas reportaban información, y en {{mes:activo}}, {{n_ent:activo:ultimo}}; las que recibieron su licencia en 2026 aparecen en las series recientes.
<!-- /analisis -->

```grafico
{"tipo": "universo"}
```

### Fuentes, corte y comparabilidad
<!-- analisis:metodologia -->
Todas las cifras provienen de datos abiertos de la Superintendencia Financiera de Colombia (SFC) y de Fogafín, publicados en datos.gov.co, con cálculos de Colombia Fintech. Las comparaciones anuales usan el corte de {{mes:informe}} frente a {{mes:base}}; cada cifra se acompaña del dato más reciente disponible, y las series se actualizan cada mes.

El informe presenta la vertical en agregado y la compara con el sistema. El sistema de referencia son los establecimientos de crédito: bancos, corporaciones financieras, compañías de financiamiento y cooperativas financieras. Las participaciones se calculan sobre el sistema con las SEDPE incluidas.

Fogafín publica cortes trimestrales sin diciembre, por lo que para el corte del informe se usa el de {{mes_en:depositantes:universo:informe}}. Los datos de inclusión financiera son trimestrales. La calificación de la cartera por categorías de riesgo no se analiza, porque solo una parte de la cartera de la vertical la reporta.
<!-- /analisis -->

### Definiciones
- **Cliente:** titular de al menos un producto de depósito en la entidad, según los reportes de captaciones de la SFC. La suma entre entidades cuenta más de una vez a quien tenga productos en varias.
- **Depositante:** persona con al menos un depósito en la entidad, según Fogafín; no se repite entre productos de la misma entidad.
- **Cuenta activa:** producto con movimientos en el periodo definido por cada fuente.
- **Depósito de bajo monto:** producto de apertura simplificada, con límites de saldo y de transacciones mensuales.
- **Cartera de consumo vencida:** cartera de consumo en mora sobre la cartera de consumo total.
- **Vertical:** conjunto de neobancos y billeteras digitales del universo, sumados.
