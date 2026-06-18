import { useState, useEffect } from "react";

function TemporizadorPomodoro() {
    const [tiempo, setTiempo] = useState(1500); // 25 minutos en segundos
    const [activo, setActivo] = useState(false);

    useEffect(() => {
        let intervalo = null;
        if (activo && tiempo > 0) {
            intervalo = setInterval(() => {
                setTiempo(prev => prev - 1);
            }, 1000);
        } else if (tiempo === 0 && activo) {
            alert("¡Tiempo completado!");
            // setActivo(false);
        }
    // Limpieza del intervalo
        return () => {
            if (intervalo) clearInterval(intervalo);
        };
    }, [activo, tiempo]);

    const iniciar = () => setActivo(true);
    const pausar = () => setActivo(false);
    const reiniciar = () => {
        setActivo(false);
        setTiempo(1500);
    };

    const minutos = Math.floor(tiempo / 60);
    const segundos = tiempo % 60;
    const formato = `${minutos.toString().padStart(2, "0")}:${segundos.toString().padStart(2, "0")}`;

    return (
        <div style={{ border: "1px solid #ccc", padding: "1rem", margin: "1rem 0" }}>
            <h3>Temporizador Pomodoro</h3>
            <p style={{ fontSize: "2rem", fontWeight: "bold" }}>{formato}</p>
            <button onClick={iniciar}>Iniciar</button>
            <button onClick={pausar}>Pausar</button>
            <button onClick={reiniciar}>Reiniciar</button>
        </div>
    );
}

export default TemporizadorPomodoro;