function ListaProductos() {
    const productos = [
        { id: 1, nombre: "Laptop", precio: 899.99, disponible: true },
        { id: 2, nombre: "Mouse", precio: 25.5, disponible: false },
        { id: 3, nombre: "Teclado", precio: 45.0, disponible: true },
        { id: 4, nombre: "Monitor", precio: 199.99, disponible: true },
        { id: 5, nombre: "Auriculares", precio: 79.9, disponible: false },
    ];

    return (
        <div style={{ border: "1px solid #ccc", padding: "1rem", margin: "1rem 0", borderRadius: "8px" }}>
            <h3>Lista de productos</h3>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                    <tr><th style={{ textAlign: "left", borderBottom: "1px solid #ddd" }}>Nombre</th>
                        <th style={{ textAlign: "left", borderBottom: "1px solid #ddd" }}>Precio</th>
                        <th style={{ textAlign: "left", borderBottom: "1px solid #ddd" }}>Estado</th>
                    </tr>
                </thead>
                <tbody>
                    {productos.map((producto) => (
                        <tr key={producto.id}>
                            <td>{producto.nombre}</td>
                            <td>${producto.precio.toFixed(2)}</td>
                            <td style={{ color: producto.disponible ? "green" : "red" }}>
                                {producto.disponible ? "Disponible" : "Agotado"}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ListaProductos;