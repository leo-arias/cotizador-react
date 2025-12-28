import { useState, useCallback } from "react";
import CotizadorContext from "./CotizadorContext";
import {
    calcularMarca,
    calcularPlan,
    formatearDinero,
    obtenerDiferenciaYear,
} from "../helpers";

const CotizadorProvider = ({ children }) => {
    const [datos, setDatos] = useState({
        marca: "",
        year: "",
        plan: "",
    });

    const [error, setError] = useState("");
    const [resultado, setResultado] = useState(0);
    const [cargando, setCargando] = useState(false);

    const handleChangeDatos = useCallback((e) => {
        setDatos((prevDatos) => ({
            ...prevDatos,
            [e.target.name]: e.target.value,
        }));
    }, []);

    const cotizarSeguro = useCallback(() => {
        // Una base para el seguro
        let resultado = 2000;

        // Obtener diferencia de años
        const diferencia = obtenerDiferenciaYear(datos.year);

        // Restar el 3% por cada año
        resultado -= (diferencia * 3 * resultado) / 100;

        // Americano 15%
        // Asiático 5%
        // Europeo 30%
        resultado *= calcularMarca(datos.marca);

        // Planes
        // Básico aumenta 20%
        // Completo 50%
        resultado *= calcularPlan(datos.plan);
        resultado = resultado.toFixed(2);

        // Formatear dinero
        resultado = formatearDinero(Number(resultado));

        setCargando(true);
        setTimeout(() => {
            setResultado(resultado);
            setCargando(false);
        }, 1500);
    }, [datos]);

    return (
        <CotizadorContext.Provider
            value={{
                datos,
                handleChangeDatos,
                error,
                setError,
                cotizarSeguro,
                resultado,
                cargando,
            }}
        >
            {children}
        </CotizadorContext.Provider>
    );
};

export default CotizadorProvider;
