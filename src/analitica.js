"use strict";

function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

function normalizarCiudad(ciudad) {
    return ciudad.trim().normalize("NFC").toLowerCase();
}

function totalVendido(ventas, contador) {
    let total = 0;
    for (const venta of ventas) {
        if (contador) contador.operaciones += 2; // Visita y comparación de cantidad.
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

function ventaMayorValor(ventas, contador) {
    let mayor = null;
    for (const venta of ventas) {
        if (contador) contador.operaciones += 2; // Visita y comparación de cantidad.
        if (venta.cantidad <= 0) continue;

        if (contador) {
            contador.operaciones++; // Comparación con null.
            if (mayor !== null) contador.operaciones++; // Comparación de valores.
        }
        if (mayor === null || valorVenta(venta) > valorVenta(mayor)) mayor = venta;
    }
    return mayor;
}

function primeraVenta(ventas, contador) {
    if (contador) contador.operaciones++; // Una lectura por índice.
    return ventas[0];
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

function ventasValidas(ventas, contador) {
    return ventas.filter(venta => {
        if (contador) contador.operaciones += 2; // Visita y comparación de cantidad.
        return venta.cantidad > 0;
    });
}

function resumenVentas(ventas, contador) {
    return ventasValidas(ventas, contador).map(venta => {
        if (contador) contador.operaciones++; // Visita al registro válido.
        return {
            id: venta.id,
            producto: venta.producto,
            ciudad: normalizarCiudad(venta.ciudad),
            total: valorVenta(venta)
        };
    });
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

function totalPorCiudad(ventas, contador) {
    return resumenVentas(ventas, contador).reduce((totales, venta) => {
        if (contador) contador.operaciones += 2; // Visita y comprobación de clave (??).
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

function totalCiudadCadena(ventas, ciudad) {
    const buscada = normalizarCiudad(ciudad);
    return ventas
        .map(venta => ({ ...venta, ciudad: normalizarCiudad(venta.ciudad) }))
        .filter(venta => venta.ciudad === buscada && venta.cantidad > 0)
        .map(venta => valorVenta(venta))
        .reduce((total, valor) => total + valor, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
    const buscada = normalizarCiudad(ciudad);
    let total = 0;
    for (const venta of ventas) {
        if (venta.cantidad > 0 && normalizarCiudad(venta.ciudad) === buscada) {
            total += valorVenta(venta);
        }
    }
    return total;
}

function clientesRecurrentes(ventas) {
    const recurrentes = [];
    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (ventas[i].cliente === ventas[j].cliente &&
                !recurrentes.includes(ventas[i].cliente)) {
                recurrentes.push(ventas[i].cliente);
            }
        }
    }
    return recurrentes;
}

function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();
    for (const { cliente } of ventas) {
        if (vistos.has(cliente)) recurrentes.add(cliente);
        vistos.add(cliente);
    }
    return [...recurrentes];
}

function comprasPorCliente(ventas) {
    const compras = new Map();
    for (const { cliente } of ventas) {
        const anteriores = compras.has(cliente) ? compras.get(cliente) : 0;
        compras.set(cliente, anteriores + 1);
    }
    return compras;
}

function clientesRecurrentesMap(ventas) {
    const recurrentes = [];
    for (const [cliente, compras] of comprasPorCliente(ventas)) {
        if (compras > 1) recurrentes.push(cliente);
    }
    return recurrentes;
}

function comboRegaloBruto(catalogo, valor) {
    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {
            const primero = catalogo[i];
            const segundo = catalogo[j];
            if (primero.precio + segundo.precio === valor) {
                return [primero.producto, segundo.producto];
            }
        }
    }
    return null;
}

function comboRegalo(catalogo, valor) {
    const vistosPorPrecio = new Map();
    for (const { producto, precio } of catalogo) {
        const complemento = valor - precio;
        if (vistosPorPrecio.has(complemento)) {
            return [vistosPorPrecio.get(complemento), producto];
        }
        if (!vistosPorPrecio.has(precio)) vistosPorPrecio.set(precio, producto);
    }
    return null;
}

function productoEstrellaPorCiudad(ventas) {
    const productosPorCiudad = new Map();
    for (const venta of ventas) {
        if (venta.cantidad <= 0) continue;
        const ciudad = normalizarCiudad(venta.ciudad);
        if (!productosPorCiudad.has(ciudad)) productosPorCiudad.set(ciudad, new Map());

        const frecuencias = productosPorCiudad.get(ciudad);
        frecuencias.set(venta.producto, (frecuencias.get(venta.producto) ?? 0) + 1);
    }

    const estrellas = new Map();
    for (const [ciudad, frecuencias] of productosPorCiudad) {
        let mayor = 0;
        let estrella;
        for (const [producto, veces] of frecuencias) {
            if (veces > mayor) {
                mayor = veces;
                estrella = producto;
            }
        }
        estrellas.set(ciudad, estrella);
    }
    return estrellas;
}

function primerClienteUnico(ventas) {
    const frecuencias = new Map();
    for (const { cliente, cantidad } of ventas) {
        if (cantidad > 0) frecuencias.set(cliente, (frecuencias.get(cliente) ?? 0) + 1);
    }

    for (const { cliente, cantidad } of ventas) {
        if (cantidad > 0 && frecuencias.get(cliente) === 1) return cliente;
    }
    return null;
}

function mejorSemanaBruta(dias, k) {
    if (!Number.isInteger(k) || k < 1 || k > dias.length) return null;

    let mejor = { total: -Infinity, diaInicio: 1 };
    for (let inicio = 0; inicio + k <= dias.length; inicio++) {
        let total = 0;
        for (let i = inicio; i < inicio + k; i++) total += dias[i];
        if (total > mejor.total) mejor = { total, diaInicio: inicio + 1 };
    }
    return mejor;
}

function mejorSemana(dias, k) {
    if (!Number.isInteger(k) || k < 1 || k > dias.length) return null;

    let total = 0;
    for (let i = 0; i < k; i++) total += dias[i];

    let mejor = { total, diaInicio: 1 };
    for (let i = k; i < dias.length; i++) {
        total += dias[i] - dias[i - k];
        if (total > mejor.total) mejor = { total, diaInicio: i - k + 2 };
    }
    return mejor;
}

function parMasCercano(precios, presupuesto) {
    const ordenados = [...precios].sort((a, b) => a.precio - b.precio);
    let izquierda = 0;
    let derecha = ordenados.length - 1;
    let mejor = null;

    while (izquierda < derecha) {
        const primero = ordenados[izquierda];
        const segundo = ordenados[derecha];
        const total = primero.precio + segundo.precio;

        if (total > presupuesto) {
            derecha--;
        } else {
            if (mejor === null || total > mejor.total) {
                mejor = { productos: [primero.producto, segundo.producto], total };
            }
            if (total === presupuesto) return mejor;
            izquierda++;
        }
    }
    return mejor;
}

module.exports = {
    mejorSemanaBruta, mejorSemana, parMasCercano,
    comboRegaloBruto, comboRegalo, productoEstrellaPorCiudad, primerClienteUnico,
    clientesRecurrentesSet, comprasPorCliente, clientesRecurrentesMap,
    clientesRecurrentes, totalCiudadCadena, totalCiudadUnaPasada,
    ventasDelDia, primeraVenta,
    valorVenta, totalVendido, totalUnidades, ventaMayorValor, ventasDeCiudad,
    promedioPorVenta, ventasValidas, resumenVentas, totalVendidoM, unidadesVendidasM,
    ventasPorCiudadM, totalPorCiudad, unidadesPorProducto, valorPorProducto, topProductosPorValor
};