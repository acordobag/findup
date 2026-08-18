import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, CATEGORIAS_GASTO } from '../context/AppContext'

const OPCIONES = ['Transacción', 'Recordatorio']

export default function Agregar() {
  const [tipo, setTipo] = useState('Transacción')
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const [movTipo, setMovTipo] = useState('gasto')
  const [monto, setMonto] = useState('')
  const [categoria, setCategoria] = useState(CATEGORIAS_GASTO[0])
  const [descripcion, setDescripcion] = useState('')

  const [alertaDescripcion, setAlertaDescripcion] = useState('')
  const [alertaMonto, setAlertaMonto] = useState('')
  const [alertaFecha, setAlertaFecha] = useState('')

  function guardarTransaccion(e) {
    e.preventDefault()
    if (!monto) return
    dispatch({
      type: 'ADD_TRANSACCION',
      payload: {
        id: crypto.randomUUID(),
        tipo: movTipo,
        monto: Number(monto),
        categoria: movTipo === 'gasto' ? categoria : 'Ingreso',
        descripcion: descripcion.trim(),
        fecha: new Date().toISOString(),
      },
    })
    navigate('/')
  }

  function guardarAlerta(e) {
    e.preventDefault()
    if (!alertaDescripcion.trim() || !alertaFecha) return
    dispatch({
      type: 'ADD_ALERTA',
      payload: {
        id: crypto.randomUUID(),
        descripcion: alertaDescripcion.trim(),
        monto: Number(alertaMonto) || 0,
        fecha: new Date(alertaFecha).toISOString(),
        pagado: false,
      },
    })
    navigate('/perfil')
  }

  return (
    <div className="screen">
      <h1>Agregar</h1>

      <div className="tabs">
        {OPCIONES.map((o) => (
          <button
            key={o}
            className={'tab-btn' + (tipo === o ? ' active' : '')}
            onClick={() => setTipo(o)}
          >
            {o}
          </button>
        ))}
      </div>

      {tipo === 'Transacción' && (
        <form className="card form-vertical" onSubmit={guardarTransaccion}>
          <div className="segmented">
            <button
              type="button"
              className={movTipo === 'gasto' ? 'active' : ''}
              onClick={() => setMovTipo('gasto')}
            >
              Gasto
            </button>
            <button
              type="button"
              className={movTipo === 'ingreso' ? 'active' : ''}
              onClick={() => setMovTipo('ingreso')}
            >
              Ingreso
            </button>
          </div>

          <label>
            Monto (₡)
            <input
              type="number"
              min="1"
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
              placeholder="Ej: 15000"
              required
            />
          </label>

          {movTipo === 'gasto' && (
            <label>
              Categoría
              <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
                {CATEGORIAS_GASTO.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
          )}

          <label>
            Descripción (opcional)
            <input
              type="text"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Ej: Almuerzo, salario, etc."
            />
          </label>

          <button className="btn-primary" type="submit">
            Guardar {movTipo === 'gasto' ? 'gasto' : 'ingreso'}
          </button>
        </form>
      )}

      {tipo === 'Recordatorio' && (
        <form className="card form-vertical" onSubmit={guardarAlerta}>
          <label>
            ¿Qué debes pagar?
            <input
              type="text"
              value={alertaDescripcion}
              onChange={(e) => setAlertaDescripcion(e.target.value)}
              placeholder="Ej: Tarjeta de crédito"
              required
            />
          </label>
          <label>
            Monto (₡)
            <input
              type="number"
              min="0"
              value={alertaMonto}
              onChange={(e) => setAlertaMonto(e.target.value)}
              placeholder="Ej: 45000"
            />
          </label>
          <label>
            Fecha límite
            <input
              type="date"
              value={alertaFecha}
              onChange={(e) => setAlertaFecha(e.target.value)}
              required
            />
          </label>
          <button className="btn-primary" type="submit">
            Guardar recordatorio
          </button>
        </form>
      )}
    </div>
  )
}
