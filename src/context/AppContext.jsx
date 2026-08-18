import { createContext, useContext, useEffect, useReducer } from 'react'

export const CATEGORIAS_GASTO = ['Necesidades', 'Deseos', 'Ahorro', 'Otros']

export const TEMAS = ['Ahorro', 'Inversiones', 'Créditos', 'Impuestos', 'Emprender']

export const COURSES = [
  {
    id: 'presupuesto-basico',
    titulo: 'Cómo hacer tu primer presupuesto',
    resumen: 'Reparte tus ingresos en necesidades, deseos y ahorro (regla 50/30/20).',
    nivel: 'Básico',
    minutos: 10,
    tema: 'Ahorro',
  },
  {
    id: 'ahorro-inteligente',
    titulo: 'Ahorro inteligente',
    resumen: 'Automatiza tu ahorro antes de gastar, no con lo que sobra.',
    nivel: 'Básico',
    minutos: 15,
    tema: 'Ahorro',
  },
  {
    id: 'uso-tarjeta-credito',
    titulo: 'Tarjetas de crédito: úsalas a tu favor',
    resumen: 'Cómo evitar pagar solo el mínimo y por qué eso te cuesta más a largo plazo.',
    nivel: 'Intermedio',
    minutos: 12,
    tema: 'Créditos',
  },
  {
    id: 'fondo-emergencia',
    titulo: 'Fondo de emergencia',
    resumen: 'Por qué necesitas ahorrar entre 3 y 6 meses de gastos antes de invertir.',
    nivel: 'Básico',
    minutos: 8,
    tema: 'Ahorro',
  },
  {
    id: 'historial-crediticio',
    titulo: 'Cómo funciona tu historial crediticio',
    resumen: 'Qué mira un banco antes de darte un préstamo y cómo mejorar tu puntaje.',
    nivel: 'Intermedio',
    minutos: 10,
    tema: 'Créditos',
  },
  {
    id: 'primeros-pasos-inversion',
    titulo: 'Primeros pasos en inversión',
    resumen: 'Conceptos básicos antes de invertir tu primer colón: riesgo, rentabilidad y plazo.',
    nivel: 'Intermedio',
    minutos: 14,
    tema: 'Inversiones',
  },
  {
    id: 'impuestos-basico',
    titulo: 'Impuestos que todo joven debe conocer',
    resumen: 'IVA, renta y qué significa estar al día con Hacienda si trabajas o emprendes.',
    nivel: 'Básico',
    minutos: 9,
    tema: 'Impuestos',
  },
  {
    id: 'emprender-sin-deudas',
    titulo: 'Emprender sin ahogarte en deudas',
    resumen: 'Cómo separar las finanzas personales de las de tu emprendimiento desde el día uno.',
    nivel: 'Intermedio',
    minutos: 13,
    tema: 'Emprender',
  },
]

export const PREGUNTAS_FAQ = [
  {
    id: 'faq-1',
    pregunta: '¿Cómo hago un presupuesto?',
    respuesta:
      'Suma tus ingresos del mes y repártelos en tres partes: 50% necesidades (alquiler, comida, transporte), 30% deseos (salidas, compras) y 20% ahorro o pago de deudas. Regístralo en la sección Presupuesto para ver en qué se te va el dinero.',
  },
  {
    id: 'faq-2',
    pregunta: '¿Cómo salgo de deudas más rápido?',
    respuesta:
      'Ordena tus deudas de menor a mayor tasa de interés o de menor a mayor saldo, paga el mínimo de todas y destina cualquier dinero extra a una sola deuda a la vez hasta liquidarla. Evita adquirir nuevas deudas mientras tanto.',
  },
  {
    id: 'faq-3',
    pregunta: '¿Dónde puedo invertir si soy principiante?',
    respuesta:
      'Antes de invertir, ten un fondo de emergencia de 3 a 6 meses de gastos. Luego investiga opciones reguladas en Costa Rica como fondos de inversión o cuentas de ahorro con rendimiento, y evita promesas de ganancias garantizadas.',
  },
  {
    id: 'faq-4',
    pregunta: '¿Qué es el historial crediticio y por qué importa?',
    respuesta:
      'Es el registro de cómo has pagado tus créditos. Pagar a tiempo lo mejora; atrasarte lo deteriora y puede limitarte el acceso a préstamos, vivienda o incluso empleo. Revísalo periódicamente y nunca dejes pasar una fecha de pago.',
  },
]

const initialState = {
  perfil: null, // { ingresoMensual, puntaje (0-100), nivel: 'Buena' | 'Regular' | 'En riesgo' }
  transacciones: [], // { id, tipo: 'ingreso' | 'gasto', monto, categoria, descripcion, fecha }
  metas: [], // { id, nombre, montoObjetivo, montoActual }
  alertas: [], // { id, descripcion, monto, fecha, pagado }
  cursosCompletados: [], // course ids
  deudas: [], // { id, nombre, saldo, pagoMinimo }
  presupuestos: {}, // { [categoria]: montoLimite }
  retos: [
    { id: 'reto-registrar', titulo: 'Registra tus gastos 3 días seguidos', puntos: 30, meta: 3 },
  ],
}

function loadState(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey)
    if (!raw) return initialState
    return { ...initialState, ...JSON.parse(raw) }
  } catch {
    return initialState
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_PERFIL':
      return { ...state, perfil: action.payload }
    case 'UPDATE_INGRESO':
      return { ...state, perfil: { ...state.perfil, ingresoMensual: action.payload } }
    case 'ADD_TRANSACCION':
      return { ...state, transacciones: [action.payload, ...state.transacciones] }
    case 'DELETE_TRANSACCION':
      return {
        ...state,
        transacciones: state.transacciones.filter((t) => t.id !== action.payload),
      }
    case 'ADD_META':
      return { ...state, metas: [...state.metas, action.payload] }
    case 'APORTAR_META':
      return {
        ...state,
        metas: state.metas.map((m) =>
          m.id === action.payload.id
            ? { ...m, montoActual: m.montoActual + action.payload.monto }
            : m
        ),
      }
    case 'DELETE_META':
      return { ...state, metas: state.metas.filter((m) => m.id !== action.payload) }
    case 'ADD_ALERTA':
      return { ...state, alertas: [...state.alertas, action.payload] }
    case 'TOGGLE_ALERTA':
      return {
        ...state,
        alertas: state.alertas.map((a) =>
          a.id === action.payload ? { ...a, pagado: !a.pagado } : a
        ),
      }
    case 'DELETE_ALERTA':
      return { ...state, alertas: state.alertas.filter((a) => a.id !== action.payload) }
    case 'TOGGLE_CURSO':
      return {
        ...state,
        cursosCompletados: state.cursosCompletados.includes(action.payload)
          ? state.cursosCompletados.filter((id) => id !== action.payload)
          : [...state.cursosCompletados, action.payload],
      }
    case 'ADD_DEUDA':
      return { ...state, deudas: [...state.deudas, action.payload] }
    case 'ABONAR_DEUDA':
      return {
        ...state,
        deudas: state.deudas.map((d) =>
          d.id === action.payload.id
            ? { ...d, saldo: Math.max(0, d.saldo - action.payload.monto) }
            : d
        ),
      }
    case 'DELETE_DEUDA':
      return { ...state, deudas: state.deudas.filter((d) => d.id !== action.payload) }
    case 'SET_PRESUPUESTO':
      return {
        ...state,
        presupuestos: { ...state.presupuestos, [action.payload.categoria]: action.payload.monto },
      }
    case 'RESET':
      return initialState
    default:
      return state
  }
}

const AppStateContext = createContext(null)
const AppDispatchContext = createContext(null)

export function AppProvider({ userId, children }) {
  const storageKey = `finup_state_${userId}`
  const [state, dispatch] = useReducer(reducer, storageKey, loadState)

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(state))
  }, [state, storageKey])

  return (
    <AppStateContext.Provider value={state}>
      <AppDispatchContext.Provider value={dispatch}>{children}</AppDispatchContext.Provider>
    </AppStateContext.Provider>
  )
}

export function useAppState() {
  const ctx = useContext(AppStateContext)
  if (!ctx) throw new Error('useAppState debe usarse dentro de AppProvider')
  return ctx
}

export function useAppDispatch() {
  const ctx = useContext(AppDispatchContext)
  if (!ctx) throw new Error('useAppDispatch debe usarse dentro de AppProvider')
  return ctx
}
