import { useMemo } from "react";
import useCotizador from "../hooks/useCotizador";
import { MARCAS, PLANES } from "../constants";

export default function Resultado() {
    const { resultado, datos } = useCotizador();
    const { marca, plan, year } = datos;

    const nombreMarca = useMemo(
        () => MARCAS.find((m) => m.id === marca)?.nombre,
        [marca]
    );

    const nombrePlan = useMemo(
        () => PLANES.find((p) => p.id === plan)?.nombre,
        [plan]
    );

    if (resultado === 0) return null;

    return (
        <div className="bg-green-100 text-center mt-5 p-5 border border-green-400 shadow">
            <h2 className="text-gray-600 font-black text-3xl">Resumen</h2>

            <p className="my-2">
                <span className="font-bold">Marca: </span>
                {nombreMarca}
            </p>

            <p className="my-2">
                <span className="font-bold">Plan: </span>
                {nombrePlan}
            </p>

            <p className="my-2">
                <span className="font-bold">Año del vehículo: </span>
                {year}
            </p>

            <p className="my-2 text-2xl">
                <span className="font-bold">Total Cotización: </span>
                {resultado}
            </p>
        </div>
    );
}
