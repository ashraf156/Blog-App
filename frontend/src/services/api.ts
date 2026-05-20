import axios from "axios"

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api"

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

// Add token to requests
axiosInstance.interceptors.request.use(config => {
  const token = localStorage.getItem("token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle response errors
axiosInstance.interceptors.response.use(
  response => response,
  error => {
    // Only force-logout on 401 when user is NOT on a public auth route.
    // This prevents the "invalid credentials" 401 from redirecting away
    // from the login page before the error message can be displayed.
    const isAuthRoute =
      window.location.pathname === "/login" ||
      window.location.pathname === "/register"

    if (error.response?.status === 401 && !isAuthRoute) {
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      window.location.href = "/login"
    }
    return Promise.reject(error)
  },
)

export default axiosInstance
