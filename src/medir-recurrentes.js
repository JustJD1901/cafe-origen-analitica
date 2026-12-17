const { performance } = require("node:perf_hooks");
const { generarVentas } = require("./generador");
const { clientesRecurrentes } = require("./analitica");

function medir(ventas, repeticion) {
    const etiqueta = `${ventas.length} ventas · ejecución ${repeticion}`;
    console.time(etiqueta);
    const inicio = performance.now();
    clientesRecurrentes(ventas);
    const duracion = performance.now() - inicio;
    console.timeEnd(etiqueta);
    return duracion;
}

const ventasDeCalentamiento = generarVentas(1000);
for (let i = 0; i < 3; i++) clientesRecurrentes(ventasDeCalentamiento);

const tabla = [];
let tiempoAnterior = null;

for (const n of [1000, 2000, 4000, 8000, 16000]) {
    const ventas = generarVentas(n);
    const tiempos = [medir(ventas, 1), medir(ventas, 2), medir(ventas, 3)];
    tiempos.sort((a, b) => a - b);
    const mediana = tiempos[1];

    tabla.push({
        n,
        "Pares de ventas": n * (n - 1) / 2,
        "Mediana (ms)": Number(mediana.toFixed(3)),
        "Factor al duplicar": tiempoAnterior === null ? "—" : Number((mediana / tiempoAnterior).toFixed(2))
    });
    tiempoAnterior = mediana;
}

console.table(tabla);

const referencia = tabla[tabla.length - 1].n;
const estimar = n => tiempoAnterior * (n / referencia) ** 2;
const estimacion100000 = estimar(100000);

console.table([100000, 1000000].map(n => ({
    n,
    "Estimación (s)": Number((estimar(n) / 1000).toFixed(3))
})));

if (estimacion100000 < 120000) {
    medir(generarVentas(100000), 1);
} else {
    console.log("Se omite la medición con 100.000 ventas porque la estimación alcanza los dos minutos.");
}