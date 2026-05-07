import { FC } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth, useAppDispatch } from "../app/hooks"
import { logout } from "../features/auth/authSlice"
import styles from "./Header.module.css"

export const Header: FC = () => {
  const { user, token } = useAuth()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(logout())
    navigate("/")
  }

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo & Branding */}
        <Link to="/" className={styles.logo}>
          <div className={styles.logoIcon}>📝</div>
          <span className={styles.logoText}>BlogApp</span>
        </Link>

        {/* Navigation */}
        <nav className={styles.nav}>
          <Link to="/" className={styles.navLink}>
            Explore
          </Link>

          {user && (
            <Link to="/create-post" className={styles.navLink}>
              ✍️ Write
            </Link>
          )}
        </nav>

        {/* Auth Actions */}
        <div className={styles.authSection}>
          {!user ? (
            <>
              <Link to="/login" className={styles.loginBtn}>
                Login
              </Link>
              <Link to="/register" className={styles.registerBtn}>
                Sign Up
              </Link>
            </>
          ) : (
            <div className={styles.userMenu}>
              <Link to={`/profile/${user._id}`} className={styles.userProfile}>
                <img
                  src={user.avatar || "https://via.placeholder.com/40"}
                  alt={user.username}
                  className={styles.userAvatar}
                />
                <span>{user.username}</span>
              </Link>

              <button onClick={handleLogout} className={styles.logoutBtn}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
