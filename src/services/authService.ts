import { request } from './api'
import { LoginForm, AuthResponse, User } from '../types'

export const authService = {
  // 用户登录
  login: async (form: LoginForm): Promise<AuthResponse> => {
    return request.post<AuthResponse>('/auth/login', form)
  },

  // 获取当前用户信息
  getCurrentUser: async (): Promise<User> => {
    return request.get<User>('/auth/me')
  },

  // 刷新 token
  refreshToken: async (): Promise<{ token: string; expiresIn: number }> => {
    return request.post<{ token: string; expiresIn: number }>('/auth/refresh')
  },

  // 用户登出
  logout: async (): Promise<void> => {
    return request.post<void>('/auth/logout')
  },

  // 修改密码
  changePassword: async (data: {
    oldPassword: string
    newPassword: string
  }): Promise<void> => {
    return request.post<void>('/auth/change-password', data)
  },

  // 更新用户资料
  updateProfile: async (data: Partial<User>): Promise<User> => {
    return request.put<User>('/auth/profile', data)
  },
}
