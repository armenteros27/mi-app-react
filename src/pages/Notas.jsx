import { Link } from "react-router-dom";
import { useNotas } from "../context/NotasContext";
import useNotification from "../hooks/useNotification";

function Notas() {
  const { state, toggleFijada, cambiarFiltro, cambiarBusqueda } = useNotas();
  const { notas, filtroCategoria, busqueda } = state;

  // Filtrar por búsqueda (título o contenido)
  const filtradasPorTexto = notas.filter(
    (n) =>
      n.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      n.contenido.toLowerCase().includes(busqueda.toLowerCase())
  );
  // Filtrar por categoría
  const { mostrar } = useNotification();
  const notasFiltradas =
    filtroCategoria === "todas"
      ? filtradasPorTexto
      : filtradasPorTexto.filter((n) => n.categoria === filtroCategoria);
      mostrar("Nota creada", "exito");
  // Ordenar: fijadas primero
  const notasOrdenadas = [...notasFiltradas].sort((a, b) => (b.fijada ? 1 : 0) - (a.fijada ? 1 : 0));

  return (
    <div>
      <h2>Mis Notas</h2>
      <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Buscar..."
          value={busqueda}
          onChange={(e) => cambiarBusqueda(e.target.value)}
          style={{ flex: 1, padding: "0.5rem" }}
        />
        <select value={filtroCategoria} onChange={(e) => cambiarFiltro(e.target.value)}>
          <option value="todas">Todas</option>
          <option value="personal">Personal</option>
          <option value="trabajo">Trabajo</option>
          <option value="estudio">Estudio</option>
          <option value="ideas">Ideas</option>
        </select>
      </div>
      <p>
        Mostrando {notasOrdenadas.length} de {notas.length} notas
      </p>
      {notasOrdenadas.length === 0 && <p>No hay notas que coincidan con los filtros.</p>}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {notasOrdenadas.map((nota) => (
          <div
            key={nota.id}
            style={{
              border: nota.fijada ? "2px solid gold" : "1px solid #ccc",
              borderRadius: "8px",
              padding: "1rem",
              width: "300px",
              backgroundColor: "#fff",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            <Link to={`/notas/${nota.id}`} style={{ textDecoration: "none", color: "inherit" }}>
              <h3>{nota.titulo}</h3>
              <p>
                {nota.contenido.length > 100
                  ? nota.contenido.substring(0, 100) + "..."
                  : nota.contenido}
              </p>
            </Link>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  background: "#eee",
                  padding: "2px 8px",
                  borderRadius: "12px",
                  fontSize: "0.8rem",
                }}
              >
                {nota.categoria}
              </span>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleFijada(nota.id);
                }}
                style={{ cursor: "pointer" }}
              >
                {nota.fijada ? "★ Fijada" : "☆ Fijar"}
              </button>
            </div>
            <small>{new Date(nota.fechaCreacion).toLocaleDateString()}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Notas;