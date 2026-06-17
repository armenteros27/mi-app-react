import { useState } from "react";
import Acordeon from "./components/Acordeon";
import Alerta from "./components/Alerta.jsx";
import Modal from "./components/Modal.jsx";
import BotonAccion from "./components/BotonAccion.jsx";
import Contador from "./components/Contador";
import ListaContactos from "./components/ListaContactos";
import FormularioEventos from "./components/FormularioEventos";


function App() {
  

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Laboratorio 3 </h1>

      <Acordeon titulo="Ejercicio 1 - Alertas y Acordeón" inicialmenteAbierto={true}>
        <Alerta tipo="exito" titulo="Éxito">Operación completada correctamente.</Alerta>
        <Alerta tipo="advertencia" titulo="Advertencia">Revisa tus datos antes de continuar.</Alerta>
        <Alerta tipo="error" titulo="Error">Ocurrió un problema.</Alerta>
        <Alerta tipo="info" titulo="Información">El sistema se actualizará esta noche.</Alerta>
      </Acordeon>

      <Acordeon titulo="Ejercicio 2 - Modal, Botón y Contador">
        <Contador />
      </Acordeon>

      <Acordeon titulo="Ejercicio 3 - Lista de contactos">
        <ListaContactos />
      </Acordeon>

      <Acordeon titulo="Ejercicio 4 - Formulario de evento">
        <FormularioEventos />
      </Acordeon>
    </div>
  );
}

export default App;