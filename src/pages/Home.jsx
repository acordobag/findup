import { Link } from 'react-router-dom'
import { useAppState } from '../context/AppContext'
import { useAuth } from '../context/AuthContext'
import ProgressRing from '../components/ProgressRing'
import { formatColones, esMesActual } from '../utils/format'
import { getConsejo } from '../utils/consejos'

export default function Home() {
  const state = useAppState()
  const { perfil, transacciones, metas, retos, deudas } = state
  const { cuentaActual } = useAuth()

  const transaccionesMes = transacciones.filter((t) => esMesActual(t.fecha))
  const ingresosMes = transaccionesMes
    .filter((t) => t.tipo === 'ingreso')
    .reduce((sum, t) => sum + t.monto, 0)
  const gastosMes = transaccionesMes
    .filter((t) => t.tipo === 'gasto')
    .reduce((sum, t) => sum + t.monto, 0)

  const metaDestacada = metas.find((m) => m.montoActual < m.montoObjetivo) || metas[0]
  const reto = retos[0]
  const registrosSeguidos = new Set(transacciones.map((t) => t.fecha.slice(0, 10))).size
  const retoProgreso = reto ? Math.min(registrosSeguidos, reto.meta) : 0
  const totalDeuda = deudas.reduce((sum, d) => sum + d.saldo, 0)
  const consejo = getConsejo(state, ingresosMes, gastosMes)

  const ringColor =
    perfil.nivel === 'Buena'
      ? 'var(--color-secondary)'
      : perfil.nivel === 'Regular'
        ? 'var(--color-accent)'
        : 'var(--color-danger)'

  return (
    <div className="screen">
      <header className="home-header">
        <div>
          <p className="muted">¡Hola, {cuentaActual.nombre}! 👋</p>
          <h1>Este es tu progreso financiero</h1>
        </div>
      </header>

      <div className="card salud-card">
        <div>
          <p className="muted">Tu salud financiera</p>
          <p className="salud-nivel">{perfil.nivel}</p>
          <p className="muted small">
            {perfil.nivel === 'Buena'
              ? 'Sigue así, vas por buen camino.'
              : perfil.nivel === 'Regular'
                ? 'Puedes mejorar con pequeños cambios.'
                : 'Hay señales de alerta, revisemos tus hábitos.'}
          </p>
        </div>
        <ProgressRing value={perfil.puntaje} color={ringColor} />
      </div>

      <div className="card consejo-card">
        <p className="muted small">Consejo (basado en tus datos, no es IA)</p>
        <p>{consejo}</p>
      </div>

      <div className="section-row">
        <h3>Resumen de hoy</h3>
        <Link to="/presupuesto" className="link-sm">
          Ver todo
        </Link>
      </div>
      <div className="grid-2">
        <div className="card stat-card">
          <p className="muted small">Ingresos</p>
          <p className="stat-value">{formatColones(ingresosMes)}</p>
          <p className="muted small">Este mes</p>
        </div>
        <div className="card stat-card">
          <p className="muted small">Gastos</p>
          <p className="stat-value">{formatColones(gastosMes)}</p>
          <p className="muted small">Este mes</p>
        </div>
      </div>

      {totalDeuda > 0 && (
        <>
          <div className="section-row">
            <h3>Deudas</h3>
            <Link to="/deudas" className="link-sm">
              Ver todas
            </Link>
          </div>
          <Link to="/deudas" className="card deuda-preview">
            <span>Saldo total pendiente</span>
            <span className="monto-gasto">{formatColones(totalDeuda)}</span>
          </Link>
        </>
      )}

      <div className="section-row">
        <h3>Metas</h3>
        <Link to="/metas" className="link-sm">
          Ver todas
        </Link>
      </div>
      {metaDestacada ? (
        <Link to="/metas" className="card meta-preview">
          <div className="meta-icon">🎯</div>
          <div className="meta-preview-info">
            <p className="meta-nombre">{metaDestacada.nombre}</p>
            <div className="progress-bar">
              <div
                className="progress-bar-fill"
                style={{
                  width: `${Math.min(100, (metaDestacada.montoActual / metaDestacada.montoObjetivo) * 100)}%`,
                }}
              />
            </div>
            <p className="muted small">
              {formatColones(metaDestacada.montoActual)} / {formatColones(metaDestacada.montoObjetivo)}
            </p>
          </div>
        </Link>
      ) : (
        <Link to="/metas" className="card meta-preview empty">
          Aún no tienes metas. Crea la primera →
        </Link>
      )}

      <div className="section-row">
        <h3>Reto activo</h3>
      </div>
      {reto && (
        <div className="card reto-card">
          <div>
            <p className="reto-titulo">🔥 {reto.titulo}</p>
            <p className="muted small">
              Día {retoProgreso} de {reto.meta}
            </p>
          </div>
          <span className="pill accent">+{reto.puntos} pts</span>
        </div>
      )}
    </div>
  )
}
