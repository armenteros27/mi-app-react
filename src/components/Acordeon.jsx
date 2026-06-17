// src/components/Acordeon.jsx (modificado)
import { useState } from "react";

function Acordeon({ titulo, children, inicialmenteAbierto = false }) {
    const [expandido, setExpandido] = useState(inicialmenteAbierto);
    return (
        <div style={{ border: "1px solid #ccc", margin: "0.5rem 0", borderRadius: "8px" }}>
            <div
                onClick={() => setExpandido(!expandido)}
                style={{ padding: "0.75rem", cursor: "pointer", backgroundColor: "#f5f5f5", fontWeight: "bold" }}
            >
            {expandido ? "▼" : "►"} {titulo}
        </div>
            {expandido && <div style={{ padding: "1rem" }}>{children}</div>}
        </div>
    );
}
export default Acordeon;