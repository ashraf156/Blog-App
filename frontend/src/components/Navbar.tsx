import { FC } from "react"
import { useAuth } from "../app/hooks"
import { logout } from "../features/auth/authSlice"
import "./Navbar.module.css"

export const Navbar: FC = () => {
  const { user, dispatch } = useAuth()

  const handleLogout = () => {
    dispatch(logout())
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <a href="/">📝 BlogApp</a>
        </div>

        <ul className="navbar-menu">
          <li>
            <a href="/">Home</a>
          </li>
          {user && (
            <>
              <li>
                <a href="/create-post">+ New Post</a>
              </li>
              <li>
                <a href={`/profile/${user._id}`}>{user.username}</a>
              </li>
              <li>
                <button onClick={handleLogout} className="logout-btn">
                  Logout
                </button>
              </li>
            </>
          )}
          {!user && (
            <>
              <li>
                <a href="/login">Login</a>
              </li>
              <li>
                <a href="/register">Register</a>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  )
}
