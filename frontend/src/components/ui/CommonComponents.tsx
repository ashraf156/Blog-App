import { FC, ReactNode } from "react"
import "./Loading.module.css"

export const Loading: FC<{ message?: string }> = ({
  message = "Loading...",
}) => {
  return (
    <div className="loading-container">
      <div className="loading-spinner" />
      <p>{message}</p>
    </div>
  )
}

export const ErrorMessage: FC<{ message: string; onRetry?: () => void }> = ({
  message,
  onRetry,
}) => {
  return (
    <div className="error-container">
      <div className="error-icon">⚠️</div>
      <p className="error-message">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="retry-btn">
          Try Again
        </button>
      )}
    </div>
  )
}

export const EmptyState: FC<{
  icon: string
  title: string
  message: string
}> = ({ icon, title, message }) => {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  )
}

export const Modal: FC<{
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
}> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null

  return (
    <>
      <div className="modal-overlay" onClick={onClose} />
      <div className="modal">
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="modal-content">{children}</div>
      </div>
    </>
  )
}

export const Badge: FC<{
  children: ReactNode
  variant?: "primary" | "success" | "danger"
}> = ({ children, variant = "primary" }) => {
  return <span className={`badge badge-${variant}`}>{children}</span>
}

export const Button: FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "danger"
    loading?: boolean
    fullWidth?: boolean
  }
> = ({
  variant = "primary",
  loading = false,
  fullWidth = false,
  children,
  ...props
}) => {
  return (
    <button
      className={`btn btn-${variant} ${fullWidth ? "w-full" : ""}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? "Loading..." : children}
    </button>
  )
}
