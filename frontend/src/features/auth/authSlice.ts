import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit"
import {
  userAPI,
  User,
  RegisterPayload,
  LoginPayload,
} from "../../services/userService"

interface AuthState {
  user: User | null
  token: string | null
  loading: boolean
  error: string | null
}

const initialState: AuthState = {
  user: localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user")!)
    : null,
  token: localStorage.getItem("token") || null,
  loading: false,
  error: null,
}

// Thunks
export const register = createAsyncThunk(
  "auth/register",
  async (data: RegisterPayload, { rejectWithValue }) => {
    try {
      const response = await userAPI.register(data)
      const { token, user } = response.data
      localStorage.setItem("token", token)
      localStorage.setItem("user", JSON.stringify(user))
      return { token, user }
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.msg || "Registration failed")
    }
  },
)

export const login = createAsyncThunk(
  "auth/login",
  async (data: LoginPayload, { rejectWithValue }) => {
    try {
      const response = await userAPI.login(data)
      const { token, user } = response.data
      localStorage.setItem("token", token)
      localStorage.setItem("user", JSON.stringify(user))
      return { token, user }
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.msg || "Login failed")
    }
  },
)

export const getProfile = createAsyncThunk(
  "auth/getProfile",
  async (userId: string, { rejectWithValue }) => {
    try {
      const response = await userAPI.getProfile(userId)
      return response.data.user
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.msg || "Failed to fetch profile",
      )
    }
  },
)

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: state => {
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      state.user = null
      state.token = null
      state.error = null
    },
    clearError: state => {
      state.error = null
    },
  },
  extraReducers: builder => {
    builder
      // Register
      .addCase(register.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(register.fulfilled, (state, action: PayloadAction<any>) => {
        state.loading = false
        state.token = action.payload.token
        state.user = action.payload.user
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Login
      .addCase(login.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action: PayloadAction<any>) => {
        state.loading = false
        state.token = action.payload.token
        state.user = action.payload.user
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Get Profile
      .addCase(getProfile.pending, state => {
        state.loading = true
      })
      .addCase(getProfile.fulfilled, (state, action: PayloadAction<User>) => {
        state.loading = false
        state.user = action.payload
      })
      .addCase(getProfile.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
  },
})

export const { logout, clearError } = authSlice.actions
export default authSlice.reducer
