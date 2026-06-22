import { NavLink, Outlet } from "react-router-dom";
import { useNotas } from '../hooks/useNotas';

function Layout() {
  const { state, notificacion, cerrar } = useNotas(); // 👈 Extraemos notificacion y cerrar

  return (
    <div>
      {/* Notificación flotante */}
      {notificacion && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          background: notificacion.tipo === 'exito' ? '#28a745' :
                      notificacion.tipo === 'error' ? '#dc3545' :
                      notificacion.tipo === 'advertencia' ? '#ffc107' : '#17a2b8',
          color: 'white',
          padding: '1rem 2rem',
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <span>{notificacion.mensaje}</span>
          <button onClick={cerrar} style={{
            background: 'transparent',
            border: 'none',
            color: 'white',
            fontSize: '1.2rem',
            cursor: 'pointer'
          }}>✕</button>
        </div>
      )}

      {/* Header y contenido como antes */}
      <header style={{ background: "#f0f0f0", padding: "1rem" }}>
        <h1>MisNotas</h1>
        <nav style={{ display: "flex", gap: "1rem" }}>
          <NavLink to="/" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>
            Inicio
          </NavLink>
          <NavLink to="/notas" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>
            Notas
          </NavLink>
          <NavLink to="/notas/nueva" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>
            Nueva nota
          </NavLink>
        </nav>
        <p>Total de notas: {state.notas.length}</p>
      </header>
      <main style={{ padding: "1rem" }}>
        <Outlet />
      </main>
      <footer style={{ background: "#f0f0f0", padding: "1rem", textAlign: "center" }}>
        © 2026 MisNotas
      </footer>
    </div>
  );
}
export default Layout;