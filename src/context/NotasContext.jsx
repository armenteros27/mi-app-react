import { createContext, useContext, useReducer, useEffect } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

// Estado inicial con notas de ejemplo
const notasIniciales = [
  {
    id: "1",
    titulo: "Revisión de React",
    contenido: "Estudiar los hooks y el contexto global. Hacer ejercicios prácticos.",
    categoria: "estudio",
    fijada: true,
    fechaCreacion: new Date(2026, 5, 10).toString(),
  },
  {
    id: "2",
    titulo: "Entregar informe",
    contenido: "Completar el informe mensual antes del viernes.",
    categoria: "trabajo",
    fijada: true,
    fechaCreacion: new Date(2026, 5, 12).toString(),
  },
  {
    id: "3",
    titulo: "Comprar regalo",
    contenido: "Recordar el cumpleaños de mamá.",
    categoria: "personal",
    fijada: false,
    fechaCreacion: new Date(2026, 5, 13).toString(),
  },
  {
    id: "4",
    titulo: "Ideas para el portafolio",
    contenido: "Incluir proyecto de notas y otro de clima.",
    categoria: "ideas",
    fijada: false,
    fechaCreacion: new Date(2026, 5, 14).toString(),
  },
  {
    id: "5",
    titulo: "Curso de TypeScript",
    contenido: "Ver módulos avanzados y tipos genéricos.",
    categoria: "estudio",
    fijada: false,
    fechaCreacion: new Date(2026, 5, 15).toString(),
  },
];

const estadoInicial = {
  notas: notasIniciales,
  filtroCategoria: "todas",
  busqueda: "",
};

// Reducer con acciones
function notasReducer(state, action) {
  switch (action.type) {
    case "AGREGAR_NOTA":
      return { ...state, notas: [...state.notas, action.payload] };
    case "ELIMINAR_NOTA":
      return {
        ...state,
        notas: state.notas.filter((n) => n.id !== action.payload),
      };
    case "EDITAR_NOTA":
      return {
        ...state,
        notas: state.notas.map((n) =>
          n.id === action.payload.id ? { ...n, ...action.payload.datos } : n
        ),
      };
    case "TOGGLE_FIJADA":
      return {
        ...state,
        notas: state.notas.map((n) =>
          n.id === action.payload ? { ...n, fijada: !n.fijada } : n
        ),
      };
    case "CAMBIAR_FILTRO":
      return { ...state, filtroCategoria: action.payload };
    case "CAMBIAR_BUSQUEDA":
      return { ...state, busqueda: action.payload };
    default:
      return state;
  }
}

// Crear contexto
const NotasContext = createContext();

// Provider
export function NotasProvider({ children }) {
  const [notasGuardadas, setNotasGuardadas] = useLocalStorage("notas-app", estadoInicial);
  const [state, dispatch] = useReducer(notasReducer, notasGuardadas);

  // Sincronizar con localStorage cuando cambie el estado
  useEffect(() => {
    setNotasGuardadas(state);
  }, [state, setNotasGuardadas]);

  // Funciones de acción (encapsulan dispatch)
  const agregarNota = (nota) => dispatch({ type: "AGREGAR_NOTA", payload: nota });
  const eliminarNota = (id) => dispatch({ type: "ELIMINAR_NOTA", payload: id });
  const editarNota = (id, datos) => dispatch({ type: "EDITAR_NOTA", payload: { id, datos } });
  const toggleFijada = (id) => dispatch({ type: "TOGGLE_FIJADA", payload: id });
  const cambiarFiltro = (categoria) => dispatch({ type: "CAMBIAR_FILTRO", payload: categoria });
  const cambiarBusqueda = (texto) => dispatch({ type: "CAMBIAR_BUSQUEDA", payload: texto });

  const value = {
    state,
    agregarNota,
    eliminarNota,
    editarNota,
    toggleFijada,
    cambiarFiltro,
    cambiarBusqueda,
  };

  return <NotasContext.Provider value={value}>{children}</NotasContext.Provider>;
}

// Hook personalizado
export function useNotas() {
  const context = useContext(NotasContext);
  if (context === undefined) {
    throw new Error("useNotas debe usarse dentro de NotasProvider");
  }
  return context;
}