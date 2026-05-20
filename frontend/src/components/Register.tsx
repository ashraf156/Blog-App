import { FC } from "react"
import { useAppDispatch, useAppSelector } from "../app/hooks"
import { register } from "../features/auth/authSlice"
import { useState } from "react"
import styles from "./Register.module.css"

export const Register: FC = () => {
  const dispatch = useAppDispatch()
  const { loading, error } = useAppSelector(state => state.auth)
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    passwordConfirm: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    dispatch(register(formData) as any)
  }

  return (
    <div className={styles["register-container"]}>
      <form className={styles["register-form"]} onSubmit={handleSubmit}>
        <h2>Register</h2>

        {error && <div className={styles["error-message"]}>{error}</div>}

        <div className={styles["form-group"]}>
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            placeholder="Choose a username"
          />
        </div>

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
            placeholder="Enter password"
          />
        </div>

        <div className={styles["form-group"]}>
          <label htmlFor="passwordConfirm">Confirm Password</label>
          <input
            type="password"
            id="passwordConfirm"
            name="passwordConfirm"
            value={formData.passwordConfirm}
            onChange={handleChange}
            required
            placeholder="Confirm password"
          />
        </div>

        <button type="submit" disabled={loading} className={styles["submit-btn"]}>
          {loading ? "Registering..." : "Register"}
        </button>

        <p className={styles["form-footer"]}>
          Already have an account? <a href="/login">Login here</a>
        </p>
      </form>
    </div>
  )
}

