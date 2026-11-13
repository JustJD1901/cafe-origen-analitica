# Bitacora Café Origen Analítica

## Diccionario de datos

+ ID: 
    + Tipo: Number
    + Significado: Identificador del 1 al 12

+ Fecha:
    + Tipo: String
    + Significado: Fecha de la venta en formato Año, Mes, Día

+ Cliente:
    + Tipo: String
    + Significado: Código del cliente que compró

+ Producto:
    + Tipo: String
    + Significado: Nombre del producto que se compró

+ Ciudad: 
    + Tipo: String
    + Significado: Ciudad de la venta o del cliente

+ Cantidad: 
    + Tipo: Number
    + Significado: Cantidad vendida del producto

+ Precio: 
    + Tipo: Number
    + Significado: Precio del producto por unidad


## Casos borde detectados

+ Problema 1:
    + Descripción: Ciudades con espacios y minúsculas
    + Decisión: Normalizar antes de hacer la comparación

+ Problema 2:
    + Descripción: Cantidad errónea en la venta con id: 8
    + Decisión: No cuenta en el registro

+ Problema 3:
    + Descripción: Los clientes C01, C02 y C03 compran más de una vez
    + Decisión: Es válido