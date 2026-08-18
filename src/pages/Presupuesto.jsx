import { useState } from 'react'
import { useAppDispatch, useAppState, CATEGORIAS_GASTO } from '../context/AppContext'
import DonutChart from '../components/DonutChart'
import { formatColones, esMesActual } from '../utils/format'

function claveMes(fechaIso) {
  const f = new Date(fechaIso)
  return `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, '0')}`
}

function nombreMes(clave) {
  const [anio, mes] = clave.split('-')
  const fecha = new Date(Number(anio), Number(mes) - 1, 1)
  return fecha.toLocaleDateString('es-CR', { month: 'long', year: 'numeric' })
}

export default function Presupuesto() {
  const { perfil, transacciones, presupuestos } = useAppState()
  const dispatch = useAppDispatch()
  const [edicion, setEdicion] = useState(presupuestos)

  const gastosMes = transacciones.filter((t) => t.tipo === 'gasto' && esMesActual(t.fecha))
  const totalGastos = gastosMes.reduce((sum, t) => sum + t.monto, 0)

  const data = CATEGORIAS_GASTO.map((cat) => ({
    label: cat,
    value: gastosMes.filter((t) => t.categoria === cat).reduce((sum, t) => sum + t.monto, 0),
  }))

  const usoPresupuesto = perfil.ingresoMensual > 0 ? (totalGastos / perfil.ingresoMensual) * 100 : 0

  function guardarLimites(e) {
    e.preventDefault()
    CATEGORIAS_GASTO.forEach((cat) => {
      dispatch({
        type: 'SET_PRESUPUESTO',
        payload: { categoria: cat, monto: Number(edicion[cat]) || 0 },
      })
    })
  }

  const historial = {}
  transacciones.forEach((t) => {
    const clave = claveMes(t.fecha)
    if (!historial[clave]) historial[clave] = { ingresos: 0, gastos: 0 }
    historial[clave][t.tipo === 'ingreso' ? 'ingresos' : 'gastos'] += t.monto
  })
  const mesesOrdenados = Object.keys(historial).sort().reverse().slice(0, 4)

  return (
    <div className="screen">
      <h1>Presupuesto</h1>
      <p className="muted">Mes actual</p>

      <div className="card">
        <p className="muted small">Gastos del mes</p>
        <p className="stat-value large">{formatColones(totalGastos)}</p>
        <p className="muted small">de {formatColones(perfil.ingresoMensual)} de ingreso mensual</p>
        <div className="progress-bar">
          <div
            className="progress-bar-fill"
            style={{ width: `${Math.min(100, usoPresupuesto)}%` }}
          />
        </div>
        <p className="muted small">Llevas un {Math.round(usoPresupuesto)}% de tu presupuesto mensual</p>
      </div>

      <div className="card">
        <h3>Categorías</h3>
        {totalGastos > 0 ? (
          <DonutChart data={data} />
        ) : (
          <p className="muted">Registra tus gastos desde el botón + para ver tu desglose.</p>
        )}
      </div>

      <div className="section-row">
        <h3>Define tu presupuesto por categoría</h3>
      </div>
      <form className="card form-vertical" onSubmit={guardarLimites}>
        {CATEGORIAS_GASTO.map((cat) => {
          const gastado = data.find((d) => d.label === cat)?.value || 0
          const limite = Number(edicion[cat]) || 0
          const porcentaje = limite > 0 ? Math.min(100, (gastado / limite) * 100) : 0
          const excedido = limite > 0 && gastado > limite
          return (
            <div key={cat} className="presupuesto-categoria">
              <div className="form-inline-row">
                <label className="label-inline">{cat}</label>
                <input
                  type="number"
                  min="0"
                  placeholder="Límite ₡"
                  value={edicion[cat] ?? ''}
                  onChange={(e) => setEdicion({ ...edicion, [cat]: e.target.value })}
                />
              </div>
              {limite > 0 && (
                <>
                  <div className="progress-bar">
                    <div
                      className="progress-bar-fill"
                      style={{
                        width: `${porcentaje}%`,
                        background: excedido ? 'var(--color-danger)' : undefined,
                      }}
                    />
                  </div>
                  <p className={'muted small' + (excedido ? ' texto-negativo' : '')}>
                    {formatColones(gastado)} / {formatColones(limite)}
                    {excedido ? ' — excediste el límite' : ''}
                  </p>
                </>
              )}
            </div>
          )
        })}
        <button className="btn-primary" type="submit">
          Guardar presupuesto
        </button>
      </form>

      <div className="section-row">
        <h3>Movimientos del mes</h3>
      </div>
      <div className="card">
        {gastosMes.length === 0 && <p className="muted">Sin gastos registrados este mes.</p>}
        <ul className="lista-movimientos">
          {gastosMes.map((t) => (
            <li key={t.id}>
              <span>{t.descripcion || t.categoria}</span>
              <span className="monto-gasto">-{formatColones(t.monto)}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="section-row">
        <h3>Reporte histórico</h3>
      </div>
      <div className="card">
        {mesesOrdenados.length === 0 && <p className="muted">Aún no hay historial suficiente.</p>}
        <ul className="lista-movimientos">
          {mesesOrdenados.map((clave) => (
            <li key={clave}>
              <span style={{ textTransform: 'capitalize' }}>{nombreMes(clave)}</span>
              <span>
                <span className="texto-positivo">+{formatColones(historial[clave].ingresos)}</span>
                {' / '}
                <span className="monto-gasto">-{formatColones(historial[clave].gastos)}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
