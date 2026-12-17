const ventasOriginales = require("./datos");

const productos = [...new Map(ventasOriginales.map(venta => [venta.producto, venta.precio]))];
const ciudades = [...new Set(ventasOriginales.map(venta => venta.ciudad.trim().toLowerCase()))];
const fechas = [...new Set(ventasOriginales.map(venta => venta.fecha))];

function enteroAlAzar(minimo, maximo) {
    return Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
}

function generarVentas(n) {
    if (!Number.isSafeInteger(n) || n < 0) {
        throw new RangeError("n debe ser un entero no negativo");
    }

    const ventas = [];
    const maximoClientes = Math.max(1, Math.floor(n / 3));

    for (let i = 0; i < n; i++) {
        const [producto, precio] = productos[enteroAlAzar(0, productos.length - 1)];
        const numeroCliente = enteroAlAzar(1, maximoClientes);
        ventas.push({
            id: i + 1,
            fecha: fechas[enteroAlAzar(0, fechas.length - 1)],
            cliente: "C" + String(numeroCliente).padStart(2, "0"),
            producto,
            ciudad: ciudades[enteroAlAzar(0, ciudades.length - 1)],
            cantidad: enteroAlAzar(1, 5),
            precio
        });
    }

    return ventas;
}

module.exports = { generarVentas };