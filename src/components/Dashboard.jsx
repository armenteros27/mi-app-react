function Dashboard() {
    const usuario = {
        nombre: "Ana O'farrill",
        email: "ana@example.com",
        rol: "Administradora",
    };

    const notificaciones = [
        { id: 1, mensaje: "Bienvenida al sistema", leida: false },
        { id: 2, mensaje: "Tu reporte está listo", leida: false },
        { id: 3, mensaje: "Mensaje de soporte", leida: true },
        { id: 4, mensaje: "Actualización de seguridad", leida: false },
    ];

    const actividadReciente = [
        { id: 1, accion: "Inició sesión", fecha: "2025-06-14" },
        { id: 2, accion: "Actualizó su perfil", fecha: "2025-06-13" },
        { id: 3, accion: "Creó un proyecto", fecha: "2025-06-12" },
    ];

    const noLeidas = notificaciones.filter(n => !n.leida).length;

    return (
        <>
            <h3>Dashboard</h3>

            <section style={{ marginBottom: "1.5rem" }}>
                <h4>Información del usuario</h4>
                <p><strong>Nombre:</strong> {usuario.nombre}</p>
                <p><strong>Email:</strong> {usuario.email}</p>
                <p><strong>Rol:</strong> {usuario.rol}</p>
            </section>

            <section style={{ marginBottom: "1.5rem" }}>
                <h4>Notificaciones (pendientes: {noLeidas})</h4>
                {notificaciones.length === 0 ? (
                    <p>No tienes notificaciones pendientes</p>
                ) : (
                    <ul>
                        {notificaciones.map(noti => (
                            <li key={noti.id} style={{ fontWeight: noti.leida ? "normal" : "bold", opacity: noti.leida ? 0.6 : 1 }}>
                                {noti.mensaje} {!noti.leida && "🔴"}
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            <section>
                <h4>Actividad reciente</h4>
                {actividadReciente.length === 0 ? (
                    <p>No hay actividad reciente</p>
                ) : (
                    <ul>
                        {actividadReciente.map(act => (
                            <li key={act.id}>{act.accion} - {act.fecha}</li>
                        ))}
                    </ul>
                )}
            </section>
        </>
    );
}

export default Dashboard;