import useCotizador from "../hooks/useCotizador";

export default function Error() {
    const { error } = useCotizador();
    return (
        <div className="bg-red-100 text-red-600 border border-red-600 text-center p-3 mb-5 uppercase font-bold">
            {error}
        </div>
    );
}
