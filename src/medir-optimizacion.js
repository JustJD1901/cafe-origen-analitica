const assert = require("node:assert/strict");
const { performance } = require("node:perf_hooks");
const ventasOriginales = require("./datos");
const { generarVentas } = require("./generador");
const { clientesRecurrentes, clientesRecurrentesSet, clientesRecurrentesMap } = require("./analitica");

function comprobar(ventas) {
    const esperado = clientesRecurrentes(ventas).sort();
    const conSet = clientesRecurrentesSet(ventas);
    assert.equal(new Set(conSet).size, conSet.length);
    assert.deepEqual(conSet.sort(), esperado);
    assert.deepEqual(clientesRecurrentesMap(ventas).sort(), esperado);
}

function medir(nombre, calcular, ventas) {
    const etiqueta = `${nombre} con ${ventas.length} ventas`;
    calcular(ventas);
    const muestras = [];
    console.time(etiqueta);
    for (let i = 0; i < 3; i++) {
        const inicio = performance.now();
        calcular(ventas);
        muestras.push(performance.now() - inicio);
    }
    console.timeEnd(etiqueta);
    muestras.sort((a, b) => a - b);
    return Number(muestras[1].toFixed(3));
}

assert.deepEqual(clientesRecurrentes(ventasOriginales), ["C01", "C02", "C03"]);
comprobar(ventasOriginales);
comprobar(generarVentas(5000));
comprobar([]);
comprobar([ventasOriginales[0]]);
console.log("OK: Día 1, 5.000 ventas, arreglo vacío y un único registro.");

const resultados = [];
for (const n of [1000, 10000, 100000]) {
    const ventas = generarVentas(n);
    resultados.push({
        n,
        "Original (ms)": n <= 10000 ? medir("Original", clientesRecurrentes, ventas) : "ver Día 2",
        "Set (ms)": medir("Set", clientesRecurrentesSet, ventas),
        "Map (ms)": medir("Map", clientesRecurrentesMap, ventas)
    });
}
console.table(resultados);