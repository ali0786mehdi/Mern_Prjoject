import { Link } from 'react-router-dom'
import { useAuthContext } from '../hooks/useAuthContext'
import { useLogout } from '../hooks/useLogout'

const Navbar = () => {
  const { user } = useAuthContext()
  const { logout } = useLogout()

  return (
    <header>
      <div className="container">
        <Link to="/">
          <h1>Workout Buddy 💪</h1>
        </Link>

        <nav>
          {user ? (
            <div className="nav-user">
              <span>👋 {user.name}</span>
              <button className="logout-btn" onClick={logout}>
                Log Out
              </button>
            </div>
          ) : (
            <div className="nav-links">
              <Link to="/login">Login</Link>
              <Link to="/signup">Sign Up</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
