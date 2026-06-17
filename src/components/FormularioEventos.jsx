// src/components/FormularioEvento.jsx
import { useState } from "react";
import BotonAccion from "./BotonAccion";
import Alerta from "./Alerta";

function FormularioEvento() {
    const [formData, setFormData] = useState({
        titulo: "",
        fecha: "",
        categoria: "",
        descripcion: "",
        esPublico: false
    });
    const [errores, setErrores] = useState({});
    const [mensajeExito, setMensajeExito] = useState(null);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
            setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    // Limpiar error de ese campo al escribir
        if (errores[name]) {
            setErrores(prev => ({ ...prev, [name]: undefined }));
        }
    };

    const validar = () => {
        const nuevosErrores = {};
            if (formData.titulo.trim().length < 5) nuevosErrores.titulo = "El título debe tener al menos 5 caracteres";
                if (!formData.fecha) nuevosErrores.fecha = "La fecha es obligatoria";
            else if (new Date(formData.fecha) < new Date().setHours(0,0,0,0))
                nuevosErrores.fecha = "La fecha no puede ser pasada";
            if (!formData.categoria) nuevosErrores.categoria = "Debes seleccionar una categoría";
                if (formData.descripcion.trim().length < 20) nuevosErrores.descripcion = "La descripción debe tener al menos 20 caracteres";
            return nuevosErrores;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
    const nuevosErrores = validar();
        if (Object.keys(nuevosErrores).length > 0) {
            setErrores(nuevosErrores);
        } else {
      // Mostrar resumen de éxito
            const resumen = `Evento "${formData.titulo}" (${formData.categoria}) el ${formData.fecha} - ${formData.esPublico ? "Público" : "Privado"}`;
                setMensajeExito(resumen);
      // Limpiar formulario
                setFormData({ titulo: "", fecha: "", categoria: "", descripcion: "", esPublico: false });
                setErrores({});
      // Ocultar mensaje después de 4 segundos
                setTimeout(() => setMensajeExito(null), 4000);
        }
    };

    const isDisabled = !formData.titulo || !formData.fecha || !formData.categoria || formData.descripcion.length < 20;

    return (
        <div style={{ border: "1px solid #ccc", padding: "1rem", borderRadius: "8px" }}>
            <h3>Registro de evento</h3>
            {mensajeExito && <Alerta tipo="exito" titulo="¡Registrado!">{mensajeExito}</Alerta>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Título: </label>
                        <input name="titulo" value={formData.titulo} onChange={handleChange} />
                        {errores.titulo && <Alerta tipo="error" titulo="Error">{errores.titulo}</Alerta>}
                </div>
                <div>
                    <label>Fecha: </label>
                    <input type="date" name="fecha" value={formData.fecha} onChange={handleChange} />
                    {errores.fecha && <Alerta tipo="error" titulo="Error">{errores.fecha}</Alerta>}
                </div>
                <div>
                    <label>Categoría: </label>
                    <select name="categoria" value={formData.categoria} onChange={handleChange}>
                        <option value="">-- Selecciona --</option>
                        <option value="conferencia">Conferencia</option>
                        <option value="taller">Taller</option>
                        <option value="seminario">Seminario</option>
                        <option value="otros">Otros</option>
                    </select>
                    {errores.categoria && <Alerta tipo="error" titulo="Error">{errores.categoria}</Alerta>}
                </div>
                <div>
                    <label>Descripción: </label>
                    <textarea name="descripcion" value={formData.descripcion} onChange={handleChange} rows={3} style={{width: "100%"}} />
                    {errores.descripcion && <Alerta tipo="error" titulo="Error">{errores.descripcion}</Alerta>}
                </div>
                <div>
                    <label>
                        <input type="checkbox" name="esPublico" checked={formData.esPublico} onChange={handleChange} />
                        Evento público
                    </label>
                </div>
                <BotonAccion texto="Registrar evento" variante="primario" type="submit" disabled={isDisabled} />
            </form>
        </div>
    );
}
export default FormularioEvento;