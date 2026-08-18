import { NavLink } from 'react-router-dom'

const items = [
  { to: '/', label: 'Inicio', icon: '🏠', end: true },
  { to: '/aprender', label: 'Aprender', icon: '📚' },
  { to: '/agregar', label: '+', isFab: true },
  { to: '/metas', label: 'Metas', icon: '🎯' },
  { to: '/perfil', label: 'Perfil', icon: '👤' },
]

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {items.map((item) =>
        item.isFab ? (
          <NavLink key={item.to} to={item.to} className="nav-fab" aria-label="Agregar">
            +
          </NavLink>
        ) : (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}
          >
            <span className="nav-item-icon">{item.icon}</span>
            <span className="nav-item-label">{item.label}</span>
          </NavLink>
        )
      )}
    </nav>
  )
}
