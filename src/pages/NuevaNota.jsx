import { useNavigate } from "react-router-dom";
import { useNotas } from "../hooks/useNotas"; // ✅ Correcto
import FormularioNota from "../components/FormularioNota";
// import useNotification from "../hooks/useNotification";

function NuevaNota() {
  const navigate = useNavigate();
  const { agregarNota } = useNotas();

  const { mostrar } = useNotas();
  const handleGuardar = (datos) => {
    const nuevaNota = {
      id: Date.now().toString(),
      ...datos,
      fechaCreacion: new Date().toString(),
    };
    agregarNota(nuevaNota);
    mostrar("Nota creada", "exito");
    navigate("/notas");
  };

  const valoresIniciales = { titulo: "", contenido: "", categoria: "personal", fijada: false };
  
  return (
    <div>
      <h2>Crear nueva nota</h2>
      <FormularioNota valoresIniciales={valoresIniciales} onSubmit={handleGuardar} textoBoton="Guardar nota" />
    </div>
  );
}
export default NuevaNota;