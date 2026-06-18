import { useState, useEffect } from "react";

function VisorDocumento() {
    const [contador, setContador] = useState(0);

  // Efecto: actualizar título cada vez que cambie el contador
    useEffect(() => {
        document.title = `Contador: ${contador} - Mi App`;
    // Limpieza: restaurar título al desmontar
        return () => {
            document.title = "Mi App";
        };
    }, [contador]);

    return (
        <div style={{ border: "1px solid #ccc", padding: "1rem", margin: "1rem 0" }}>
            <h3>Visor de Documento (cambia el título de la pestaña)</h3>
            <p>Contador: {contador}</p>
            <button onClick={() => setContador(c => c + 1)}>Incrementar</button>
            <button onClick={() => setContador(c => c - 1)}>Decrementar</button>
        </div>
    );
}

export default VisorDocumento;