const { generarVentas } = require("./generador");
const { totalVendido, ventaMayorValor, totalPorCiudad, primeraVenta } = require("./analitica");

const funciones = { totalVendido, ventaMayorValor, totalPorCiudad, primeraVenta };
const tabla = [];

for (const n of [100, 1000, 10000, 100000]) {
    const ventas = generarVentas(n);
    const fila = { n };

    for (const [nombre, calcular] of Object.entries(funciones)) {
        const contador = { operaciones: 0 };
        calcular(ventas, contador);
        fila[nombre] = contador.operaciones;
    }

    tabla.push(fila);
}

console.table(tabla);