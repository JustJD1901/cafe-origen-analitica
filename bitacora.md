# Bitácora de Análisis - Café Origen v0.2

## 1. Diccionario de datos (Minirreto 1)

| Propiedad | Tipo de dato | Significado |
| :--- | :--- | :--- |
| `id` | Number | Identificador del 1 al 12 |
| `fecha` | String | Fecha de la venta en formato Año, Mes, Día |
| `cliente` | String | Código del cliente que compró |
| `producto` | String | Nombre del producto que se compró |
| `ciudad` | String | Ciudad de la venta o del cliente |
| `cantidad` | Number | Cantidad vendida del producto |
| `precio` | Number | Precio del producto por unidad |

---

## 2. Casos borde detectados en los datos (Minirreto 1)

### Hallazgo 1:
- **Descripción**: Ciudades con espacios y minúsculas
- **¿Cómo se debe tratar en el análisis?**: Normalizar antes de hacer la comparación

### Hallazgo 2:
- **Descripción**: Cantidad errónea en la venta con id: 8
- **¿Cómo se debe tratar en el análisis?**: No cuenta en el registro

---

## 3. Patrones con ciclos manuales (Minirreto 2)

- **`totalVendido(ventas)`**:
  - *Patrón usado (contador, acumulador, filtro, extremo)*: Acumulador
- **`totalUnidades(ventas)`**:
  - *Patrón usado*: Acumulador
- **`ventaMayorValor(ventas)`**:
  - *Patrón usado*: Búsqueda de extremo (máximo)
- **`ventasDeCiudad(ventas, ciudad)`**:
  - *Patrón usado*: Filtro manual con normalización de texto (`.trim().toLowerCase()`) + acumulador
- **`promedioPorVenta(ventas)`**:
  - *Patrón usado*: Acumulador + Contador combinados

### Plan en pseudocódigo (paso 1)

**`totalVendido(ventas)`**

```
FUNCIÓN totalVendido(ventas)
    total ← 0                               // valor inicial
    PARA CADA venta EN ventas               // qué recorro
        SI venta.cantidad > 0: total ← total + valorVenta(venta)   // qué acumulo
    DEVOLVER total
```

**`totalUnidades(ventas)`**

```
FUNCIÓN totalUnidades(ventas)
    total ← 0                            // valor inicial
    PARA CADA venta EN ventas            // qué recorro
        SI venta.cantidad > 0: total ← total + venta.cantidad   // qué acumulo
    DEVOLVER total
```

**`ventaMayorValor(ventas)`**

```
FUNCIÓN ventaMayorValor(ventas)
    mayorVenta ← nulo                                      // valor inicial (la venta más alta)
    mayorValor ← nulo                                      // valor inicial (su valor)
    PARA CADA venta EN ventas                              // qué recorro
        SI venta.cantidad <= 0: CONTINUAR
        valorActual ← valorVenta(venta)
        SI mayorVenta es nulo O valorActual > mayorValor   // condición
            mayorValor ← valorActual                       // qué acumulo: el valor más alto hasta ahora
            mayorVenta ← venta                             // y su registro completo
    DEVOLVER mayorVenta
```

**`ventasDeCiudad(ventas, ciudad)`**

```
FUNCIÓN ventasDeCiudad(ventas, ciudad)
    buscada ← normalizar(ciudad)                // normalizar = .trim().toLowerCase()
    arr ← lista vacía                           // valor inicial
    PARA CADA venta EN ventas                   // qué recorro
        SI normalizar(venta.ciudad) = buscada   // condición
            agregar venta a arr                 // qué acumulo
    DEVOLVER totalVendido(arr)
```

**`promedioPorVenta(ventas)`**

```
FUNCIÓN promedioPorVenta(ventas)
    numeroVentas ← 0                          // valor inicial
    PARA CADA venta EN ventas                 // qué recorro
        SI venta.cantidad > 0                 // condición
            numeroVentas ← numeroVentas + 1   // qué acumulo: cuántas ventas válidas hay
    SI numeroVentas = 0
        DEVOLVER 0
    DEVOLVER totalVendido(ventas) / numeroVentas
```

### Pruebas con tres entradas (paso 6)

Un solo elemento: la venta con `id: 1`. En `ventasDeCiudad` se buscó `"Medellín"`.

| Función | Arreglo completo (`ventas`) | Un solo elemento (`[ventas[0]]`) | Arreglo vacío (`[]`) |
| :--- | :--- | :--- | :--- |
| `totalVendido` | 985000 | 84000 | 0 |
| `totalUnidades` | 21 | 2 | 0 |
| `ventaMayorValor` | registro con `id: 10` | registro con `id: 1` | `null` |
| `ventasDeCiudad` | 356000 | 84000 | 0 |
| `promedioPorVenta` | 89545.45454545454 | 84000 | 0 |

### Tabla de traza (paso 7)

Se verificaron a mano dos resultados con el arreglo completo (`ventas`) y se compararon con los que devuelve el programa.

**Traza 1: `totalVendido(ventas)`**

| `venta.id` | `cantidad` | `precio` | `valorVenta(venta)` | `total` al terminar la vuelta |
| :--- | :--- | :--- | :--- | :--- |
| (inicio) | | | | 0 |
| 1 | 2 | 42000 | 84000 | 84000 |
| 2 | 1 | 26000 | 26000 | 110000 |
| 3 | 1 | 95000 | 95000 | 205000 |
| 4 | 1 | 42000 | 42000 | 247000 |
| 5 | 3 | 45000 | 135000 | 382000 |
| 6 | 2 | 26000 | 52000 | 434000 |
| 7 | 1 | 120000 | 120000 | 554000 |
| 8 | 0 | 42000 | 0 | 554000 |
| 9 | 2 | 45000 | 90000 | 644000 |
| 10 | 4 | 42000 | 168000 | 812000 |
| 11 | 1 | 95000 | 95000 | 907000 |
| 12 | 3 | 26000 | 78000 | 985000 |

- Resultado a mano: **985000**
- Resultado del programa: **985000**
- ¿Coinciden?: Sí

**Traza 2: `ventasDeCiudad(ventas, "Medellín")`**

`buscada` = `"medellín"`

| `venta.id` | `venta.ciudad` | Normalizada (`.trim().toLowerCase()`) | ¿Igual a `buscada`? | `arr` (ids) al terminar la vuelta |
| :--- | :--- | :--- | :--- | :--- |
| (inicio) | | | | [] |
| 1 | Medellín | medellín | Sí | [1] |
| 2 | Bogotá | bogotá | No | [1] |
| 3 | Cali | cali | No | [1] |
| 4 | Medellín | medellín | Sí | [1, 4] |
| 5 | medellín | medellín | Sí | [1, 4, 5] |
| 6 | Bogotá | bogotá | No | [1, 4, 5] |
| 7 | Bogotá | bogotá | No | [1, 4, 5] |
| 8 | Cali | cali | No | [1, 4, 5] |
| 9 | Cali | cali | No | [1, 4, 5] |
| 10 | Pereira | pereira | No | [1, 4, 5] |
| 11 | Medellín | medellín | Sí | [1, 4, 5, 11] |
| 12 | Bogotá | bogotá | No | [1, 4, 5, 11] |

Al terminar el ciclo: `totalVendido(arr)` = 84000 + 42000 + 135000 + 95000 = 356000.

- Resultado a mano: **356000**
- Resultado del programa: **356000**
- ¿Coinciden?: Sí

---

## 4. Del ciclo al método (MiniReto 3)

En esta tabla, una venta válida tiene cantidad mayor que cero. El guion significa que la función no realiza esa operación.

| Función | ¿Qué recorro? | ¿Qué filtro? | ¿Qué transformo? | ¿Qué acumulo? | ¿Cómo agrupo? |
|---|---|---|---|---|---|
| valorVenta | Una venta | — | Cantidad × precio | — | — |
| totalVendido / totalVendidoM | Ventas | Válidas | Valor de cada venta | Pesos desde 0 | — |
| totalUnidades / unidadesVendidasM | Ventas | Válidas | — | Unidades desde 0 | — |
| ventaMayorValor | Ventas | Válidas | Valor para comparar | Registro con el mayor valor | — |
| promedioPorVenta | Ventas | Válidas | Total dividido por el número de válidas | Pesos y número de ventas | — |
| ventasDeCiudad / ventasPorCiudadM | Ventas | Ciudad buscada y cantidad válida | Ciudad normalizada y valor | Pesos de la ciudad | — |
| normalizarCiudad | Un nombre | — | Quito espacios extremos, unifico Unicode y paso a minúsculas | — | — |
| ventasValidas | Ventas | Válidas | — | — | — |
| resumenVentas | Ventas | Válidas | ID, producto, ciudad normalizada y total | — | — |
| totalPorCiudad | Resúmenes válidos | Ya filtrados | Ciudad normalizada | Pesos | Una clave por ciudad |
| unidadesPorProducto | Ventas | Válidas | — | Unidades | Una clave por producto |
| valorPorProducto | Resúmenes válidos | Ya filtrados | — | Pesos | Una clave por producto |
| topProductosPorValor | Pares producto–ingreso | Primeros k tras ordenar | Pares a nombres | Ingresos calculados por valorPorProducto | Por producto antes de ordenar |

El ranking ordena una copia por ingreso descendente y toma los primeros k. Con los datos originales, Huila suma 294.000 pesos (84.000 + 42.000 + 168.000) y ocupa el primer puesto. El verificador toma una instantánea de las ventas y comprueba el contenido y el orden al terminar.

## 5. Reporte y depuración (MiniReto 4)

**ventasDelDia** recorre las ventas, filtra por igualdad de fecha y devuelve los registros coincidentes. Conserva sus campos y orden. La acumulación y agrupación se hacen después, en los indicadores del reporte.

| Paso | Bogotá aparece dos veces | Ticket promedio de un día vacío |
|---|---|---|
| Síntoma | Una agrupación directa crea dos claves para la misma ciudad. | Al calcular el ticket de forma directa se imprime NaN. |
| Entrada de prueba | Venta 2 y una copia con ciudad `" bogotá "`, ambas por 26.000 pesos. | Filtrar por `2026-09-07` devuelve un arreglo vacío. |
| Hipótesis | El espacio y las mayúsculas alteran la clave del diccionario. | El divisor es cero. |
| Prueba | Registrar las claves crudas y ejecutar totalPorCiudad sobre el mismo par. | Registrar el número de ventas, el cociente directo y el resultado de promedioPorVenta. |
| Causa observada | Las claves crudas fueron `"Bogotá"` y `" bogotá "`. | El conteo fue 0 y el cociente 0 / 0 dio NaN. |
| Corrección verificada | Normalizar antes de agrupar dio una sola clave, `bogotá`, con 52.000 pesos. | El promedio comprueba el conteo y devuelve 0. El día con ventas, 2026-09-01, dio 55.000 pesos. |

Estas reproducciones usan entradas de prueba y expresiones aisladas. El conjunto original ya trae la variante en minúsculas de Medellín. El verificador conserva ambos casos de regresión.

Para reproducir las comprobaciones, ejecutar `node src/verificar.js`. Para ver los resultados con formato en pesos, ejecutar `node src/reporte.js`.

---

## 6. Conteo de operaciones (MiniReto 5)

### Predicción antes de ejecutar

Antes de medir, espero que multiplicar n por 10 multiplique por 10 las visitas y comparaciones de `totalVendido` y `totalPorCiudad`. Para `ventaMayorValor` espero un factor cercano a 10 porque la primera venta válida fija el máximo y todavía no se compara con otra. `primeraVenta` hará una sola lectura, aunque el arreglo crezca.

### Prueba con cuatro tamaños

| Ventas (n) | `totalVendido` | `ventaMayorValor` | `totalPorCiudad` | `primeraVenta` |
|---:|---:|---:|---:|---:|
| 100 | 200 | 399 | 500 | 1 |
| 1.000 | 2.000 | 3.999 | 5.000 | 1 |
| 10.000 | 20.000 | 39.999 | 50.000 | 1 |
| 100.000 | 200.000 | 399.999 | 500.000 | 1 |

El generador toma las fechas, ciudades, productos y precios de `datos.js`. Los pedidos son sintéticos. La cantidad va de 1 a 5 y el código del cliente se escoge entre 1 y ⌊n/3⌋, con un mínimo de un código cuando hay menos de tres ventas.

| Función | ¿Qué cuenta el programa? | ¿Coincide con la predicción? | Tiempo |
|---|---|---|---|
| `totalVendido` | Una visita y una comparación de cantidad por venta. Son 2n operaciones. | Sí. El conteo se multiplica por 10. | O(n) |
| `ventaMayorValor` | Una visita, una comparación de cantidad, una comprobación de máximo vacío y, desde la segunda venta válida, una comparación de valores. Con este generador son 4n − 1. | Sí. El factor se acerca a 10. | O(n) |
| `totalPorCiudad` | Filtrar cuenta una visita y una comparación. Resumir cuenta una visita. Agrupar cuenta una visita y la comprobación `??` de cada clave. Como todas las ventas generadas son válidas, son 5n. | Sí. El conteo se multiplica por 10. | O(n) |
| `primeraVenta` | Una lectura de `ventas[0]`. | Sí. El conteo se queda en 1. | O(1) |

Para repetir la prueba, ejecutar `node src/medir.js`. Los conteos registran visitas y comprobaciones del algoritmo. El tiempo de consola se analiza en el siguiente minirreto.

---

## 7. Clientes recurrentes (MiniReto 6)

### Prueba con los datos del Día 1

| Entrada | Resultado esperado | Resultado del programa |
|---|---|---|
| 12 registros de `src/datos.js` | C01, C02, C03 | C01, C02, C03 |

La función reproduce la comparación por código de la rúbrica. La venta con cantidad cero pertenece a C06, que tiene un solo registro, así que ese caso borde no cambia el resultado de la prueba.

### Traza con los primeros cinco registros

| Índice externo i | Cliente | Clientes comparados en j | Comparaciones entre ventas | Recurrentes al terminar |
|---:|---|---|---:|---|
| 0 | C01 | C02, C03, C01, C04 | 4 | [C01] |
| 1 | C02 | C03, C01, C04 | 3 | [C01] |
| 2 | C03 | C01, C04 | 2 | [C01] |
| 3 | C01 | C04 | 1 | [C01] |
| 4 | C04 | — | 0 | [C01] |

Resultado: **10 comparaciones** entre códigos de ventas. En la única coincidencia se llama una vez a `includes`. El arreglo de recurrentes estaba vacío, por lo que esa llamada no compara ningún elemento. Para n ventas, el total entre ventas es (n − 1) + (n − 2) + … + 1 = n(n − 1)/2.

### Tiempos medidos

Se usó Node.js v26.13.0. Para cada tamaño se generó un arreglo y se cronometraron tres ejecuciones sobre ese mismo arreglo. La tabla muestra la mediana. La generación quedó fuera del cronómetro.

| Ventas (n) | Pares comparados | Mediana (ms) | Veces el tiempo anterior |
|---:|---:|---:|---:|
| 1.000 | 499.500 | 13,707 | — |
| 2.000 | 1.999.000 | 30,767 | 2,24 |
| 4.000 | 7.998.000 | 107,167 | 3,48 |
| 8.000 | 31.996.000 | 531,108 | 4,96 |
| 16.000 | 127.992.000 | 1.972,119 | 3,71 |

Al duplicar n, el número de pares llega casi a cuatro veces el anterior. Los factores de tiempo variaron entre 2,24 y 4,96. Las últimas tres duplicaciones dieron 3,48, 4,96 y 3,71. El reparto de clientes y el costo de buscar en `recurrentes` también afectan esos tiempos.

### Estimación con más ventas

Se usó la mediana de 16.000 ventas y el modelo de pares cuadrático: **tiempo estimado = 1.972,119 ms × (n / 16.000)²**.

| Ventas | Estimación | Medición |
|---:|---|---|
| 100.000 | 77,036 s | 128,121 s en una ejecución |
| 1.000.000 | 7.703,591 s (aprox. 2 h 8 min) | — |

Se ejecutó la prueba de 100.000 porque la estimación inicial era menor a dos minutos. El tiempo real superó esa referencia. La diferencia muestra que la extrapolación a un millón depende de cómo se repitan y ordenen los clientes.

### Costo de `includes`

Los ciclos comparan todos los pares, así que esa parte es Θ(n²). Cuando dos códigos coinciden, `includes` recorre hasta r clientes ya marcados como recurrentes. El peor caso alcanza Θ(n³): si la primera mitad del historial incorpora muchos clientes recurrentes distintos y la segunda mitad pertenece a un mismo cliente, hay Θ(n²) pares de ese último cliente y buscarlo puede tomar Θ(n) pasos por par.

### Conclusión para la gerente

El reporte vuelve a comparar las compras cada vez que busca quién ha comprado más de una vez. Con el volumen que espera el marketplace, esa espera puede pasar de segundos a minutos o incluso horas. Conviene contar las compras de cada cliente en una sola revisión del historial.

Para repetir la prueba, ejecutar `node src/verificar.js` y `node src/medir-recurrentes.js`.

---

## 8. Tiempo, memoria y cadenas (MiniReto 7)

### Prueba con 10.000 ventas

| Ciudad buscada | Total con la cadena | Total con una pasada | ¿Coinciden? |
|---|---:|---:|---|
| `" Medellín "` | 490.071.000 pesos | 490.071.000 pesos | Sí |

Se pasó el mismo arreglo a ambas funciones. Al repetir la prueba el importe puede variar porque el generador cambia los registros.

### Recorridos y arreglos

| Versión | Recorridos | Arreglos intermedios | Tiempo | Espacio adicional |
|---|---|---|---|---|
| `totalCiudadCadena` | Dos sobre las n ventas (`map` y `filter`) y dos sobre las m coincidencias válidas (`map` y `reduce`). | 3: ventas normalizadas, ventas de la ciudad y valores. Sus tamaños son n, m y m. | O(n) | O(n) |
| `totalCiudadUnaPasada` | Uno sobre las n ventas con `for...of`. | 0. La suma se actualiza en un acumulador. | O(n) | O(1) |

La cadena visita 2n + 2m elementos, y m puede ser como máximo n. Eso da hasta 4n visitas. En Big O se elimina el factor constante, de modo que O(4n) se escribe O(n). Las dos versiones son lineales en tiempo y conservan cantidades distintas de memoria.

### Espacio de las funciones del motor

Se incluye la memoria del resultado y de los arreglos intermedios, sin contar el historial de entrada. Las longitudes de texto se tratan como acotadas. v es el número de ventas válidas, q las coincidencias por ciudad antes del filtro de cantidad, c las ciudades agrupadas, p los productos agrupados, d las ventas de una fecha y r los clientes recurrentes.

| Función | Espacio | ¿Qué guarda? |
|---|---|---|
| `valorVenta` | O(1) | El importe de una venta. |
| `primeraVenta` | O(1) | Acceso por índice, devuelve una referencia. |
| `totalVendido` | O(1) | Un recorrido y un acumulador. |
| `totalUnidades` | O(1) | Un recorrido y un acumulador. |
| `ventaMayorValor` | O(1) | Un recorrido con una referencia al máximo. |
| `ventasDeCiudad` | O(q), hasta O(n) | Recorre n y luego suma las q ventas guardadas. |
| `promedioPorVenta` | O(1) | Cuenta válidas y, si las hay, hace otra pasada para sumar. |
| `ventasValidas` | O(v), hasta O(n) | El filtro visita n elementos y conserva v referencias. |
| `resumenVentas` | O(v), hasta O(n) | Filtra y crea un objeto por cada venta válida. |
| `totalVendidoM` | O(v), hasta O(n) | Crea un filtro de válidas y lo reduce a una suma. |
| `unidadesVendidasM` | O(v), hasta O(n) | Crea un filtro de válidas y lo reduce a un total de unidades. |
| `ventasPorCiudadM` | O(q), hasta O(n) | Guarda coincidencias y filtra las válidas antes de sumar. |
| `totalPorCiudad` | O(v + c), hasta O(n) | Crea resúmenes y un acumulador con c ciudades. |
| `unidadesPorProducto` | O(v + p), hasta O(n) | Crea un filtro de válidas y un acumulador con p productos. |
| `valorPorProducto` | O(v + p), hasta O(n) | Crea resúmenes y un acumulador con p productos. |
| `topProductosPorValor` | O(v + p), hasta O(n) | Agrupa las ventas, copia y ordena p pares. La salida tiene como máximo p elementos. |
| `ventasDelDia` | O(d), hasta O(n) | El filtro conserva las d coincidencias. |
| `totalCiudadCadena` | O(n) | Crea tres arreglos intermedios, con n, m y m elementos. |
| `totalCiudadUnaPasada` | O(1) | Recorre una vez y conserva un acumulador. |
| `clientesRecurrentes` | O(r), hasta O(n) | El arreglo con los r códigos recurrentes. Los dos índices usan espacio constante. |
| `normalizarCiudad` | O(1) respecto a n | Transforma un solo nombre de ciudad por llamada. |

### Decisión

Para calcular el total de una ciudad usaría `totalCiudadUnaPasada` en el motor. El ciclo deja juntos la condición y el acumulador, y la memoria adicional se mantiene constante al crecer el historial. Conservo `totalCiudadCadena` para reproducir la comparación. El reporte que devuelve el total de todas las ciudades usa `totalPorCiudad`.

Para repetir la comparación, ejecutar `node src/medir-ciudad.js`.

---

## 9. Informe de rendimiento (MiniReto 8)

### Evidencia y prioridad

El informe reúne el conteo de operaciones, el análisis de memoria y los tiempos en milisegundos para 10.000 ventas. En esa prueba, `clientesRecurrentes` tomó 911,496 ms de mediana. Es la primera función que conviene mejorar porque compara todos los pares de registros y vuelve a buscar códigos de clientes ya vistos.

### Observación simulada de revisión

- **Observación**: La proyección para un millón de ventas cambia entre la bitácora y el informe. Sería útil indicar de qué medición sale cada número.
- **Respuesta**: En la bitácora usé la mediana de 16.000 registros y en el informe usé otra corrida con 10.000. Agregué las dos bases y el motivo de la diferencia en la sección de proyección. También anoté que con 100.000 ventas el tiempo real superó el estimado.

Para repetir la medición del informe, ejecutar `node src/medir-informe.js`.

---

## 10. Clientes recurrentes en tiempo lineal (MiniReto 9)

### Método de resolución

| Fase | ¿Qué hice? |
|---|---|
| Entender | Recibo un arreglo de ventas y devuelvo los códigos que aparecen en dos o más registros, una sola vez por código. Mantengo el mismo criterio de registros y el mismo resultado que la versión original. Para la equivalencia comparo los arreglos ordenados. |
| Ejemplos | En el Día 1 deben salir C01, C02 y C03. Con un arreglo vacío o una sola venta no hay recurrentes. En la secuencia de ejemplo C01, C02, C02, C01, el Set encuentra primero C02 y el Map devuelve primero C01. Ambos encuentran los mismos códigos. |
| Fuerza bruta | El doble ciclo compara n(n − 1)/2 pares. Cuando coinciden los códigos, `includes` revisa los recurrentes ya guardados. Eso puede llevar el peor caso a O(n³), como muestra el MiniReto 6. |
| Optimizar | En el primer método guardo los códigos vistos y los recurrentes en dos Sets. En el segundo guardo cuántas compras tiene cada código en un Map y selecciono los conteos mayores que uno. |
| Implementar | `clientesRecurrentesSet` registra cada repetición con `has` y `add`. `comprasPorCliente` actualiza las frecuencias con `has`, `get` y `set`. `clientesRecurrentesMap` recorre las frecuencias. |
| Probar | Las tres versiones coincidieron después de ordenar los resultados con los 12 registros del Día 1 y con 5.000 ventas sintéticas. También se comprobaron el arreglo vacío, un registro y que el Set no entregue duplicados. |

### Medición comparativa

| Ventas | Original (ms) | Set (ms) | Map (ms) |
|---:|---:|---:|---:|
| 1.000 | 9,903 | 0,159 | 0,132 |
| 10.000 | 1.944,687 | 0,846 | 0,908 |
| 100.000 | 128.121 (referencia del Día 2) | 12,883 | 10,112 |

Los tiempos del Día 3 son medianas de tres ejecuciones en Node.js v26.13.0. Dentro de cada fila se usó el mismo arreglo para las funciones medidas ese día. La referencia de 100.000 para la versión original fue una ejecución del Día 2 con otro arreglo generado. Se omitió repetirla por su duración. Las dos versiones optimizadas quedaron por debajo de 1.000 ms.

### Intercambio entre tiempo y memoria

La versión con Set recorre n ventas y la de Map recorre n ventas más u códigos distintos, con u ≤ n. Con accesos promedio constantes a estas estructuras, ambas son O(n) en tiempo. Guardan hasta u claves, por lo que su espacio es O(u), hasta O(n). La versión original guardaba solo la lista de recurrentes. Las nuevas versiones también guardan los clientes que aparecieron una sola vez para evitar comparar cada par.

Para reproducir la prueba, ejecutar `node src/medir-optimizacion.js`.

---

## 11. Combos de regalo y frecuencias (MiniReto 10)

El catálogo de ocho productos y sus precios en pesos vienen de la rúbrica de Moodle. Cada posición corresponde a un producto distinto.

### Comprobación de combos

| Valor de la tarjeta | Resultado de las dos versiones |
|---:|---|
| 87.000 | Origen Huila 500 g + Origen Sierra 500 g |
| 61.000 | Origen Nariño 250 g + Taza de cerámica |
| 40.000 | `null`. Los dos precios más bajos suman 44.000. |

**Traza con 87.000 pesos**

| Producto que entra | Precio | Complemento | Precios ya guardados | Acción |
|---|---:|---:|---|---|
| Origen Nariño 250 g | 26.000 | 61.000 | Vacío | Guardar 26.000. |
| Origen Huila 500 g | 42.000 | 45.000 | 26.000 | Guardar 42.000. |
| Origen Sierra 500 g | 45.000 | 42.000 | 26.000, 42.000 | Devolver Huila y Sierra. |

Buscar el complemento antes de guardar el producto actual impide usar la misma posición dos veces. Si dos pares sirven, la versión optimizada devuelve el primero que completa al recorrer el catálogo.

### Frecuencias en las ventas del Día 1

| Ciudad | Producto estrella | Veces |
|---|---|---:|
| Medellín | Origen Huila 500 g | 2 |
| Bogotá | Origen Nariño 250 g | 3 |
| Cali | Prensa francesa | 1 |
| Pereira | Origen Huila 500 g | 1 |

Se cuentan registros con cantidad positiva. Un registro con tres unidades aporta una aparición. Si hay empate, gana el producto que apareció primero en una venta válida de esa ciudad. En Cali, Prensa francesa y Origen Sierra tienen una aparición cada uno. Prensa francesa apareció primero.

El primer cliente con una sola compra válida fue **C04**. Se contó cuántas veces aparece cada código y el segundo recorrido siguió el orden original del arreglo. Un historial vacío o sin clientes únicos devuelve `null`.

| Función | Tiempo | Espacio | ¿Por qué? |
|---|---|---|---|
| `comboRegaloBruto` | O(p²) | O(1) | Puede tener que probar todos los pares del catálogo. |
| `comboRegalo` | O(p) | O(p) | Recorre p productos una vez y busca el complemento en el Map. |
| `productoEstrellaPorCiudad` | O(n) | O(n) | Cuenta n ventas y revisa como máximo n pares de ciudad y producto. |
| `primerClienteUnico` | O(n) | O(u) | Cuenta clientes y revisa el arreglo en orden hasta la primera aparición única. u es el número de clientes distintos. |

Para comprobar estos resultados y los casos borde, ejecutar `node src/verificar.js`.

---

## 12. La mejor racha y el presupuesto exacto (MiniReto 11)

### Primeras tres ventanas de septiembre

Los datos de septiembre vienen de Moodle y están en miles de pesos. Para una ventana de siete días se suma la primera completa. Luego se resta el día que salió y se suma el que entró.

| Ventana | Días incluidos | Cálculo | Total en miles de pesos |
|---|---|---|---:|
| 1 | 1 a 7 | 320 + 410 + 280 + 390 + 510 + 620 + 700 | 3.230 |
| 2 | 2 a 8 | 3.230 − 320 + 300 | 3.210 |
| 3 | 3 a 9 | 3.210 − 410 + 290 | 3.090 |

La mejor semana empezó el **24 de septiembre** y terminó el día 30. Sumó **3.670.000 pesos**. En un empate se conserva la primera fecha de inicio. Con k fuera de 1 a la cantidad de días, ambas versiones devuelven `null`.

### Prueba de fuerza bruta frente a ventana deslizante

| Datos | Inicio devuelto por ambas | Total en miles de pesos | Bruta (ms) | Ventana (ms) |
|---|---:|---:|---:|---:|
| Septiembre, 30 días | 24 | 3.670 | 0,008157 | 0,003186 |
| 100.000 días generados | 41.956 | 4.741 | 1,021964 | 0,310442 |

Se usó k = 7 y el mismo arreglo para las dos funciones. Cada tiempo es la mediana de cinco muestras con 100 llamadas por muestra, expresada por llamada. La fila sintética corresponde a una ejecución real. El inicio y el total cambian al volver a generar el arreglo.

### Traza del presupuesto de 100.000 pesos

| Precio izquierdo | Precio derecho | Suma | Movimiento |
|---:|---:|---:|---|
| 18.000 | 120.000 | 138.000 | Bajar el derecho: la suma supera el presupuesto. |
| 18.000 | 95.000 | 113.000 | Bajar el derecho: aún supera el presupuesto. |
| 18.000 | 79.000 | 97.000 | Guardar el mejor par y subir el izquierdo para buscar una suma mayor. |
| 26.000 | 79.000 | 105.000 | Bajar el derecho porque supera el presupuesto. |
| 26.000 | 45.000 | 71.000 | Subir el izquierdo. La suma cabe, pero queda por debajo de la mejor. |
| 35.000 | 45.000 | 80.000 | Subir el izquierdo para intentar mejorar. |
| 42.000 | 45.000 | 87.000 | Subir el izquierdo. Los punteros se encuentran y termina la búsqueda. |

Si la suma supera el presupuesto, mantener el precio derecho y aumentar el izquierdo solo haría crecer la suma. Si la suma cabe, mover el derecho a un precio menor con el mismo izquierdo tampoco mejora lo que ya se evaluó.

| Presupuesto | Mejor par | Suma |
|---:|---|---:|
| 100.000 | Filtros de papel x100 + Origen Huila 1 kg | 97.000 |
| 140.000 | Origen Sierra 500 g + Prensa francesa | 140.000 |
| 40.000 | `null` | — |

| Función | Tiempo | Espacio | Justificación |
|---|---|---|---|
| `mejorSemanaBruta` | O((n − k + 1) × k) | O(1) | Recalcula k sumas por ventana. Con k fijo en 7 también crece linealmente en n, con más trabajo por ventana. |
| `mejorSemana` | O(n) | O(1) | Suma los primeros k días y hace una resta y una suma por desplazamiento. |
| `parMasCercano` | O(p log p) | O(p) | Copia y ordena p productos. Cada paso acerca los dos punteros y el recorrido posterior es O(p). |

Para reproducir la comparación, ejecutar `node src/medir-semana.js` y `node src/verificar.js`.