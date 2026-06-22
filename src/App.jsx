import { BrowserRouter, Routes, Route } from "react-router-dom";
import { NotasProvider } from "./context/NotasProvider";
import Layout from "./components/Layout";
import Inicio from "./pages/Inicio";
import Notas from "./pages/Notas";
import NuevaNota from "./pages/NuevaNota";
import NoEncontrada from "./pages/NoEncontrada";
import DetalleNota from "./pages/DetalleNota";
import EditarNota from "./pages/EditarNota";

function App() {
  return (
    <NotasProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Inicio />} />
            <Route path="/notas" element={<Notas />} />
            <Route path="/notas/nueva" element={<NuevaNota />} />
            <Route path="*" element={<NoEncontrada />} />
            <Route path="/notas/:id" element={<DetalleNota />} />
            <Route path="/notas/:id/editar" element={<EditarNota />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </NotasProvider>
  );
}
export default App;