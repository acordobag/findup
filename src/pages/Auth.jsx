import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Auth() {
  const [modo, setModo] = useState('login')
  const { registrar, iniciarSesion } = useAuth()

  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmar, setConfirmar] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (modo === 'registro') {
      if (password !== confirmar) {
        setError('Las contraseñas no coinciden.')
        return
      }
      setCargando(true)
      const res = await registrar({ nombre, email, password })
      setCargando(false)
      if (!res.ok) setError(res.error)
    } else {
      setCargando(true)
      const res = await iniciarSesion({ email, password })
      setCargando(false)
      if (!res.ok) setError(res.error)
    }
  }

  return (
    <div className="screen onboarding">
      <div className="onboarding-header">
        <h1>FinUp</h1>
        <p>Educación financiera para todos.</p>
      </div>

      <div className="tabs">
        <button
          className={'tab-btn' + (modo === 'login' ? ' active' : '')}
          onClick={() => {
            setModo('login')
            setError('')
          }}
        >
          Iniciar sesión
        </button>
        <button
          className={'tab-btn' + (modo === 'registro' ? ' active' : '')}
          onClick={() => {
            setModo('registro')
            setError('')
          }}
        >
          Crear cuenta
        </button>
      </div>

      <form className="card form-vertical" onSubmit={handleSubmit}>
        {modo === 'registro' && (
          <label>
            Nombre
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Tu nombre"
              required
            />
          </label>
        )}
        <label>
          Correo electrónico
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tucorreo@ejemplo.com"
            required
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mínimo 4 caracteres"
            required
          />
        </label>
        {modo === 'registro' && (
          <label>
            Confirmar contraseña
            <input
              type="password"
              value={confirmar}
              onChange={(e) => setConfirmar(e.target.value)}
              placeholder="Repite tu contraseña"
              required
            />
          </label>
        )}

        {error && <p className="texto-negativo">{error}</p>}

        <button className="btn-primary" type="submit" disabled={cargando}>
          {cargando ? 'Un momento...' : modo === 'registro' ? 'Crear cuenta' : 'Iniciar sesión'}
        </button>
      </form>

      <p className="muted small aviso-local">
        Tu cuenta se guarda solo en este dispositivo (no hay servidor detrás). No la uses con una
        contraseña que utilices en otros servicios.
      </p>
    </div>
  )
}
