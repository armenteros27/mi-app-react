// src/context/NotasContext.jsx
import { createContext  } from 'react';



// ✅ Única declaración del contexto (exportada para que el hook pueda usarla)
export const NotasContext = createContext();

// const estadoInicial = {
//   notas: [
//     { id: "1", titulo: "Revisión de React", contenido: "Estudiar hooks y contexto", categoria: "estudio", fijada: true, fechaCreacion: new Date().toString() },
//     { id: "2", titulo: "Entregar informe", contenido: "Completar el informe mensual", categoria: "trabajo", fijada: true, fechaCreacion: new Date().toString() },
//     { id: "3", titulo: "Comprar regalo", contenido: "Recordar el cumpleaños", categoria: "personal", fijada: false, fechaCreacion: new Date().toString() },
//     { id: "4", titulo: "Ideas para portafolio", contenido: "Incluir proyecto de notas", categoria: "ideas", fijada: false, fechaCreacion: new Date().toString() },
//     { id: "5", titulo: "Curso de TypeScript", contenido: "Ver módulos avanzados", categoria: "estudio", fijada: false, fechaCreacion: new Date().toString() }
//   ],
//   filtroCategoria: "todas",
//   busqueda: ""
// };

// function notasReducer(state, action) {
//   switch (action.type) {
//     case "AGREGAR_NOTA":
//       return { ...state, notas: [...state.notas, action.payload] };
//     case "ELIMINAR_NOTA":
//       return { ...state, notas: state.notas.filter(n => n.id !== action.payload) };
//     case "EDITAR_NOTA":
//       return { ...state, notas: state.notas.map(n => n.id === action.payload.id ? { ...n, ...action.payload.datos } : n) };
//     case "TOGGLE_FIJADA":
//       return { ...state, notas: state.notas.map(n => n.id === action.payload ? { ...n, fijada: !n.fijada } : n) };
//     case "CAMBIAR_FILTRO":
//       return { ...state, filtroCategoria: action.payload };
//     case "CAMBIAR_BUSQUEDA":
//       return { ...state, busqueda: action.payload };
//     default:
//       return state;
//   }
// }

// export function NotasProvider({ children }) {
//   const [notasGuardadas, setNotasGuardadas] = useLocalStorage("notas-app", estadoInicial);
//   const [state, dispatch] = useReducer(notasReducer, notasGuardadas);

//   useEffect(() => {
//     setNotasGuardadas(state);
//   }, [state, setNotasGuardadas]);

//   const agregarNota = (nota) => dispatch({ type: "AGREGAR_NOTA", payload: nota });
//   const eliminarNota = (id) => dispatch({ type: "ELIMINAR_NOTA", payload: id });
//   const editarNota = (id, datos) => dispatch({ type: "EDITAR_NOTA", payload: { id, datos } });
//   const toggleFijada = (id) => dispatch({ type: "TOGGLE_FIJADA", payload: id });
//   const cambiarFiltro = (categoria) => dispatch({ type: "CAMBIAR_FILTRO", payload: categoria });
//   const cambiarBusqueda = (texto) => dispatch({ type: "CAMBIAR_BUSQUEDA", payload: texto });

//   const value = { state, agregarNota, eliminarNota, editarNota, toggleFijada, cambiarFiltro, cambiarBusqueda };

//   return <NotasContext.Provider value={value}>{children}</NotasContext.Provider>;
  
// }
// export function useNotas() {
//   const context = useContext(NotasContext);
//   if (!context) throw new Error('useNotas debe usarse dentro de NotasProvider');
//   return context;
// } 