import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useAppState } from './context/AppContext'
import BottomNav from './components/BottomNav'
import Onboarding from './pages/Onboarding'
import Home from './pages/Home'
import Aprender from './pages/Aprender'
import Presupuesto from './pages/Presupuesto'
import Metas from './pages/Metas'
import Perfil from './pages/Perfil'
import Agregar from './pages/Agregar'
import Deudas from './pages/Deudas'

export default function App() {
  const { perfil } = useAppState()
  const location = useLocation()

  if (!perfil && location.pathname !== '/onboarding') {
    return <Navigate to="/onboarding" replace />
  }

  const mostrarNav = perfil && location.pathname !== '/onboarding'

  return (
    <div className="app-shell">
      <main className="app-content">
        <Routes>
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/" element={<Home />} />
          <Route path="/aprender" element={<Aprender />} />
          <Route path="/presupuesto" element={<Presupuesto />} />
          <Route path="/metas" element={<Metas />} />
          <Route path="/perfil" element={<Perfil />} />
          <Route path="/deudas" element={<Deudas />} />
          <Route path="/agregar" element={<Agregar />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {mostrarNav && <BottomNav />}
    </div>
  )
}
