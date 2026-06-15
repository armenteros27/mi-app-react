function MensajeBienvenida() {
    const usuario = null; // cambia a { nombre: "Carlos", rol: "admin" } para probar

    if (usuario === null) {
        return <p>Por favor, inicia sesión para continuar</p>;
    }

    return (
        <div>
            <h2>Bienvenido, {usuario.nombre}</h2>
            <p>Rol: {usuario.rol}</p>
            {usuario.rol === "admin" && <p>Tienes acceso completo al sistema</p>}
        </div>
    );
}

export default MensajeBienvenida;