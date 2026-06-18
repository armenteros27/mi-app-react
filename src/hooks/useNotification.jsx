import { useState, useEffect } from "react";

function useNotification(duracion = 3000) {
    const [notificacion, setNotificacion] = useState(null);

    const mostrar = (mensaje, tipo = "info") => {
        const id = Date.now();
        setNotificacion({ id, mensaje, tipo });
    };

    const cerrar = () => setNotificacion(null);

  // Auto-cierre después de la duración
    useEffect(() => {
        if (notificacion) {
            const timer = setTimeout(() => {
                cerrar();
            }, duracion);
            return () => clearTimeout(timer);
        }
    }, [notificacion, duracion]);

    return { notificacion, mostrar, cerrar };
}

export default useNotification;