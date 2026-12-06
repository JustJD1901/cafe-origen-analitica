const { isDeepStrictEqual } = require("node:util");
const ventas = require("./datos");
const a = require("./analitica");

function comparar(nombre, obtenido, esperado) {
    if (isDeepStrictEqual(obtenido, esperado)) {
        console.log("OK", nombre);
    } else {
        console.error("DIFERENTE", nombre, { obtenido, esperado });
        process.exitCode = 1;
    }
}

const copia = JSON.stringify(ventas);
for (const [caso, entrada] of Object.entries({
    completo: ventas, individual: [ventas[0]], vacío: [],
    inválidas: [ventas[7], { ...ventas[0], cantidad: -2 }]
})) {
    comparar(caso + " · total vendido", a.totalVendidoM(entrada), a.totalVendido(entrada));
    comparar(caso + " · unidades", a.unidadesVendidasM(entrada), a.totalUnidades(entrada));
    for (const ciudad of ["Medellín", " Bogotá ", "Cali", "Pereira", "Barranquilla"]) {
        comparar(caso + " · " + ciudad.trim(), a.ventasPorCiudadM(entrada, ciudad), a.ventasDeCiudad(entrada, ciudad));
    }
}

comparar("totales de las cuatro ciudades", { ...a.totalPorCiudad(ventas) },
    { "medellín": 356000, "bogotá": 276000, cali: 185000, pereira: 168000 });
comparar("variantes de Bogotá", { ...a.totalPorCiudad([ventas[1], { ...ventas[1], ciudad: " bogotá " }]) },
    { "bogotá": 52000 });
comparar("unidades por producto", { ...a.unidadesPorProducto(ventas) }, {
    "Origen Huila 500 g": 7, "Origen Nariño 250 g": 6, "Prensa francesa": 2,
    "Origen Sierra 500 g": 5, "Molino manual": 1
});
comparar("top 3 por ingresos", a.topProductosPorValor(ventas, 3),
    ["Origen Huila 500 g", "Origen Sierra 500 g", "Prensa francesa"]);
comparar("venta de mayor valor", a.ventaMayorValor(ventas), ventas[9]);
comparar("orden y contenido originales", JSON.stringify(ventas), copia);
