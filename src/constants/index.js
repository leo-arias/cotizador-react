export const MARCAS = [
    { id: "europeo", nombre: "Europeo" },
    { id: "americano", nombre: "Americano" },
    { id: "asiatico", nombre: "Asiatico" },
];

const YEARMAX = new Date().getFullYear();
export const YEARS = Array.from(
    new Array(20),
    (valor, index) => YEARMAX - index
);

export const PLANES = [
    { id: "basico", nombre: "Básico" },
    { id: "completo", nombre: "Completo" },
];
