## III. Clientes y cuentas

<!-- analisis:clientes-sintesis -->
La vertical atiende a dos públicos que se complementan: personas que buscan una cuenta de ahorro remunerada y personas que usan depósitos electrónicos para pagar y transferir. Ambos crecen, y lo que más distingue a la vertical no es cuántas cuentas abre, sino cuántas se usan.
<!-- /analisis -->

### Clientes por producto
<!-- analisis:clientes -->
A {{mes:informe}}, las entidades de la vertical tenían {{v:clientes_ahorro:universo:informe:millones}} de clientes de ahorro, {{crec:clientes_ahorro:universo}} más que un año antes. En el sistema, ese número creció {{crec:clientes_ahorro:sis_ec}}.

En depósitos electrónicos, el producto de las billeteras, la vertical sumaba {{v:clientes_depelec:universo:informe:millones}} de clientes, con un crecimiento de {{crec:clientes_depelec:universo}}. Ahí su peso es mayor: reúne {{part:clientes_depelec:universo:sis_total:informe}} de los clientes de depósitos electrónicos del país.

Después del corte, el ahorro digital siguió sumando personas: en {{mes:clientes_ahorro}} la vertical llegó a {{v:clientes_ahorro:universo:ultimo:millones}} de clientes de ahorro.
<!-- /analisis -->

```grafico
{"id": "clientes_ahorro", "tipo": "lineas", "indicador": "clientes_ahorro", "entidades": ["universo"], "formato": "millones", "desde": "2023-01-31", "rotulo": "Clientes de cuentas de ahorro", "titulo": "Los clientes de ahorro de la vertical llegaron a {{v:clientes_ahorro:universo:ultimo:millones}} en {{fecha:clientes_ahorro}}", "nota": "Un cliente con productos en varias entidades se cuenta en cada una."}
```

```grafico
{"id": "clientes_depelec", "tipo": "lineas", "indicador": "clientes_depelec", "entidades": ["universo", "grupo_sedpe"], "formato": "millones", "desde": "2023-01-31", "rotulo": "Clientes de depósitos electrónicos", "titulo": "Los depósitos electrónicos de la vertical suman {{v:clientes_depelec:universo:ultimo:millones}} de clientes", "nota": "Un cliente con productos en varias entidades se cuenta en cada una."}
```

### Depositantes sin doble conteo
<!-- analisis:depositantes -->
Las cifras de la SFC cuentan una vez por producto. Fogafín, que asegura los depósitos, cuenta personas: cada depositante aparece una sola vez por entidad. Con esa medida, la vertical tenía {{v:depositantes:universo:ultimo:millones}} de depositantes en {{mes:depositantes}}.

Casi todos son personas naturales: las personas jurídicas son {{ratio:depositantes_pj:depositantes:universo:ultimo}} del total. El mercado de pequeños negocios es, por eso, uno de los espacios de crecimiento más claros para la vertical.
<!-- /analisis -->

### Cuentas que se usan
<!-- analisis:activas -->
Tener una cuenta no es lo mismo que usarla, y en este punto la vertical marca la diferencia. A {{mes:informe}}, {{ratio:ctas_ahorro_activas:ctas_ahorro_total:universo:informe}} de sus cuentas de ahorro estaban activas, frente a {{ratio:ctas_ahorro_activas:ctas_ahorro_total:sis_ec:informe}} en los establecimientos de crédito.

Con la medida de Fogafín, que incluye los depósitos electrónicos y de bajo monto, {{ratio:productos_activos:productos_total:universo:ultimo}} de los productos de depósito de la vertical estaban activos en {{mes:productos_activos}}, frente a {{ratio:productos_activos:productos_total:sis_ec:ultimo}} en el sistema.

La lectura es directa: para buena parte de sus clientes, la cuenta digital es la cuenta del día a día, la que recibe el ingreso y desde la que se paga.
<!-- /analisis -->

```grafico
{"id": "ahorro_activas", "tipo": "barras", "ratio": ["ctas_ahorro_activas", "ctas_ahorro_total"], "fecha": "informe", "formato": "pct", "entidades": ["universo", "sis_ec"], "rotulo": "Cuentas de ahorro activas", "titulo": "{{ratio:ctas_ahorro_activas:ctas_ahorro_total:universo:informe}} de las cuentas de ahorro de la vertical están activas; en el sistema, {{ratio:ctas_ahorro_activas:ctas_ahorro_total:sis_ec:informe}}"}
```

```grafico
{"id": "productos_activos", "tipo": "barras", "ratio": ["productos_activos", "productos_total"], "fecha": "ultimo", "formato": "pct", "entidades": ["universo", "grupo_cf", "grupo_sedpe", "sis_ec"], "rotulo": "Productos de depósito activos (Fogafín)", "titulo": "{{ratio:productos_activos:productos_total:universo:ultimo}} de los productos de depósito de la vertical están activos", "nota": "Incluye cuentas de ahorro, depósitos electrónicos y de bajo monto."}
```

<!-- contexto:actividad-contexto -->
El uso de las cuentas es hoy el gran reto de la inclusión financiera en Colombia. En 2025, 96,5 % de los adultos tenía al menos un producto de depósito, pero solo 85,5 % tenía uno activo (Reporte de Inclusión Financiera 2025, SFC y Banca de las Oportunidades). Cerrar la distancia entre tener una cuenta y usarla es justo donde las cuentas digitales muestran sus mejores resultados.

Como referencia internacional, en el dinero móvil de América Latina la tasa de actividad a 90 días fue de 56,6 % en 2025 (GSMA, 2026).
<!-- /contexto -->

### Una cuenta por producto
<!-- analisis:cuentas -->
La vertical administraba {{v:cuentas_ahorro:universo:informe:millones}} de cuentas de ahorro y {{v:cuentas_depelec:universo:informe:millones}} de depósitos electrónicos a {{mes:informe}}. La relación entre cuentas y clientes es casi uno a uno: cada persona tiene una sola cuenta por producto en cada entidad, un rasgo de diseño de los productos digitales.
<!-- /analisis -->
