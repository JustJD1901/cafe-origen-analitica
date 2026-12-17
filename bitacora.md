# Bitácora de Análisis - Café Origen v0.1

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