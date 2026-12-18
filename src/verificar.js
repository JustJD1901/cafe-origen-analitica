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

const diaConVentas = a.ventasDelDia(ventas, "2026-09-01");
const diaVacio = a.ventasDelDia(ventas, "2026-09-07");
comparar("IDs del día con ventas", diaConVentas.map(venta => venta.id), [1, 2]);
comparar("ticket del día con ventas", a.promedioPorVenta(diaConVentas), 55000);
comparar("día vacío", diaVacio, []);
comparar("ticket del día vacío", a.promedioPorVenta(diaVacio), 0);
comparar("datos intactos después del filtro diario", JSON.stringify(ventas), copia);
comparar("clientes recurrentes del Día 1", a.clientesRecurrentes(ventas), ["C01", "C02", "C03"]);

const catalogo = require("./catalogo");
for (const [valor, esperado] of [
    [87000, ["Origen Huila 500 g", "Origen Sierra 500 g"]],
    [61000, ["Origen Nariño 250 g", "Taza de cerámica"]],
    [40000, null]
]) {
    comparar("combo bruto · " + valor, a.comboRegaloBruto(catalogo, valor), esperado);
    comparar("combo optimizado · " + valor, a.comboRegalo(catalogo, valor), esperado);
}
comparar("combo vacío", a.comboRegalo([], 87000), null);
comparar("el combo requiere dos productos", a.comboRegalo([catalogo[0]], 52000), null);
comparar("producto estrella por ciudad", Object.fromEntries(a.productoEstrellaPorCiudad(ventas)), {
    "medellín": "Origen Huila 500 g",
    "bogotá": "Origen Nariño 250 g",
    "cali": "Prensa francesa",
    "pereira": "Origen Huila 500 g"
});
comparar("producto estrella sin ventas válidas", a.productoEstrellaPorCiudad([ventas[7]]).size, 0);
comparar("primer cliente único", a.primerClienteUnico(ventas), "C04");
comparar("primer cliente único con arreglo vacío", a.primerClienteUnico([]), null);
comparar("primer cliente único con todos repetidos", a.primerClienteUnico([ventas[0], ventas[3]]), null);

const septiembre = require("./ventas-diarias");
comparar("racha de septiembre", a.mejorSemana(septiembre, 7), a.mejorSemanaBruta(septiembre, 7));
comparar("primer inicio si hay empate", a.mejorSemana([2, 1, 2], 2), { total: 3, diaInicio: 1 });
comparar("k superior al historial", a.mejorSemana([1, 2], 7), null);
comparar("k igual a cero", a.mejorSemanaBruta([1, 2], 0), null);
const catalogoOriginal = JSON.stringify(catalogo);
comparar("presupuesto 100.000", a.parMasCercano(catalogo, 100000), {
    productos: ["Filtros de papel x100", "Origen Huila 1 kg"], total: 97000
});
comparar("presupuesto 140.000", a.parMasCercano(catalogo, 140000), {
    productos: ["Origen Sierra 500 g", "Prensa francesa"], total: 140000
});
comparar("presupuesto insuficiente", a.parMasCercano(catalogo, 40000), null);
comparar("catálogo vacío para presupuesto", a.parMasCercano([], 100000), null);
comparar("orden y contenido del catálogo", JSON.stringify(catalogo), catalogoOriginal);