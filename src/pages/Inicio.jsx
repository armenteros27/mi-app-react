import { useNotas } from "../context/NotasContext";

function Inicio() {
  const { state } = useNotas();
  const total = state.notas.length;
  const fijadas = state.notas.filter(n => n.fijada).length;
  const porCategoria = {
    personal: state.notas.filter(n => n.categoria === "personal").length,
    trabajo: state.notas.filter(n => n.categoria === "trabajo").length,
    estudio: state.notas.filter(n => n.categoria === "estudio").length,
    ideas: state.notas.filter(n => n.categoria === "ideas").length,
  };
  return (
    <div>
      <h2>Bienvenido a MisNotas</h2>
      <p>Resumen rápido:</p>
      <ul>
        <li>Total de notas: {total}</li>
        <li>Notas fijadas: {fijadas}</li>
        <li>Personal: {porCategoria.personal}</li>
        <li>Trabajo: {porCategoria.trabajo}</li>
        <li>Estudio: {porCategoria.estudio}</li>
        <li>Ideas: {porCategoria.ideas}</li>
      </ul>
    </div>
  );
}
export default Inicio;