import { useAuth } from './context/AuthContext'
import { AppProvider } from './context/AppContext'
import Auth from './pages/Auth'
import App from './App'

export default function Root() {
  const { cuentaActual } = useAuth()

  if (!cuentaActual) {
    return <Auth />
  }

  return (
    <AppProvider key={cuentaActual.email} userId={cuentaActual.email}>
      <App />
    </AppProvider>
  )
}
