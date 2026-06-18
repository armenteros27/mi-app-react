import { useState, useEffect } from "react";

function useLocalStorage(clave, valorInicial) {
    const [valor, setValor] = useState(() => {
        try {
            const item = localStorage.getItem(clave);
            return item !== null ? JSON.parse(item) : valorInicial;
        } catch (error) {
        console.error(`Error al leer localStorage "${clave}":`, error);
        return valorInicial;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(clave, JSON.stringify(valor));
        } catch (error) {
            console.error(`Error al guardar localStorage "${clave}":`, error);
        }
    }, [clave, valor]);

    return [valor, setValor];
}

export default useLocalStorage;