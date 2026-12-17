const ventas = require("./datos");
const a = require("./analitica");

function pesos(valor) {
    return valor.toLocaleString("es-CO", {
        style: "currency", currency: "COP", maximumFractionDigits: 0, minimumFractionDigits: 0
    });
}

function resumen(registros) {
    const mayor = a.ventaMayorValor(registros);
    return {
        "Ventas válidas": a.ventasValidas(registros).length,
        Unidades: a.unidadesVendidasM(registros),
        Ingresos: pesos(a.totalVendidoM(registros)),
        "Ticket promedio": pesos(a.promedioPorVenta(registros)),
        "Mayor venta": pesos(mayor ? a.valorVenta(mayor) : 0)
    };
}

console.log("Café Origen v0.2\n\n1. Resumen general");
console.table({
    "Todo el período": resumen(ventas),
    "2026-09-01": resumen(a.ventasDelDia(ventas, "2026-09-01")),
    "2026-09-07": resumen(a.ventasDelDia(ventas, "2026-09-07"))
});

console.log("\n2. Ventas por ciudad");
console.table(Object.entries(a.totalPorCiudad(ventas)).map(([ciudad, total]) => ({
    Ciudad: ciudad[0].toUpperCase() + ciudad.slice(1), Ingresos: pesos(total)
})));

console.log("\n3. Unidades por producto");
console.table(Object.entries(a.unidadesPorProducto(ventas))
    .sort((a, b) => b[1] - a[1])
    .map(([Producto, Unidades]) => ({ Producto, Unidades })));

console.log("\n4. Top 3 de productos por valor");
const ingresos = a.valorPorProducto(ventas);
console.table(a.topProductosPorValor(ventas, 3).map((Producto, indice) => ({
    Puesto: indice + 1, Producto, Ingresos: pesos(ingresos[Producto])
})));
