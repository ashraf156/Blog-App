import axiosInstance from "./api"

export interface User {
  _id: string
  username: string
  email: string
  avatar?: string
  bio?: string
  followers?: string[]
  following?: string[]
  isVerified: boolean
}

export interface AuthResponse {
  msg: string
  token: string
  user: User
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  username: string
  email: string
  password: string
  passwordConfirm: string
}

// User APIs
export const userAPI = {
  register: (data: RegisterPayload) =>
    axiosInstance.post<AuthResponse>("/users/register", data),

  login: (data: LoginPayload) =>
    axiosInstance.post<AuthResponse>("/users/login", data),

  getProfile: (userId: string) =>
    axiosInstance.get<{ user: User }>(`/users/profile/${userId}`),

  updateProfile: (userId: string, data: Partial<User>) =>
    axiosInstance.put<{ msg: string; user: User }>(
      `/users/update/${userId}`,
      data,
    ),

  followUser: (userId: string) => axiosInstance.post(`/users/follow/${userId}`),

  unfollowUser: (userId: string) =>
    axiosInstance.post(`/users/unfollow/${userId}`),
}
