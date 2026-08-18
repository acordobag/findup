import { useState } from 'react'
import { useAppDispatch, useAppState, COURSES, TEMAS, PREGUNTAS_FAQ } from '../context/AppContext'

const TABS = ['Cursos', 'Simulador', 'Preguntas frecuentes']

export default function Aprender() {
  const [tab, setTab] = useState('Cursos')
  const [temaActivo, setTemaActivo] = useState(null)
  const { cursosCompletados } = useAppState()
  const dispatch = useAppDispatch()

  const cursosFiltrados = temaActivo ? COURSES.filter((c) => c.tema === temaActivo) : COURSES

  return (
    <div className="screen">
      <h1>Aprender</h1>
      <p className="muted">Capacítate a tu ritmo</p>

      <div className="tabs">
        {TABS.map((t) => (
          <button
            key={t}
            className={'tab-btn' + (tab === t ? ' active' : '')}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'Cursos' && (
        <>
          <div className="chip-row">
            <button
              className={'chip' + (temaActivo === null ? ' active' : '')}
              onClick={() => setTemaActivo(null)}
            >
              Todos
            </button>
            {TEMAS.map((tema) => (
              <button
                key={tema}
                className={'chip' + (temaActivo === tema ? ' active' : '')}
                onClick={() => setTemaActivo(tema)}
              >
                {tema}
              </button>
            ))}
          </div>

          <div className="lista-cursos">
            {cursosFiltrados.map((curso) => {
              const completado = cursosCompletados.includes(curso.id)
              return (
                <div key={curso.id} className="card curso-card">
                  <div className="curso-info">
                    <p className="curso-titulo">{curso.titulo}</p>
                    <p className="muted small">{curso.resumen}</p>
                    <div className="curso-meta">
                      <span className="pill">{curso.nivel}</span>
                      <span className="muted small">⏱ {curso.minutos} min</span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-bar-fill"
                        style={{ width: completado ? '100%' : '0%' }}
                      />
                    </div>
                  </div>
                  <button
                    className={completado ? 'btn-secondary' : 'btn-primary'}
                    onClick={() => dispatch({ type: 'TOGGLE_CURSO', payload: curso.id })}
                  >
                    {completado ? 'Completado ✓' : 'Marcar hecho'}
                  </button>
                </div>
              )
            })}
          </div>
        </>
      )}

      {tab === 'Simulador' && <Simulador />}

      {tab === 'Preguntas frecuentes' && (
        <div className="lista-faq">
          {PREGUNTAS_FAQ.map((faq) => (
            <details key={faq.id} className="card faq-item">
              <summary>{faq.pregunta}</summary>
              <p className="muted">{faq.respuesta}</p>
            </details>
          ))}
        </div>
      )}
    </div>
  )
}

const ESCENARIO = {
  titulo: 'Primer trabajo',
  descripcion: 'Mes 1 de 12 · Recibiste tu primer salario.',
  montoInicial: 350000,
  opciones: [
    { id: 'ahorrar', texto: 'Ahorrar', monto: -70000, efectoSalud: 8 },
    { id: 'salir', texto: 'Salir con amigos', monto: -40000, efectoSalud: -3 },
    { id: 'ropa', texto: 'Comprar ropa', monto: -60000, efectoSalud: -4 },
    { id: 'invertir', texto: 'Invertir', monto: -50000, efectoSalud: 6 },
  ],
}

function Simulador() {
  const [seleccion, setSeleccion] = useState(new Set())
  const [resultado, setResultado] = useState(null)

  function toggleOpcion(id) {
    const copia = new Set(seleccion)
    copia.has(id) ? copia.delete(id) : copia.add(id)
    setSeleccion(copia)
  }

  function verResultados() {
    const elegidas = ESCENARIO.opciones.filter((o) => seleccion.has(o.id))
    const gastoTotal = elegidas.reduce((sum, o) => sum + Math.abs(o.monto), 0)
    const efectoSalud = elegidas.reduce((sum, o) => sum + o.efectoSalud, 0)
    const restante = ESCENARIO.montoInicial - gastoTotal
    setResultado({ gastoTotal, efectoSalud, restante })
  }

  return (
    <div className="card simulador-card">
      <p className="muted small">Decisiones que construyen tu futuro</p>
      <h3>Escenario: {ESCENARIO.titulo}</h3>
      <p className="muted small">{ESCENARIO.descripcion}</p>
      <p className="stat-value">₡{ESCENARIO.montoInicial.toLocaleString('es-CR')}</p>

      <p className="muted small">¿Qué harás este mes? (elige una o más)</p>
      <div className="opciones-simulador">
        {ESCENARIO.opciones.map((o) => (
          <label key={o.id} className={'opcion-check' + (seleccion.has(o.id) ? ' active' : '')}>
            <input
              type="checkbox"
              checked={seleccion.has(o.id)}
              onChange={() => toggleOpcion(o.id)}
            />
            {o.texto}
            <span className="muted small">-₡{Math.abs(o.monto).toLocaleString('es-CR')}</span>
          </label>
        ))}
      </div>

      <button className="btn-primary" onClick={verResultados} disabled={seleccion.size === 0}>
        Ver resultados
      </button>

      {resultado && (
        <div className="resultado-simulador">
          <p>
            Te quedan <strong>₡{resultado.restante.toLocaleString('es-CR')}</strong> de tu
            salario.
          </p>
          <p className={resultado.efectoSalud >= 0 ? 'texto-positivo' : 'texto-negativo'}>
            {resultado.efectoSalud >= 0
              ? `Tus decisiones suman +${resultado.efectoSalud} a tu salud financiera.`
              : `Tus decisiones restan ${resultado.efectoSalud} a tu salud financiera.`}
          </p>
        </div>
      )}
    </div>
  )
}
