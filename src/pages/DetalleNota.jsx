import { useParams, Link, useNavigate } from "react-router-dom";
import { useNotas } from '../hooks/useNotas';
// import useNotification from "../hooks/useNotification";

function DetalleNota() {
  const { id } = useParams();
  const { state, eliminarNota } = useNotas();
  const navigate = useNavigate();
  const { mostrar } = useNotas(); // ✅ Mover aquí, antes de cualquier condición
  const nota = state.notas.find((n) => n.id === id);

  if (!nota) {
    return (
      <div>
        <h2>Nota no encontrada</h2>
        <Link to="/notas">Volver a notas</Link>
      </div>
    );
  }

  const handleEliminar = () => {
    if (window.confirm("¿Eliminar esta nota?")) {
      eliminarNota(id);
      mostrar("Nota eliminada", "exito");
      navigate("/notas");
    }
  };

  return (
    <div>
      <h2>{nota.titulo}</h2>
      <p>{nota.contenido}</p>
      <p>
        <strong>Categoría:</strong> {nota.categoria}
      </p>
      <p>
        <strong>Fijada:</strong> {nota.fijada ? "Sí" : "No"}
      </p>
      <p>
        <strong>Fecha:</strong> {new Date(nota.fechaCreacion).toLocaleDateString()}
      </p>
      <div style={{ display: "flex", gap: "1rem" }}>
        <Link to="/notas">Volver</Link>
        <Link to={`/notas/${id}/editar`}>Editar</Link>
        <button onClick={handleEliminar}>Eliminar</button>
      </div>
    </div>
  );
}

export default DetalleNota;