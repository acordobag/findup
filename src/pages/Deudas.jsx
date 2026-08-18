import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppState } from '../context/AppContext'
import { formatColones } from '../utils/format'

export default function Deudas() {
  const { deudas } = useAppState()
  const dispatch = useAppDispatch()
  const [mostrarForm, setMostrarForm] = useState(false)
  const [nombre, setNombre] = useState('')
  const [saldo, setSaldo] = useState('')
  const [pagoMinimo, setPagoMinimo] = useState('')
  const [abonos, setAbonos] = useState({})

  const totalDeuda = deudas.reduce((sum, d) => sum + d.saldo, 0)

  function crearDeuda(e) {
    e.preventDefault()
    if (!nombre.trim() || !saldo) return
    dispatch({
      type: 'ADD_DEUDA',
      payload: {
        id: crypto.randomUUID(),
        nombre: nombre.trim(),
        saldo: Number(saldo),
        pagoMinimo: Number(pagoMinimo) || 0,
      },
    })
    setNombre('')
    setSaldo('')
    setPagoMinimo('')
    setMostrarForm(false)
  }

  function abonar(id) {
    const monto = Number(abonos[id])
    if (!monto || monto <= 0) return
    dispatch({ type: 'ABONAR_DEUDA', payload: { id, monto } })
    setAbonos({ ...abonos, [id]: '' })
  }

  return (
    <div className="screen">
      <Link to="/perfil" className="link-sm">
        ← Volver a perfil
      </Link>

      <div className="section-row">
        <div>
          <h1>Mis deudas</h1>
          <p className="muted">Controla lo que debes y págalo a tiempo</p>
        </div>
        <button className="btn-primary btn-sm" onClick={() => setMostrarForm(!mostrarForm)}>
          {mostrarForm ? 'Cancelar' : '+ Nueva'}
        </button>
      </div>

      <div className="card">
        <p className="muted small">Saldo total pendiente</p>
        <p className="stat-value large">{formatColones(totalDeuda)}</p>
      </div>

      {mostrarForm && (
        <form className="card form-inline" onSubmit={crearDeuda}>
          <input
            type="text"
            placeholder="Nombre (ej: Tarjeta BAC)"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          <input
            type="number"
            min="1"
            placeholder="Saldo actual (₡)"
            value={saldo}
            onChange={(e) => setSaldo(e.target.value)}
          />
          <input
            type="number"
            min="0"
            placeholder="Pago mínimo mensual (₡, opcional)"
            value={pagoMinimo}
            onChange={(e) => setPagoMinimo(e.target.value)}
          />
          <button type="submit" className="btn-primary">
            Guardar deuda
          </button>
        </form>
      )}

      {deudas.length === 0 && <p className="muted">No tienes deudas registradas. ¡Bien ahí!</p>}

      <div className="lista-metas">
        {deudas.map((d) => (
          <div key={d.id} className="card meta-card">
            <div className="meta-icon">💳</div>
            <div className="meta-info">
              <p className="meta-nombre">{d.nombre}</p>
              <p className="stat-value">{formatColones(d.saldo)}</p>
              {d.pagoMinimo > 0 && (
                <p className="muted small">Pago mínimo: {formatColones(d.pagoMinimo)}/mes</p>
              )}
              {d.saldo > 0 && (
                <div className="form-inline-row">
                  <input
                    type="number"
                    min="1"
                    placeholder="Abonar ₡"
                    value={abonos[d.id] || ''}
                    onChange={(e) => setAbonos({ ...abonos, [d.id]: e.target.value })}
                  />
                  <button className="btn-secondary btn-sm" onClick={() => abonar(d.id)}>
                    Abonar
                  </button>
                </div>
              )}
              {d.saldo === 0 && <p className="texto-positivo">Pagada ✓</p>}
            </div>
            <button
              className="btn-icon-delete"
              aria-label="Eliminar deuda"
              onClick={() => dispatch({ type: 'DELETE_DEUDA', payload: d.id })}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
