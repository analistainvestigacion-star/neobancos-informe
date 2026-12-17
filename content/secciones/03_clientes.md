## III. Clientes y cuentas

<!-- analisis:clientes-sintesis -->
La vertical atiende a dos públicos que se complementan: personas que buscan una cuenta de ahorro remunerada y personas que usan depósitos electrónicos para pagar y transferir. Ambos crecen, y una proporción alta de sus cuentas está activa.
<!-- /analisis -->

### Clientes por producto
<!-- analisis:clientes -->
A {{mes:informe}}, las entidades de la vertical tenían {{v:clientes_ahorro:universo:informe:millones}} de clientes de ahorro, {{crec:clientes_ahorro:universo}} más que un año antes. En el sistema, ese número creció {{crec:clientes_ahorro:sis_total}}. En {{mes:clientes_ahorro}} eran {{v:clientes_ahorro:universo:ultimo:millones}}, {{crec12:clientes_ahorro:universo}} más que un año antes (sistema: {{crec12:clientes_ahorro:sis_total}}).

En depósitos electrónicos, el producto de las billeteras, la vertical sumaba {{v:clientes_depelec:universo:informe:millones}} de clientes, con un crecimiento de {{crec:clientes_depelec:universo}}. Ahí su peso es mayor: reúne {{part:clientes_depelec:universo:sis_total:informe}} de los clientes de depósitos electrónicos del país. En {{mes:clientes_depelec}} sumaba {{v:clientes_depelec:universo:ultimo:millones}} de clientes de este producto, {{crec12:clientes_depelec:universo}} más que un año antes, y {{part:clientes_depelec:universo:sis_total:ultimo}} del país.

El CDT fue el producto que más creció en número de clientes. La vertical pasó de {{v:clientes_cdt:universo:base:miles}} a {{v:clientes_cdt:universo:informe:miles}} clientes de CDT en {{anio}}, y su participación en los clientes de CDT del sistema subió de {{part:clientes_cdt:universo:sis_total:base}} a {{part:clientes_cdt:universo:sis_total:informe}}. En {{mes:clientes_cdt}} tenía {{v:clientes_cdt:universo:ultimo:miles}} clientes de CDT, {{part:clientes_cdt:universo:sis_total:ultimo}} del sistema.
<!-- /analisis -->

```grafico
{"id": "clientes_ahorro", "tipo": "lineas", "indicador": "clientes_ahorro", "entidades": ["universo"], "formato": "millones", "desde": "2023-01-31", "rotulo": "Clientes de cuentas de ahorro", "titulo": "Los clientes de ahorro de la vertical llegaron a {{v:clientes_ahorro:universo:ultimo:millones}} en {{fecha:clientes_ahorro}}", "nota": "Un cliente con productos en varias entidades se cuenta en cada una."}
```

```grafico
{"id": "clientes_depelec", "tipo": "lineas", "indicador": "clientes_depelec", "entidades": ["universo", "grupo_sedpe"], "formato": "millones", "desde": "2023-01-31", "rotulo": "Clientes de depósitos electrónicos", "titulo": "Los depósitos electrónicos de la vertical suman {{v:clientes_depelec:universo:ultimo:millones}} de clientes", "nota": "Un cliente con productos en varias entidades se cuenta en cada una."}
```

### Participación por tipo de depósito
<!-- analisis:participacion-tipo -->
La vertical reunió {{part:depositos_total:universo:sis_total:informe}} de los depósitos del sistema a {{mes:informe}}, frente a {{part:depositos_total:universo:sis_total:base}} un año antes. Su peso es mayor en clientes que en saldos: atiende a {{part:clientes_depelec:universo:sis_total:informe}} de los clientes de depósitos electrónicos del país, {{part:clientes_cdt:universo:sis_total:informe}} de los de CDT y {{part:clientes_ahorro:universo:sis_total:informe}} de los de cuentas de ahorro.
<!-- /analisis -->

**Participación de la vertical por tipo de depósito, corte del informe ({{mes:informe}})**

| Tipo de depósito | Participación en los clientes del sistema, {{corte}} | Participación en el saldo del sistema, {{base}} | Participación en el saldo del sistema, {{corte}} | Crecimiento del saldo en {{anio}}: vertical | Crecimiento del saldo en {{anio}}: sistema |
|---|---|---|---|---|---|
| Depósitos totales | {{part:clientes_dep_total:universo:sis_total:informe}} | {{part:depositos_total:universo:sis_total:base}} | {{part:depositos_total:universo:sis_total:informe}} | {{crec:depositos_total:universo}} | {{crec:depositos_total:sis_total}} |
| Cuentas de ahorro | {{part:clientes_ahorro:universo:sis_total:informe}} | {{part:dep_ahorro_total:universo:sis_total:base}} | {{part:dep_ahorro_total:universo:sis_total:informe}} | {{crec:dep_ahorro_total:universo}} | {{crec:dep_ahorro_total:sis_total}} |
| CDT | {{part:clientes_cdt:universo:sis_total:informe}} | {{part:dep_cdt:universo:sis_total:base}} | {{part:dep_cdt:universo:sis_total:informe}} | {{crec:dep_cdt:universo}} | {{crec:dep_cdt:sis_total}} |
| Depósitos electrónicos | {{part:clientes_depelec:universo:sis_total:informe}} | {{part:dep_electronicos:universo:sis_total:base}} | {{part:dep_electronicos:universo:sis_total:informe}} | {{crec:dep_electronicos:universo}} | {{crec:dep_electronicos:sis_total}} |

**Participación de la vertical por tipo de depósito, último dato disponible ({{mes:depositos_total}})**

| Tipo de depósito | Participación en los clientes del sistema | Participación en el saldo del sistema | Crecimiento anual del saldo: vertical | Crecimiento anual del saldo: sistema |
|---|---|---|---|---|
| Depósitos totales | {{part:clientes_dep_total:universo:sis_total:ultimo}} | {{part:depositos_total:universo:sis_total:ultimo}} | {{crec12:depositos_total:universo}} | {{crec12:depositos_total:sis_total}} |
| Cuentas de ahorro | {{part:clientes_ahorro:universo:sis_total:ultimo}} | {{part:dep_ahorro_total:universo:sis_total:ultimo}} | {{crec12:dep_ahorro_total:universo}} | {{crec12:dep_ahorro_total:sis_total}} |
| CDT | {{part:clientes_cdt:universo:sis_total:ultimo}} | {{part:dep_cdt:universo:sis_total:ultimo}} | {{crec12:dep_cdt:universo}} | {{crec12:dep_cdt:sis_total}} |
| Depósitos electrónicos | {{part:clientes_depelec:universo:sis_total:ultimo}} | {{part:dep_electronicos:universo:sis_total:ultimo}} | {{crec12:dep_electronicos:universo}} | {{crec12:dep_electronicos:sis_total}} |

*Fuente: SFC, CUIF (saldos) y captaciones por rangos (clientes); cálculos de Colombia Fintech. Sistema: establecimientos de crédito y SEDPE. Los clientes de depósitos totales suman los clientes de ahorro, CDT, depósitos electrónicos y cuenta corriente, con el mismo método para la vertical y para el sistema; una persona con dos productos en la misma entidad cuenta dos veces en ambos lados. Los depósitos electrónicos son la cuenta contable de los productos tipo billetera (la que usan las SEDPE y también algunos bancos y compañías de financiamiento); desde el Decreto 222 de 2020 casi todos funcionan bajo el régimen de depósitos de bajo monto, aunque no son exactamente lo mismo: un depósito de bajo monto también puede registrarse como cuenta de ahorro.*

<!-- analisis:participacion-lectura -->
El saldo en CDT de la vertical se duplicó en {{anio}} ({{crec:dep_cdt:universo}}). Varias entidades empezaron a ofrecer CDT (n = {{n_ent:dep_cdt:base}} en {{base}} y {{n_ent:dep_cdt:informe}} en {{corte}}) y, en la más grande, parte del ahorro migró hacia ese producto. A panel constante, la variación del saldo en CDT fue {{crec_pc:dep_cdt}}.

En CDT, la vertical pasó de {{part:dep_cdt:universo:sis_total:base}} a {{part:dep_cdt:universo:sis_total:informe}} del saldo del sistema. Los depósitos electrónicos crecieron {{crec:dep_electronicos:universo}}, y su participación pasó de {{part:dep_electronicos:universo:sis_total:base}} a {{part:dep_electronicos:universo:sis_total:informe}}.

El saldo en cuentas de ahorro creció {{crec:dep_ahorro_total:universo}}, frente a {{crec:dep_ahorro_total:sis_total}} del sistema, mientras el número de clientes de ahorro aumentó {{crec:clientes_ahorro:universo}}. En los doce meses a {{mes:dep_ahorro_total}}, el saldo de ahorro creció {{crec12:dep_ahorro_total:universo}}, frente a {{crec12:dep_ahorro_total:sis_total}} del sistema.

> **A {{mes:depositos_total}}, la vertical tenía {{part:depositos_total:universo:sis_total:ultimo}} de los depósitos del sistema: {{part:dep_ahorro_total:universo:sis_total:ultimo}} del ahorro, {{part:dep_cdt:universo:sis_total:ultimo}} de los CDT y {{part:dep_electronicos:universo:sis_total:ultimo}} de los depósitos electrónicos.** En {{mes:base}} tenía {{part:depositos_total:universo:sis_total:base}} de los depósitos y {{part:dep_electronicos:universo:sis_total:base}} de los depósitos electrónicos.
<!-- /analisis -->

### Depositantes sin doble conteo
<!-- analisis:depositantes -->
Las cifras de la SFC cuentan una vez por producto. Fogafín, que asegura los depósitos, cuenta personas: cada depositante aparece una sola vez por entidad. Con esa medida, la vertical tenía {{v:depositantes:universo:informe:millones}} de depositantes en {{mes_en:depositantes:universo:informe}} (Fogafín no publica corte de diciembre) y {{v:depositantes:universo:ultimo:millones}} en {{mes:depositantes}}, {{crec12:depositantes:universo}} más que un año antes.

Casi todos son personas naturales: las personas jurídicas eran {{ratio:depositantes_pj:depositantes:universo:informe}} del total en {{mes_en:depositantes:universo:informe}} y {{ratio:depositantes_pj:depositantes:universo:ultimo}} en {{mes:depositantes}}. El mercado de pequeños negocios es, por eso, uno de los espacios de crecimiento más claros para la vertical.
<!-- /analisis -->

### Cuentas que se usan
<!-- analisis:activas -->
Tener una cuenta no es lo mismo que usarla. A {{mes:informe}}, {{ratio:ctas_ahorro_activas:ctas_ahorro_total:universo:informe}} de sus cuentas de ahorro estaban activas, frente a {{ratio:ctas_ahorro_activas:ctas_ahorro_total:sis_ec:informe}} en los establecimientos de crédito. En {{mes:ctas_ahorro_activas}}: {{ratio:ctas_ahorro_activas:ctas_ahorro_total:universo:ultimo}} frente a {{ratio:ctas_ahorro_activas:ctas_ahorro_total:sis_ec:ultimo}}.

Con la medida de Fogafín, que incluye los depósitos electrónicos y de bajo monto, {{ratio:productos_activos:productos_total:universo:informe}} de los productos de depósito de la vertical estaban activos en {{mes_en:productos_activos:universo:informe}}, frente a {{ratio:productos_activos:productos_total:sis_ec:informe}} en los establecimientos de crédito. En {{mes:productos_activos}}: {{ratio:productos_activos:productos_total:universo:ultimo}} frente a {{ratio:productos_activos:productos_total:sis_ec:ultimo}}.

Una explicación posible es que, para buena parte de sus clientes, la cuenta digital es la que recibe el ingreso y desde la que se paga. Las definiciones de cuenta activa difieren entre fuentes y tipos de entidad, así que la comparación es indicativa.
<!-- /analisis -->

```grafico
{"id": "ahorro_activas", "tipo": "barras", "ratio": ["ctas_ahorro_activas", "ctas_ahorro_total"], "fecha": "informe", "formato": "pct", "entidades": ["universo", "sis_ec"], "rotulo": "Cuentas de ahorro activas", "titulo": "{{ratio:ctas_ahorro_activas:ctas_ahorro_total:universo:informe}} de las cuentas de ahorro de la vertical están activas; en los establecimientos de crédito, {{ratio:ctas_ahorro_activas:ctas_ahorro_total:sis_ec:informe}}", "nota": "Cuenta activa según el reporte de inclusión financiera de la SFC; las definiciones pueden diferir entre tipos de entidad."}
```

```grafico
{"id": "productos_activos", "tipo": "barras", "ratio": ["productos_activos", "productos_total"], "fecha": "ultimo", "formato": "pct", "entidades": ["universo", "grupo_cf", "grupo_sedpe", "sis_ec"], "rotulo": "Productos de depósito activos (Fogafín)", "titulo": "{{ratio:productos_activos:productos_total:universo:ultimo}} de los productos de depósito de la vertical están activos", "nota": "Incluye cuentas de ahorro, depósitos electrónicos y de bajo monto. Estado del producto según el reporte de cada entidad a Fogafín."}
```

<!-- contexto:actividad-contexto -->
El uso de las cuentas es hoy el gran reto de la inclusión financiera en Colombia. En 2025, 96,5 % de los adultos tenía al menos un producto de depósito, pero solo 85,5 % tenía uno activo (Reporte de Inclusión Financiera 2025, SFC y Banca de las Oportunidades). Las tasas de actividad de la vertical, más altas que las del sistema, son relevantes para ese reto.

Como referencia internacional, en el dinero móvil de América Latina la tasa de actividad a 90 días fue de 56,6 % en 2025 (GSMA, 2026).
<!-- /contexto -->

### Una cuenta por producto
<!-- analisis:cuentas -->
La vertical administraba {{v:cuentas_ahorro:universo:informe:millones}} de cuentas de ahorro y {{v:cuentas_depelec:universo:informe:millones}} de depósitos electrónicos a {{mes:informe}}. Con el último dato disponible, de {{mes:cuentas_ahorro}}, eran {{v:cuentas_ahorro:universo:ultimo:millones}} de cuentas de ahorro y {{v:cuentas_depelec:universo:ultimo:millones}} de depósitos electrónicos. La relación entre cuentas y clientes es cercana a uno: en promedio, cada cliente tiene una cuenta por producto en cada entidad.
<!-- /analisis -->
