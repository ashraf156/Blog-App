import { FC, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "../app/hooks"
import { login } from "../features/auth/authSlice"
import styles from "./Login.module.css"

export const Login: FC = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { loading, error } = useAppSelector(state => state.auth)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    dispatch(login(formData) as any).then((result: any) => {
      // Navigate to home on successful login
      if (result.meta?.requestStatus === "fulfilled") {
        navigate("/")
      }
    })
  }

  return (
    <div className={styles["login-container"]}>
      <form className={styles["login-form"]} onSubmit={handleSubmit}>
        <h2>Login</h2>

        {error && <div className={styles["error-message"]}>{error}</div>}

        <div className={styles["form-group"]}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="your@email.com"
          />
        </div>

        <div className={styles["form-group"]}>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            placeholder="Enter your password"
          />
        </div>

        <button type="submit" disabled={loading} className={styles["submit-btn"]}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className={styles["form-footer"]}>
          Don't have an account? <a href="/register">Register here</a>
        </p>
      </form>
    </div>
  )
}
