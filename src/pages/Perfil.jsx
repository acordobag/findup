import { Link, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppState } from '../context/AppContext'
import { useAuth } from '../context/AuthContext'
import { calcPuntos, calcNivelGamificacion } from '../utils/gamification'
import { formatColones, formatFecha } from '../utils/format'

export default function Perfil() {
  const state = useAppState()
  const { perfil, alertas, cursosCompletados, deudas } = state
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { cuentaActual, cerrarSesion } = useAuth()

  const puntos = calcPuntos(state)
  const nivelGamif = calcNivelGamificacion(puntos)
  const totalDeuda = deudas.reduce((sum, d) => sum + d.saldo, 0)

  const proximasAlertas = [...alertas]
    .filter((a) => !a.pagado)
    .sort((a, b) => new Date(a.fecha) - new Date(b.fecha))

  function reiniciarTest() {
    if (confirm('Esto borrará tu test financiero y tendrás que repetirlo. ¿Continuar?')) {
      dispatch({ type: 'SET_PERFIL', payload: null })
      navigate('/onboarding')
    }
  }

  function borrarTodo() {
    if (confirm('Esto borrará todos tus datos de FinUp (transacciones, metas, deudas, etc). ¿Continuar?')) {
      dispatch({ type: 'RESET' })
      navigate('/onboarding')
    }
  }

  return (
    <div className="screen">
      <h1>Perfil</h1>

      <div className="card perfil-card">
        <div className="avatar">{cuentaActual.nombre.charAt(0).toUpperCase()}</div>
        <div>
          <p className="meta-nombre">{cuentaActual.nombre}</p>
          <p className="muted small">{cuentaActual.email}</p>
          <p className="muted small">Ingreso mensual: {formatColones(perfil.ingresoMensual)}</p>
        </div>
      </div>

      <div className="grid-2">
        <div className="card stat-card">
          <p className="muted small">Salud financiera</p>
          <p className="stat-value">{perfil.puntaje}/100</p>
          <p className="muted small">{perfil.nivel}</p>
        </div>
        <div className="card stat-card">
          <p className="muted small">Gamificación</p>
          <p className="stat-value">{puntos} pts</p>
          <p className="muted small">Nivel {nivelGamif} · {cursosCompletados.length} cursos</p>
        </div>
      </div>

      <div className="section-row">
        <h3>Mis deudas</h3>
        <Link to="/deudas" className="link-sm">
          Ver todas
        </Link>
      </div>
      <Link to="/deudas" className="card deuda-preview">
        <span>Saldo pendiente</span>
        <span className={totalDeuda > 0 ? 'monto-gasto' : 'texto-positivo'}>
          {formatColones(totalDeuda)}
        </span>
      </Link>

      <div className="section-row">
        <h3>Próximos pagos</h3>
      </div>
      <div className="card">
        {proximasAlertas.length === 0 && (
          <p className="muted">No tienes recordatorios pendientes. Agrega uno desde el botón +.</p>
        )}
        <ul className="lista-movimientos">
          {proximasAlertas.map((a) => (
            <li key={a.id}>
              <span>
                {a.descripcion} · {formatFecha(a.fecha)}
              </span>
              <div className="alerta-acciones">
                <span className="monto-gasto">{formatColones(a.monto)}</span>
                <button
                  className="btn-secondary btn-sm"
                  onClick={() => dispatch({ type: 'TOGGLE_ALERTA', payload: a.id })}
                >
                  Marcar pagado
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="section-row">
        <h3>Próximamente</h3>
      </div>
      <div className="card proximamente-card">
        <p>🤖 Asistente IA — respuestas personalizadas por chat.</p>
      </div>
      <div className="card proximamente-card">
        <p>🏦 Conexión con bancos (BCR, BAC, Popular) vía Open Banking.</p>
      </div>

      <div className="section-row">
        <h3>Cuenta</h3>
      </div>
      <button className="btn-secondary" onClick={reiniciarTest}>
        Repetir test financiero
      </button>
      <button className="btn-danger" onClick={borrarTodo}>
        Borrar todos mis datos
      </button>
      <button className="btn-secondary" onClick={cerrarSesion}>
        Cerrar sesión
      </button>
    </div>
  )
}
