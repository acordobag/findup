import { useState } from 'react'
import { useAppDispatch, useAppState } from '../context/AppContext'
import { formatColones } from '../utils/format'

export default function Metas() {
  const { metas } = useAppState()
  const dispatch = useAppDispatch()
  const [tab, setTab] = useState('Activas')
  const [mostrarForm, setMostrarForm] = useState(false)
  const [nombre, setNombre] = useState('')
  const [montoObjetivo, setMontoObjetivo] = useState('')
  const [aportes, setAportes] = useState({})

  const activas = metas.filter((m) => m.montoActual < m.montoObjetivo)
  const completadas = metas.filter((m) => m.montoActual >= m.montoObjetivo)
  const listado = tab === 'Activas' ? activas : completadas

  function crearMeta(e) {
    e.preventDefault()
    if (!nombre.trim() || !montoObjetivo) return
    dispatch({
      type: 'ADD_META',
      payload: {
        id: crypto.randomUUID(),
        nombre: nombre.trim(),
        montoObjetivo: Number(montoObjetivo),
        montoActual: 0,
      },
    })
    setNombre('')
    setMontoObjetivo('')
    setMostrarForm(false)
  }

  function aportar(id) {
    const monto = Number(aportes[id])
    if (!monto || monto <= 0) return
    dispatch({ type: 'APORTAR_META', payload: { id, monto } })
    setAportes({ ...aportes, [id]: '' })
  }

  return (
    <div className="screen">
      <div className="section-row">
        <div>
          <h1>Metas</h1>
          <p className="muted">Tus sueños, tu plan</p>
        </div>
        <button className="btn-primary btn-sm" onClick={() => setMostrarForm(!mostrarForm)}>
          {mostrarForm ? 'Cancelar' : '+ Nueva'}
        </button>
      </div>

      {mostrarForm && (
        <form className="card form-inline" onSubmit={crearMeta}>
          <input
            type="text"
            placeholder="Nombre de la meta (ej: Viaje a la playa)"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          <input
            type="number"
            min="1"
            placeholder="Monto objetivo (₡)"
            value={montoObjetivo}
            onChange={(e) => setMontoObjetivo(e.target.value)}
          />
          <button type="submit" className="btn-primary">
            Crear nueva meta
          </button>
        </form>
      )}

      <div className="tabs">
        {['Activas', 'Completadas'].map((t) => (
          <button
            key={t}
            className={'tab-btn' + (tab === t ? ' active' : '')}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {listado.length === 0 && <p className="muted">No hay metas {tab.toLowerCase()}.</p>}

      <div className="lista-metas">
        {listado.map((m) => {
          const porcentaje = Math.min(100, (m.montoActual / m.montoObjetivo) * 100)
          return (
            <div key={m.id} className="card meta-card">
              <div className="meta-icon">🎯</div>
              <div className="meta-info">
                <p className="meta-nombre">{m.nombre}</p>
                <div className="progress-bar">
                  <div className="progress-bar-fill" style={{ width: `${porcentaje}%` }} />
                </div>
                <p className="muted small">
                  {formatColones(m.montoActual)} / {formatColones(m.montoObjetivo)}
                </p>
                {tab === 'Activas' && (
                  <div className="form-inline-row">
                    <input
                      type="number"
                      min="1"
                      placeholder="Aportar ₡"
                      value={aportes[m.id] || ''}
                      onChange={(e) => setAportes({ ...aportes, [m.id]: e.target.value })}
                    />
                    <button className="btn-secondary btn-sm" onClick={() => aportar(m.id)}>
                      Aportar
                    </button>
                  </div>
                )}
              </div>
              <button
                className="btn-icon-delete"
                aria-label="Eliminar meta"
                onClick={() => dispatch({ type: 'DELETE_META', payload: m.id })}
              >
                ✕
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
