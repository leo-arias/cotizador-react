export function obtenerDiferenciaYear(year) {
    return new Date().getFullYear() - year;
}

const MARCA_INCREMENTO = {
    americano: 1.15,
    europeo: 1.3,
    asiatico: 1.05,
};

export function calcularMarca(marca) {
    return MARCA_INCREMENTO[marca] || 1;
}

export function calcularPlan(plan) {
    return plan === "basico" ? 1.2 : 1.5;
}

export function formatearDinero(cantidad) {
    return cantidad.toLocaleString("es-AR", {
        style: "currency",
        currency: "ARS",
    });
}
