import { useState, useEffect } from "react";

function ConfiguracionUsuario() {
  // Inicialización lazy desde localStorage
    const [config, setConfig] = useState(() => {
        try {
            const guardada = localStorage.getItem("config-usuario");
            return guardada ? JSON.parse(guardada) : { nombre: "", tema: "claro", notificaciones: true };
        } catch (error) {
            console.error("Error al leer config-usuario:", error);
            return { nombre: "", tema: "claro", notificaciones: true };
        }
    });

  // Guardar en localStorage cada vez que cambie la configuración
    useEffect(() => {
        try {
            localStorage.setItem("config-usuario", JSON.stringify(config));
        } catch (error) {
            console.error("Error al guardar config-usuario:", error);
        }
    }, [config]);

    const handleChange = (campo, valor) => {
        setConfig(prev => ({ ...prev, [campo]: valor }));
    };

    const restablecer = () => {
        localStorage.removeItem("config-usuario");
        setConfig({ nombre: "", tema: "claro", notificaciones: true });
    };

    return (
        <div style={{ border: "1px solid #ccc", padding: "1rem", margin: "1rem 0" }}>
            <h3>Configuración de Usuario</h3>
            <div>
                <label>Nombre: </label>
                <input type="text" value={config.nombre} onChange={(e) => handleChange("nombre", e.target.value)} />
            </div>
            <div>
                <label>Tema: </label>
                <select value={config.tema} onChange={(e) => handleChange("tema", e.target.value)}>
                    <option value="claro">Claro</option>
                    <option value="oscuro">Oscuro</option>
                </select>
            </div>
            <div>
                <label>
                    <input type="checkbox" checked={config.notificaciones} onChange={(e) => handleChange("notificaciones", e.target.checked)} />
                    Notificaciones activas
                </label>
            </div>
        <div>
            <h4>Vista previa (JSON)</h4>
            <pre>{JSON.stringify(config, null, 2)}</pre>
        </div>
            <button onClick={restablecer}>Restablecer valores</button>
        </div>
    );
}

export default ConfiguracionUsuario;