import { useParams, useNavigate, Link } from "react-router-dom";
import { useNotas } from '../hooks/useNotas';
import FormularioNota from "../components/FormularioNota";
// import useNotification from "../hooks/useNotification";

function EditarNota() {
  const { id } = useParams();
  const { state, editarNota } = useNotas();
  const navigate = useNavigate();
  
  // ✅ Mover useNotification aquí, antes de cualquier condicional
  const { mostrar } = useNotas();

  const nota = state.notas.find((n) => n.id === id);

  // ⚠️ El condicional ahora está después de todos los hooks
  if (!nota) {
    return (
      <div>
        <h2>Nota no encontrada</h2>
        <Link to="/notas">Volver</Link>
      </div>
    );
  }

  const handleGuardar = (datos) => {
    editarNota(id, datos);
    mostrar("Nota editada", "exito");
    navigate(`/notas/${id}`);
  };

  const valoresIniciales = {
    titulo: nota.titulo,
    contenido: nota.contenido,
    categoria: nota.categoria,
    fijada: nota.fijada,
  };

  return (
    <div>
      <h2>Editar nota</h2>
      <FormularioNota
        valoresIniciales={valoresIniciales}
        onSubmit={handleGuardar}
        textoBoton="Actualizar"
      />
    </div>
  );
}

export default EditarNota;