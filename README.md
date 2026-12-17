# Café Origen · Motor de analítica v0.2

Proyecto de consola en JavaScript para analizar las ventas de Café Origen. Usa Node.js y los datos de `src/datos.js`. Cada registro contiene cantidad y precio unitario en pesos colombianos. Solo las cantidades mayores que cero cuentan para los indicadores.

## Ejecutar

Desde la carpeta que contiene este README, ejecuta:

```sh
node src/reporte.js
```

El reporte responde cuatro preguntas:

1. ¿Cuánto ingresó, cuántas unidades se vendieron y cuál fue el ticket promedio? El resumen también muestra la mayor venta y compara un día con ventas con un día vacío.
2. ¿Cuánto dinero generó cada ciudad?
3. ¿Qué productos vendieron más unidades?
4. ¿Cuáles fueron los tres productos con mayores ingresos acumulados?

Para comparar los resultados de los ciclos con los métodos de arreglo, ejecuta `node src/verificar.js`. Cada prueba imprime OK o DIFERENTE. Un fallo devuelve un código de salida distinto de cero. Para inspeccionar los registros originales, usa `node src/explorar.js`.

El proyecto usa módulos incluidos en Node.js. Los cálculos están en `src/analitica.js` y la bitácora recoge las trazas y pruebas de depuración.

## Medir el rendimiento

- `node src/medir.js` cuenta visitas y comparaciones con cuatro tamaños de entrada.
- `node src/medir-recurrentes.js` mide el reporte de clientes recurrentes con tamaños que se duplican.
- `node src/medir-ciudad.js` compara las dos formas de calcular el total de una ciudad.
- `node src/medir-informe.js` mide las funciones con 10.000 ventas y proyecta sus tiempos para 1.000.000.

El [informe de rendimiento](RENDIMIENTO.md) explica las mediciones, las complejidades y la mejora propuesta. Los datos del generador son de prueba y los tiempos varían entre ejecuciones.