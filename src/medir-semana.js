const assert = require("node:assert/strict");
const { performance } = require("node:perf_hooks");
const { mejorSemanaBruta, mejorSemana } = require("./analitica");
const septiembre = require("./ventas-diarias");

function medir(calcular, dias, k) {
    calcular(dias, k);
    const muestras = [];
    const repeticiones = 100;
    let racha;
    for (let muestra = 0; muestra < 5; muestra++) {
        const inicio = performance.now();
        for (let i = 0; i < repeticiones; i++) racha = calcular(dias, k);
        muestras.push((performance.now() - inicio) / repeticiones);
    }
    muestras.sort((a, b) => a - b);
    return { racha, ms: Number(muestras[2].toFixed(6)) };
}

const minimo = Math.min(...septiembre);
const maximo = Math.max(...septiembre);
const diasGenerados = Array.from({ length: 100000 },
    () => minimo + Math.floor(Math.random() * (maximo - minimo + 1)));

const resultados = [];
for (const [origen, dias] of [["Septiembre", septiembre], ["Generados", diasGenerados]]) {
    const bruta = medir(mejorSemanaBruta, dias, 7);
    const ventana = medir(mejorSemana, dias, 7);
    assert.deepEqual(ventana.racha, bruta.racha);
    resultados.push({
        origen, n: dias.length, inicio: ventana.racha.diaInicio, total: ventana.racha.total,
        "Bruta (ms)": bruta.ms, "Ventana (ms)": ventana.ms
    });
}
console.table(resultados);