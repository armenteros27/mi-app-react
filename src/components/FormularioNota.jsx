import { useState } from "react";

function FormularioNota({ valoresIniciales, onSubmit, textoBoton }) {
  const [titulo, setTitulo] = useState(valoresIniciales.titulo);
  const [contenido, setContenido] = useState(valoresIniciales.contenido);
  const [categoria, setCategoria] = useState(valoresIniciales.categoria);
  const [fijada, setFijada] = useState(valoresIniciales.fijada);
  const [errores, setErrores] = useState({});

  const validar = () => {
    const nuevos = {};
    if (titulo.trim().length < 3) nuevos.titulo = "Mínimo 3 caracteres";
    if (contenido.trim().length < 10) nuevos.contenido = "Mínimo 10 caracteres";
    return nuevos;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nuevosErrores = validar();
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
    } else {
      onSubmit({ titulo, contenido, categoria, fijada });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Título:</label>
        <input value={titulo} onChange={(e) => setTitulo(e.target.value)} />
        {errores.titulo && <span style={{ color: "red" }}>{errores.titulo}</span>}
      </div>
      <div>
        <label>Contenido:</label>
        <textarea value={contenido} onChange={(e) => setContenido(e.target.value)} rows={5} />
        {errores.contenido && <span style={{ color: "red" }}>{errores.contenido}</span>}
      </div>
      <div>
        <label>Categoría:</label>
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          <option value="personal">Personal</option>
          <option value="trabajo">Trabajo</option>
          <option value="estudio">Estudio</option>
          <option value="ideas">Ideas</option>
        </select>
      </div>
      <div>
        <label>
          <input type="checkbox" checked={fijada} onChange={(e) => setFijada(e.target.checked)} />
          Fijar nota
        </label>
      </div>
      <button type="submit" disabled={titulo.trim().length < 3 || contenido.trim().length < 10}>
        {textoBoton}
      </button>
    </form>
  );
}
export default FormularioNota;