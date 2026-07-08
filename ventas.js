const VENTAS_BASE = 5;

function calcularComision(numeroVentas, precioProducto) {
    let comision = 0;

    if (numeroVentas > VENTAS_BASE) {
        let ventasExtras = numeroVentas - VENTAS_BASE;
        comision = ventasExtras * (precioProducto * 0.10);

    }

    return comision;

}

function validarVentas() {
    let valor = recuperarTexto("txtVentas");
    let span = document.getElementById("errVentas");

    if (valor.length === 0) {
        span.textContent = "Este campo no puede estar vacío";
        return false;
    }

    if (isNaN(valor)) {
        span.textContent = "Solo se permiten números";
        return false;
    }

    if (valor.length > 5) {
        span.textContent = "Máximo 5 dígitos";
        return false;
    }

    span.textContent = "";
    return true;
}

function validarSueldoBase() {
    let valor = recuperarTexto("txtSueldoBase");
    let span = document.getElementById("errSueldoBase");

    if (valor.length === 0) {
        span.textContent = "Este campo no puede estar vacío";
        return false;
    }

    if (isNaN(valor)) {
        span.textContent = "Solo se permiten números";
        return false;
    }

    if (valor.length > 5) {
        span.textContent = "Máximo 5 dígitos";
        return false;
    }

    span.textContent = "";
    return true;
}

function validarPrecio() {
    let valor = recuperarTexto("txtPrecio");
    let span = document.getElementById("errPrecio");

    if (valor.length === 0) {
        span.textContent = "Este campo no puede estar vacío";
        return false;
    }

    if (isNaN(valor)) {
        span.textContent = "Solo se permiten números";
        return false;
    }

    if (valor.length > 5) {
        span.textContent = "Máximo 5 dígitos";
        return false;
    }

    span.textContent = "";
    return true;
}

function calcular() {

    let sueldoOk = validarSueldoBase();
    let ventasOk = validarVentas();
    let precioOk = validarPrecio();

    if (!sueldoOk || !ventasOk || !precioOk) {
        return;
    }

    let sueldoBase = recuperarFloat("txtSueldoBase");
    let numeroVentas = recuperarFloat("txtVentas");
    let precioProducto = recuperarFloat("txtPrecio");



    let comision = calcularComision(numeroVentas, precioProducto);

    let total = sueldoBase + comision;

    let spSueldoBase = document.getElementById("spSueldoBase");
    let spComision = document.getElementById("spComision");
    let spTotal = document.getElementById("spTotal");

    spSueldoBase.textContent = sueldoBase;
    spComision.textContent = comision;
    spTotal.textContent = total;

}
