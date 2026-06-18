import { NavLink, Outlet } from "react-router-dom";
import { useNotas } from "../context/NotasContext";

function Layout() {
  const { state } = useNotas();
  return (
    <div>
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