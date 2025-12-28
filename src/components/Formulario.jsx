import { Fragment } from "react";
import { MARCAS, YEARS, PLANES } from "../constants";
import useCotizador from "../hooks/useCotizador";
import Error from "./Error";

export default function Formulario() {
    const { datos, handleChangeDatos, error, setError, cotizarSeguro } = useCotizador();

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validar
        if (Object.values(datos).includes("")) {
            setError("Todos los campos son obligatorios");
            return;
        }

        setError("");

        // Cotizar el seguro
        cotizarSeguro();
    };

    return (
        <>
            {error && <Error />}

            <form onSubmit={handleSubmit}>
                <div className="my-5">
                    <label
                        className="block mb-3 font-bold text-gray-400 uppercase"
                        htmlFor="marca"
                    >
                        Marca
                    </label>

                    <select
                        className="w-full p-3 bg-white border border-gray-200"
                        name="marca"
                        id="marca"
                        onChange={handleChangeDatos}
                        value={datos.marca}
                    >
                        <option value="">-- Seleccione Marca --</option>
                        {MARCAS.map((marca) => (
                            <option key={marca.id} value={marca.id}>
                                {marca.nombre}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="my-5">
                    <label
                        className="block mb-3 font-bold text-gray-400 uppercase"
                        htmlFor="year"
                    >
                        Año
                    </label>

                    <select
                        className="w-full p-3 bg-white border border-gray-200"
                        name="year"
                        id="year"
                        onChange={handleChangeDatos}
                        value={datos.year}
                    >
                        <option value="">-- Seleccione Año --</option>
                        {YEARS.map((year) => (
                            <option key={year} value={year}>
                                {year}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="my-5">
                    <div className="block mb-3 font-bold text-gray-400 uppercase">
                        Plan
                    </div>

                    <div className="flex gap-3 items-center">
                        {PLANES.map((plan) => (
                            <Fragment key={plan.id}>
                                <label htmlFor={`plan-${plan.id}`}>
                                    {plan.nombre}
                                </label>
                                <input
                                    type="radio"
                                    name="plan"
                                    id={`plan-${plan.id}`}
                                    value={plan.id}
                                    onChange={handleChangeDatos}
                                />
                            </Fragment>
                        ))}
                    </div>
                </div>

                <input
                    type="submit"
                    className="w-full bg-indigo-500 hover:bg-indigo-600 transition-colors text-white cursor-pointer p-3 uppercase font-bold"
                    value="Cotizar"
                />
            </form>
        </>
    );
}
