// src/components/ListaContactos.jsx
import { useState } from "react";
import Modal from "./Modal";
import BotonAccion from "./BotonAccion";
import Alerta from "./Alerta";

const contactosIniciales = [
    { id: 1, nombre: "Ana López", telefono: "545-1234", favorito: true },
    { id: 2, nombre: "Carlos Ruiz", telefono: "595-5678", favorito: false },
    { id: 3, nombre: "María García", telefono: "595-9876", favorito: true },
    { id: 4, nombre: "Luis Pérez", telefono: "555-4321", favorito: false },
    { id: 5, nombre: "Elena Torres", telefono: "565-8765", favorito: false },
    { id: 5, nombre: "Teresa Corzo", telefono: "593-4567", favorito: true }
];

function ListaContactos() {
    const [contactos, setContactos] = useState(contactosIniciales);
    const [busqueda, setBusqueda] = useState("");
    const [soloFavoritos, setSoloFavoritos] = useState(false);
    const [contactoAEliminar, setContactoAEliminar] = useState(null); // objeto o null

  // Filtrado por búsqueda (nombre o teléfono)
    const filtradosPorTexto = contactos.filter(contacto =>
        contacto.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        contacto.telefono.includes(busqueda)
    );
    const contactosMostrados = soloFavoritos
        ? filtradosPorTexto.filter(c => c.favorito)
        : filtradosPorTexto;

    const alternarFavorito = (id) => {
        setContactos(prev =>
            prev.map(c =>
                c.id === id ? { ...c, favorito: !c.favorito } : c
            )
        );
    };

    const confirmarEliminar = (contacto) => setContactoAEliminar(contacto);
    const eliminarContacto = () => {
        setContactos(prev => prev.filter(c => c.id !== contactoAEliminar.id));
        setContactoAEliminar(null);
    };

    const totalFavoritos = contactos.filter(c => c.favorito).length;
    const totalMostrados = contactosMostrados.length;

    return (
        <div style={{ border: "1px solid #ccc", padding: "1rem", borderRadius: "8px" }}>
            <h3>Lista de contactos</h3>
            <div>
                <input
                    type="text"
                    placeholder="Buscar por nombre o teléfono..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    style={{ padding: "0.5rem", width: "100%", marginBottom: "1rem" }}
                />
                <button onClick={() => setSoloFavoritos(!soloFavoritos)}>
                    {soloFavoritos ? "Mostrar todos" : "Mostrar solo favoritos"}
                </button>
                <p>Favoritos: {totalFavoritos} / {contactos.length} | Mostrados: {totalMostrados}</p>
            </div>
            {totalMostrados === 0 && (
                <Alerta tipo="info" titulo="Sin resultados">No se encontraron contactos</Alerta>
            )}
            <ul style={{ listStyle: "none", padding: 0 }}>
            {contactosMostrados.map(contacto => (
                <li key={contacto.id} style={{ marginBottom: "0.75rem", borderBottom: "1px solid #eee", padding: "0.5rem" }}>
                    <strong>{contacto.nombre}</strong> - {contacto.telefono}
                    <span onClick={() => alternarFavorito(contacto.id)} style={{ cursor: "pointer", marginLeft: "1rem" }}>
                        {contacto.favorito ? "★" : "☆"}
                    </span>
                    <BotonAccion texto="Eliminar" variante="peligro" onClick={() => confirmarEliminar(contacto)} />
                </li>
            ))}
            </ul>
            <Modal titulo="Confirmar eliminación" abierto={contactoAEliminar !== null}>
                <p>¿Estás seguro de eliminar a {contactoAEliminar?.nombre}?</p>
                <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
                    <BotonAccion texto="Cancelar" variante="secundario" onClick={() => setContactoAEliminar(null)} />
                    <BotonAccion texto="Eliminar" variante="peligro" onClick={eliminarContacto} />
                </div>
            </Modal>
        </div>
    );
}
export default ListaContactos;