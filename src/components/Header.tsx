import { NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <nav className="header">
      <div className="header-inner">
        <NavLink to="/" className="brand">
          🚗 Автосалон
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" end>
            Каталог
          </NavLink>
          <NavLink to="/hours">Время работы</NavLink>
        </div>
      </div>
    </nav>
  )
}
