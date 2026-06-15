function Tarjeta() {
    const datos = {
        titulo: "React avanzado",
        descripcion: "Aprende a crear componentes dinámicos y reutilizables con JSX.",
        etiquetas: ["React", "JSX", "Componentes"],
        destacado: true,
    };

    const badgeStyle = {
        display: "inline-block",
        background: "#007bff",
        color: "white",
        padding: "4px 8px",
        borderRadius: "12px",
        fontSize: "0.8rem",
        marginRight: "8px",
        marginBottom: "8px",
    };

    return (
        <div style={{
                border: datos.destacado ? "2px solid gold" : "1px solid #ccc",
                borderRadius: "8px",
                padding: "1rem",
                margin: "1rem 0",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                backgroundColor: datos.destacado ? "#fff9e6" : "#fff"
            }}>
            <h3>{datos.titulo}</h3>
            <p>{datos.descripcion}</p>
            <div>
                {datos.etiquetas.map((etiqueta, idx) => (
                <span key={idx} style={badgeStyle}>{etiqueta}</span>
                ))}
            </div>
        </div>
    );
}

export default Tarjeta;