function EstadoPedido() {
    const estado = "enviado"; // cambia a 'pendiente', 'entregado', 'cancelado'
    // let icono = "";
    let mensaje = "";

    const icono = estado === 'pendiente' ? '⏳' : estado === 'enviado' ? '🚚' : estado === 'entregado' ? '✅' : '❌';

    return (
        <div style={{ border: "1px solid #ccc", padding: "1rem", margin: "1rem 0", borderRadius: "8px" }}>
            <h2>Estado del pedido</h2>
            <p style={{ fontSize: "2rem" }}>{icono}</p>
            <p>{mensaje}</p>
            {estado === "enviado" && (
            <p><strong>Tiempo estimado de entrega: 2-3 días hábiles</strong></p>
            )}
        </div>
    );
}

export default EstadoPedido;