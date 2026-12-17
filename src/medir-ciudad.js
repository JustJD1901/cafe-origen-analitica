const { generarVentas } = require("./generador");
const { totalCiudadCadena, totalCiudadUnaPasada } = require("./analitica");

const ventas = generarVentas(10000);
const ciudad = " Medellín ";
const cadena = totalCiudadCadena(ventas, ciudad);
const unaPasada = totalCiudadUnaPasada(ventas, ciudad);

console.table([{ n: ventas.length, ciudad: ciudad.trim(), cadena, unaPasada, iguales: cadena === unaPasada }]);

if (cadena !== unaPasada) {
    console.error("Las versiones deben devolver el mismo total.");
    process.exitCode = 1;
}   