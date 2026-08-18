import { createContext, useContext, useEffect, useState } from 'react'

const AUTH_KEY = 'finup_auth'

function loadAuth() {
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    if (!raw) return { cuentas: {}, sesionActual: null }
    return { cuentas: {}, sesionActual: null, ...JSON.parse(raw) }
  } catch {
    return { cuentas: {}, sesionActual: null }
  }
}

async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(loadAuth)

  useEffect(() => {
    localStorage.setItem(AUTH_KEY, JSON.stringify(auth))
  }, [auth])

  async function registrar({ nombre, email, password }) {
    const correo = email.trim().toLowerCase()
    if (!nombre.trim() || !correo || password.length < 4) {
      return { ok: false, error: 'Completa nombre, correo y una contraseña de al menos 4 caracteres.' }
    }
    if (auth.cuentas[correo]) {
      return { ok: false, error: 'Ya existe una cuenta con ese correo. Inicia sesión.' }
    }
    const passwordHash = await hashPassword(password)
    const cuenta = { nombre: nombre.trim(), email: correo, passwordHash }
    setAuth((prev) => ({
      ...prev,
      cuentas: { ...prev.cuentas, [correo]: cuenta },
      sesionActual: correo,
    }))
    return { ok: true }
  }

  async function iniciarSesion({ email, password }) {
    const correo = email.trim().toLowerCase()
    const cuenta = auth.cuentas[correo]
    const passwordHash = await hashPassword(password)
    if (!cuenta || cuenta.passwordHash !== passwordHash) {
      return { ok: false, error: 'Correo o contraseña incorrectos.' }
    }
    setAuth((prev) => ({ ...prev, sesionActual: correo }))
    return { ok: true }
  }

  function cerrarSesion() {
    setAuth((prev) => ({ ...prev, sesionActual: null }))
  }

  const cuentaActual = auth.sesionActual ? auth.cuentas[auth.sesionActual] : null

  return (
    <AuthContext.Provider value={{ cuentaActual, registrar, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
