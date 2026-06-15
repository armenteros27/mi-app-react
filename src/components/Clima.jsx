// src/components/Clima.jsx
function Clima() {
    const temperatura = 22;

    const obtenerInfo = () => {
        if (temperatura < 15) {
            return { sensacion: "frío", recomendacion: "Lleva abrigo" };
        }
        if (temperatura >= 15 && temperatura <= 25) {
            return { sensacion: "agradable", recomendacion: "Disfruta el día" };
        }
            return { sensacion: "caluroso", recomendacion: "Mantente hidratado" };
    };

    const { sensacion, recomendacion } = obtenerInfo();

    return (
        <div style={{ border: "1px solid #ccc", padding: "1rem", margin: "1rem 0", borderRadius: "8px" }}>
            <h2>Clima actual</h2>
            <p><strong>Temperatura:</strong> {temperatura}°C</p>
            <p><strong>Sensación térmica:</strong> {sensacion}</p>
            <p><strong>Recomendación:</strong> {recomendacion}</p>
        </div>
    );
}

export default Clima;