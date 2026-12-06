"use strict";

function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

function normalizarCiudad(ciudad) {
    return ciudad.trim().normalize("NFC").toLowerCase();
}

function totalVendido(ventas) {
    let total = 0;
    for (const venta of ventas) {
        if (venta.cantidad > 0) total += valorVenta(venta);
    }
    return total;
}

function totalUnidades(ventas) {
    let unidades = 0;
    for (const venta of ventas) {
        if (venta.cantidad > 0) unidades += venta.cantidad;
    }
    return unidades;
}

function ventaMayorValor(ventas) {
    let mayor = null;
    for (const venta of ventas) {
        if (venta.cantidad <= 0) continue;
        if (mayor === null || valorVenta(venta) > valorVenta(mayor)) mayor = venta;
    }
    return mayor;
}

function ventasDeCiudad(ventas, ciudad) {
    const buscada = normalizarCiudad(ciudad);
    const encontradas = [];
    for (const venta of ventas) {
        if (normalizarCiudad(venta.ciudad) === buscada) encontradas.push(venta);
    }
    return totalVendido(encontradas);
}

function promedioPorVenta(ventas) {
    let numeroVentas = 0;
    for (const venta of ventas) {
        if (venta.cantidad > 0) numeroVentas++;
    }
    return numeroVentas === 0 ? 0 : totalVendido(ventas) / numeroVentas;
}

function ventasValidas(ventas) {
    return ventas.filter(venta => venta.cantidad > 0);
}

function resumenVentas(ventas) {
    return ventasValidas(ventas).map(venta => ({
        id: venta.id,
        producto: venta.producto,
        ciudad: normalizarCiudad(venta.ciudad),
        total: valorVenta(venta)
    }));
}

function totalVendidoM(ventas) {
    return ventasValidas(ventas).reduce((total, venta) => total + valorVenta(venta), 0);
}

function unidadesVendidasM(ventas) {
    return ventasValidas(ventas).reduce((total, venta) => total + venta.cantidad, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
    const buscada = normalizarCiudad(ciudad);
    return totalVendidoM(ventas.filter(venta => normalizarCiudad(venta.ciudad) === buscada));
}

function totalPorCiudad(ventas) {
    return resumenVentas(ventas).reduce((totales, venta) => {
        totales[venta.ciudad] = (totales[venta.ciudad] ?? 0) + venta.total;
        return totales;
    }, Object.create(null));
}

function unidadesPorProducto(ventas) {
    return ventasValidas(ventas).reduce((unidades, venta) => {
        unidades[venta.producto] = (unidades[venta.producto] ?? 0) + venta.cantidad;
        return unidades;
    }, Object.create(null));
}

function valorPorProducto(ventas) {
    return resumenVentas(ventas).reduce((totales, venta) => {
        totales[venta.producto] = (totales[venta.producto] ?? 0) + venta.total;
        return totales;
    }, Object.create(null));
}

function topProductosPorValor(ventas, k) {
    const productos = Object.entries(valorPorProducto(ventas));
    return [...productos]
        .sort((a, b) => b[1] - a[1])
        .slice(0, Math.max(0, k))
        .map(([producto]) => producto);
}

function ventasDelDia(ventas, fecha) {
    return ventas.filter(venta => venta.fecha === fecha);
}

module.exports = {
    ventasDelDia,
    valorVenta, totalVendido, totalUnidades, ventaMayorValor, ventasDeCiudad,
    promedioPorVenta, ventasValidas, resumenVentas, totalVendidoM, unidadesVendidasM,
    ventasPorCiudadM, totalPorCiudad, unidadesPorProducto, valorPorProducto, topProductosPorValor
};
