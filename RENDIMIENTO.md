# Café Origen · Informe de rendimiento v0.2

## Cómo se midió

Se usó Node.js v26.13.0 con ventas sintéticas del generador. Para reproducir el conteo, ejecutar `node src/medir.js`. Para medir el tiempo, ejecutar `node src/medir-informe.js`. El script usa el mismo arreglo de 10.000 ventas para todas las funciones y registra la mediana de tres muestras por cálculo. Cada muestra promedia varias llamadas para las funciones breves. Los tiempos cubren el cálculo y excluyen la generación de datos, el formato de pesos y la salida por consola.

En la tabla, n es el número de ventas, v las ventas válidas, q las coincidencias por ciudad antes de filtrar por cantidad, c las ciudades agrupadas, p los productos agrupados, d las ventas de una fecha, m las coincidencias válidas de ciudad y r los clientes recurrentes. El espacio incluye el resultado y las estructuras intermedias, sin contar el arreglo de entrada. Se consideran nombres de longitud acotada y consultas a las claves de los acumuladores de costo constante en el análisis.

## Complejidad del motor con 10.000 ventas

| Función | Qué hace | Tiempo | Espacio | Justificación | 10.000 ventas | 1.000.000 estimado (ms) |
|---|---|---|---|---|---:|---:|
| `valorVenta` | Calcula el importe de una venta | O(1) | O(1) | Una multiplicación. | 0,000018 ms | 0,000018 |
| `primeraVenta` | Lee la primera venta | O(1) | O(1) | Acceso por índice, devuelve una referencia. | 0,000017 ms y 1 operación | 0,000017 |
| `totalVendido` | Suma los ingresos válidos | O(n) | O(1) | Un recorrido y un acumulador. | 0,261 ms y 20.000 operaciones | 26,097 |
| `totalUnidades` | Suma las cantidades válidas | O(n) | O(1) | Un recorrido y un acumulador. | 0,152 ms | 15,249 |
| `ventaMayorValor` | Busca la venta válida de mayor valor | O(n) | O(1) | Un recorrido con una referencia al máximo. | 0,168 ms y 39.999 operaciones | 16,789 |
| `ventasDeCiudad` | Suma los ingresos de una ciudad con un filtro manual | O(n) | O(q), hasta O(n) | Recorre n y luego suma las q ventas guardadas. | 1,229 ms | 122,916 |
| `promedioPorVenta` | Calcula el ticket promedio | O(n) | O(1) | Cuenta válidas y, si las hay, hace otra pasada para sumar. | 0,046 ms | 4,560 |
| `ventasValidas` | Filtra las ventas con cantidad positiva | O(n) | O(v), hasta O(n) | El filtro visita n elementos y conserva v referencias. | 0,221 ms | 22,144 |
| `resumenVentas` | Construye resúmenes de las ventas válidas | O(n) | O(v), hasta O(n) | Filtra y crea un objeto por cada venta válida. | 1,496 ms | 149,599 |
| `totalVendidoM` | Suma los ingresos válidos con métodos | O(n) | O(v), hasta O(n) | Crea un filtro de válidas y lo reduce a una suma. | 0,328 ms | 32,818 |
| `unidadesVendidasM` | Suma unidades válidas con métodos | O(n) | O(v), hasta O(n) | Crea un filtro de válidas y lo reduce a un total de unidades. | 0,275 ms | 27,489 |
| `ventasPorCiudadM` | Suma los ingresos de una ciudad con métodos | O(n) | O(q), hasta O(n) | Guarda coincidencias y filtra las válidas antes de sumar. | 1,248 ms | 124,829 |
| `totalPorCiudad` | Agrupa ingresos por ciudad | O(n) | O(v + c), hasta O(n) | Crea resúmenes y un acumulador con c ciudades. | 3,243 ms y 50.000 operaciones | 324,328 |
| `unidadesPorProducto` | Agrupa unidades por producto | O(n) | O(v + p), hasta O(n) | Crea un filtro de válidas y un acumulador con p productos. | 0,455 ms | 45,522 |
| `valorPorProducto` | Agrupa ingresos por producto | O(n) | O(v + p), hasta O(n) | Crea resúmenes y un acumulador con p productos. | 1,671 ms | 167,055 |
| `topProductosPorValor` | Devuelve los k productos de mayor ingreso | O(n + p log p) | O(v + p), hasta O(n) | Agrupa las ventas, copia y ordena p pares. La salida tiene como máximo p elementos. | 1,892 ms | 189,155 |
| `ventasDelDia` | Filtra por fecha | O(n) | O(d), hasta O(n) | El filtro conserva las d coincidencias. | 0,132 ms | 13,245 |
| `totalCiudadCadena` | Suma ingresos de una ciudad con cuatro métodos | O(n) | O(n) | Crea tres arreglos intermedios, con n, m y m elementos. | 1,737 ms | 173,749 |
| `totalCiudadUnaPasada` | Suma ingresos de una ciudad con un ciclo | O(n) | O(1) | Recorre una vez y conserva un acumulador. | 1,224 ms | 122,353 |
| `clientesRecurrentes` | Identifica clientes con más de un registro | O(n³) en el peor caso | O(r), hasta O(n) | Compara todos los pares. En coincidencias escanea hasta r códigos con includes. | 911,496 ms | 9.114.956,000 |

`normalizarCiudad`, auxiliar interno, quita espacios, unifica Unicode y pasa el nombre a minúsculas. Su tiempo y espacio son O(1) respecto a n para las ciudades del catálogo. Su costo está incluido en las funciones que lo llaman. Para el ranking, el límite O(p log p) corresponde al ordenamiento de p pares en V8. [Documentación de V8 sobre el ordenamiento](https://v8.dev/blog/array-sort#timsort).

## Proyección

Para pasar de 10.000 a 1.000.000 se usó un factor de **100** en los cálculos lineales y de **1** en los accesos constantes. Para el ranking se mantiene fijo el catálogo de cinco productos. Si p crece, se suma el costo de ordenar esos productos. La proyección mantiene la distribución del generador, y los tiempos de cada fila se midieron por separado.

| Cálculo en el reporte de consola | Medido con 10.000 (ms) | Estimado con 1.000.000 (ms) |
|---|---:|---:|
| resumen general | 1,491 | 149,117 |
| ventas por ciudad | 1,856 | 185,634 |
| unidades por producto | 0,465 | 46,548 |
| top 3 por ingresos | 4,483 | 448,304 |

Para **clientes recurrentes**, se extrapoló el comportamiento cuadrático observado con las ventas generadas: 911,4956 ms × 100² = 9.114.956 ms (aprox. 2 h 32 min). La bitácora da 7.703,591 s a partir de otra corrida con 16.000 ventas. Son estimaciones de dos muestras distintas. La prueba de 100.000 dio 128,121 s frente a los 77,036 s estimados desde 16.000, por lo que la cifra al millón sirve como referencia de escala. Según la distribución de compras, las búsquedas en `includes` pueden elevar el crecimiento hasta el caso cúbico.

## Riesgos

Orden de mayor a menor según el crecimiento del tiempo, la memoria adicional y la cantidad de datos intermedios.

1. **`clientesRecurrentes`**. Los ciclos comparan todos los pares y `includes` repite búsquedas dentro de la lista de recurrentes. Es el primero que conviene optimizar.
2. **`topProductosPorValor`, `valorPorProducto`, `totalPorCiudad`, `resumenVentas` y `totalCiudadCadena`**. Crean resultados intermedios proporcionales a las ventas. En el ranking, el ordenamiento gana peso si crece el catálogo.
3. **`ventasDeCiudad`, `ventasPorCiudadM`, `ventasValidas`, `ventasDelDia`, `totalVendidoM`, `unidadesVendidasM` y `unidadesPorProducto`**. Sus filtros pueden crecer hasta el tamaño de la entrada. Guardan referencias o acumuladores según el cálculo.
4. **`totalVendido`, `totalUnidades`, `ventaMayorValor`, `promedioPorVenta` y `totalCiudadUnaPasada`**. Recorren las ventas con memoria adicional constante.
5. **`valorVenta`, `primeraVenta` y `normalizarCiudad`**. Trabajan con un registro o un nombre por llamada, independientemente del tamaño del historial.

## Plan de optimización

Para clientes recurrentes se propone recorrer las ventas una vez y guardar un conteo por código de cliente en un `Map`. Así se acumula cuántas veces aparece cada código sin comparar cada par ni buscar de nuevo en un arreglo de recurrentes. Una segunda pasada puede emitir los códigos con dos o más registros según su orden de primera aparición, que es el orden que produce el algoritmo actual. La meta es O(n) en tiempo bajo el costo promedio de acceso al mapa y O(u) en espacio, donde u es el número de clientes distintos.

La primera verificación del siguiente cambio será repetir la prueba con C01, C02 y C03 y comparar ambos métodos con entradas que tengan clientes repetidos en distinto orden. Luego se volverán a medir los mismos tamaños.