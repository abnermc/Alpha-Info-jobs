import { Link } from './Link'
import { NavLink, useNavigate } from 'react-router'
import { useAuthStore } from '../store/authStore'
import { useFavoritesStore } from '../store/favoritesStore'

const HeaderUserButton = () => {
  const { isLoggedIn, logout } = useAuthStore()
  const navigate = useNavigate()

  if (isLoggedIn) {
    return (
      <button type="button" onClick={logout}>
        Cerrar sesión
      </button>
    )
  }

  return (
    <button type="button" onClick={() => navigate('/login')}>
      Iniciar sesión
    </button>
  )
}

export function Header() {
  const { isLoggedIn } = useAuthStore()
  const { countFavorites } = useFavoritesStore()
  const numberOfFavorites = countFavorites()

  return (
    <header>
      <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
        <h1>
          <svg
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
          DevJobs
        </h1>
      </Link>

      <nav aria-label="Navegación principal">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link-active' : '')}>
          Inicio
        </NavLink>
        <NavLink to="/search" className={({ isActive }) => (isActive ? 'nav-link-active' : '')}>
          Empleos
        </NavLink>
        {isLoggedIn && (
          <NavLink
            className={({ isActive }) => (isActive ? 'nav-link-active' : '')}
            to="/profile"
          >
            Perfil ({numberOfFavorites})
          </NavLink>
        )}
      </nav>

      <HeaderUserButton />
    </header>
  )
}
