import { useState } from "react";
import VisorDocumento from "./components/VisorDocumento";
import TemporizadorPomodoro from "./components/TemporizadorPomodoro";
import ConfiguracionUsuario from "./components/ConfiguracionUsuario";
import useLocalStorage from "./hooks/useLocalStorage";
import useNotification from "./hooks/useNotification";

// Componente demo para mostrar los custom hooks
function DemoCustomHooks() {
  const [nombre, setNombre] = useLocalStorage("demo-nombre", "");
  const { notificacion, mostrar, cerrar } = useNotification(2000);

  const handleGuardar = () => {
    if (nombre.trim()) {
      mostrar(`Nombre guardado: ${nombre}`, "éxito");
    } else {
      mostrar("El nombre no puede estar vacío", "error");
    }
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "1rem", margin: "1rem 0" }}>
      <h3>Demo: useLocalStorage + useNotification</h3>
      <input
        type="text"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        placeholder="Escribe un nombre"
      />
      <button onClick={handleGuardar}>Guardar</button>
      {notificacion && (
        <div style={{ marginTop: "1rem", padding: "0.5rem", background: "#f0f0f0" }}>
          <strong>{notificacion.tipo}:</strong> {notificacion.mensaje}
          <button onClick={cerrar} style={{ marginLeft: "1rem" }}>X</button>
        </div>
      )}
    </div>
  );
}

function App() {
  const [mostrarVisor, setMostrarVisor] = useState(true);

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Laboratorio 4 </h1>

      <section>
        <h2>Ejercicio 1: VisorDocumento (con desmontaje)</h2>
        <button onClick={() => setMostrarVisor(!mostrarVisor)}>
          {mostrarVisor ? "Ocultar" : "Mostrar"} VisorDocumento
        </button>
        {mostrarVisor && <VisorDocumento />}
      </section>

      <section>
        <h2>Ejercicio 2: Temporizador Pomodoro</h2>
        <TemporizadorPomodoro />
      </section>

      <section>
        <h2>Ejercicio 3: Configuración de Usuario (persistencia manual)</h2>
        <ConfiguracionUsuario />
      </section>

      <section>
        <h2>Ejercicio 4: Custom Hooks (useLocalStorage y useNotification)</h2>
        <DemoCustomHooks />
      </section>
    </div>
  );
}

export default App;