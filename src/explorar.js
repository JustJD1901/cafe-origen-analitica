const ventas = require("./datos")
console.log("Registros: ", ventas.length);
console.log("Primer registro: ", ventas[0]);
console.log("Último registro: ", ventas[ventas.length - 1]);
console.log("Producto registro 4: ", ventas[3].producto);
console.table(ventas);