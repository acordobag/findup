import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch } from '../context/AppContext'
import { useAuth } from '../context/AuthContext'

const PREGUNTAS = [
  {
    texto: '¿Qué porcentaje de tus ingresos mensuales se destina al pago de deudas?',
    opciones: ['0% a 20%', '21% a 40%', 'Más de 40%'],
  },
  {
    texto: '¿Con qué frecuencia pagas tus tarjetas o préstamos después de la fecha límite?',
    opciones: ['Nunca', 'A veces', 'Frecuentemente'],
  },
  {
    texto: '¿Llevas un registro de tus ingresos y gastos mensuales?',
    opciones: ['Sí, siempre', 'A veces', 'No'],
  },
  {
    texto: '¿Tienes un fondo de ahorro para emergencias?',
    opciones: ['Sí, cubre varios meses', 'Un poco', 'No tengo'],
  },
  {
    texto: '¿Pides dinero prestado o usas crédito para cubrir gastos básicos?',
    opciones: ['Nunca', 'Algunas veces', 'Frecuentemente'],
  },
]

export default function Onboarding() {
  const [paso, setPaso] = useState(0)
  const [ingresoMensual, setIngresoMensual] = useState('')
  const [respuestas, setRespuestas] = useState(Array(PREGUNTAS.length).fill(null))
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { cuentaActual } = useAuth()

  const totalPasos = PREGUNTAS.length + 1

  function responder(opcionIndex) {
    const copia = [...respuestas]
    copia[paso - 1] = opcionIndex
    setRespuestas(copia)
    if (paso < PREGUNTAS.length) {
      setPaso(paso + 1)
    } else {
      finalizar(copia)
    }
  }

  function finalizar(respuestasFinales) {
    // cada respuesta: 0 = mejor hábito, 2 = peor hábito -> puntos 20 a 0
    const puntaje = respuestasFinales.reduce((acc, r) => acc + (2 - r) * 10, 0)
    const nivel = puntaje >= 70 ? 'Buena' : puntaje >= 40 ? 'Regular' : 'En riesgo'
    dispatch({
      type: 'SET_PERFIL',
      payload: {
        ingresoMensual: Number(ingresoMensual) || 0,
        puntaje,
        nivel,
      },
    })
    navigate('/')
  }

  return (
    <div className="screen onboarding">
      <div className="onboarding-header">
        <h1>FinUp</h1>
        <p>
          ¡Bienvenido{cuentaActual?.nombre ? `, ${cuentaActual.nombre}` : ''}! Hagamos tu test
          financiero.
        </p>
        <div className="progress-bar">
          <div className="progress-bar-fill" style={{ width: `${(paso / totalPasos) * 100}%` }} />
        </div>
      </div>

      {paso === 0 && (
        <div className="card onboarding-step">
          <h2>Antes de empezar</h2>
          <label>
            Ingreso mensual aproximado (₡)
            <input
              type="number"
              min="0"
              value={ingresoMensual}
              onChange={(e) => setIngresoMensual(e.target.value)}
              placeholder="Ej: 400000"
            />
          </label>
          <button className="btn-primary" onClick={() => setPaso(1)} disabled={!ingresoMensual}>
            Comenzar test financiero
          </button>
        </div>
      )}

      {paso > 0 && paso <= PREGUNTAS.length && (
        <div className="card onboarding-step">
          <span className="pill">
            Pregunta {paso} de {PREGUNTAS.length}
          </span>
          <h2>{PREGUNTAS[paso - 1].texto}</h2>
          <div className="opciones">
            {PREGUNTAS[paso - 1].opciones.map((op, i) => (
              <button key={op} className="opcion-btn" onClick={() => responder(i)}>
                {op}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
