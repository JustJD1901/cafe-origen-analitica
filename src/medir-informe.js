const { performance } = require("node:perf_hooks");
const { generarVentas } = require("./generador");
const a = require("./analitica");

function calcularResumen(ventas) {
    return {
        validas: a.ventasValidas(ventas).length,
        unidades: a.unidadesVendidasM(ventas),
        ingresos: a.totalVendidoM(ventas),
        ticket: a.promedioPorVenta(ventas),
        mayor: a.ventaMayorValor(ventas)
    };
}

function medirPorLlamada(calcular, repeticiones) {
    calcular(); // Calentar esta función antes de registrar tiempos.
    const muestras = [];
    for (let muestra = 0; muestra < 3; muestra++) {
        let resultado;
        const inicio = performance.now();
        for (let i = 0; i < repeticiones; i++) resultado = calcular();
        const duracion = performance.now() - inicio;
        if (resultado === undefined) throw new Error("Medición sin resultado");
        muestras.push(duracion / repeticiones);
    }
    muestras.sort((a, b) => a - b);
    return muestras[1];
}

const ventas = generarVentas(10000);
const ciudad = "Medellín";
const fecha = "2026-09-01";
const factorLineal = 1000000 / ventas.length;

const mediciones = [
    ["valorVenta", () => a.valorVenta(ventas[0]), 100000, 1],
    ["primeraVenta", () => a.primeraVenta(ventas), 100000, 1],
    ["totalVendido", () => a.totalVendido(ventas)],
    ["totalUnidades", () => a.totalUnidades(ventas)],
    ["ventaMayorValor", () => a.ventaMayorValor(ventas)],
    ["ventasDeCiudad", () => a.ventasDeCiudad(ventas, ciudad)],
    ["promedioPorVenta", () => a.promedioPorVenta(ventas)],
    ["ventasValidas", () => a.ventasValidas(ventas)],
    ["resumenVentas", () => a.resumenVentas(ventas)],
    ["totalVendidoM", () => a.totalVendidoM(ventas)],
    ["unidadesVendidasM", () => a.unidadesVendidasM(ventas)],
    ["ventasPorCiudadM", () => a.ventasPorCiudadM(ventas, ciudad)],
    ["totalPorCiudad", () => a.totalPorCiudad(ventas)],
    ["unidadesPorProducto", () => a.unidadesPorProducto(ventas)],
    ["valorPorProducto", () => a.valorPorProducto(ventas)],
    ["topProductosPorValor", () => a.topProductosPorValor(ventas, 3)],
    ["ventasDelDia", () => a.ventasDelDia(ventas, fecha)],
    ["totalCiudadCadena", () => a.totalCiudadCadena(ventas, ciudad)],
    ["totalCiudadUnaPasada", () => a.totalCiudadUnaPasada(ventas, ciudad)],
    ["clientesRecurrentes", () => a.clientesRecurrentes(ventas), 1, factorLineal ** 2],
    ["Reporte · resumen general", () => [
        calcularResumen(ventas),
        calcularResumen(a.ventasDelDia(ventas, fecha)),
        calcularResumen(a.ventasDelDia(ventas, "2026-09-07"))
    ]],
    ["Reporte · ventas por ciudad", () => Object.entries(a.totalPorCiudad(ventas))],
    ["Reporte · unidades por producto", () => Object.entries(a.unidadesPorProducto(ventas))
        .sort((primero, segundo) => segundo[1] - primero[1])],
    ["Reporte · top 3 por ingresos", () => {
        const ingresos = a.valorPorProducto(ventas);
        return a.topProductosPorValor(ventas, 3).map(producto => [producto, ingresos[producto]]);
    }]
];

const resultados = mediciones.map(([nombre, calcular, repeticiones = 20, factor = factorLineal]) => {
    const tiempo = medirPorLlamada(calcular, repeticiones);
    return {
        función: nombre,
        "10.000 ventas (ms)": tiempo.toFixed(6),
        "1.000.000 ventas (ms, estimación)": (tiempo * factor).toFixed(6)
    };
});
console.table(resultados);