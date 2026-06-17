// src/components/Alerta.jsx
function Alerta({ tipo = "info", titulo, children }) {
    const estilos = {
      exito: { backgroundColor: "#d4edda", color: "#155724", border: "1px solid #c3e6cb" },
      advertencia: { backgroundColor: "#fff3cd", color: "#856404", border: "1px solid #ffeeba" },
      error: { backgroundColor: "#f8d7da", color: "#721c24", border: "1px solid #f5c6cb" },
      info: { backgroundColor: "#d1ecf1", color: "#0c5460", border: "1px solid #bee5eb" }
    };
    const iconos = {
      exito: "✅",
      advertencia: "⚠️",
      error: "❌",
      info: "ℹ️"
    };
    return (
      <div style={{ ...estilos[tipo], padding: "1rem", borderRadius: "8px", margin: "1rem 0" }}>
        <strong>{iconos[tipo]} {titulo}</strong>
        <div>{children}</div>
      </div>
    );
  }
  export default Alerta;