import { request } from './api'
import { User, PaginationParams, PaginatedResponse } from '../types'

export const userService = {
  // 获取用户列表
  getUsers: async (params: PaginationParams & {
    search?: string
    role?: string
    status?: string
  }): Promise<PaginatedResponse<User>> => {
    return request.get<PaginatedResponse<User>>('/users', { params })
  },

  // 获取用户详情
  getUser: async (id: string): Promise<User> => {
    return request.get<User>(`/users/${id}`)
  },

  // 创建用户
  createUser: async (data: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User> => {
    return request.post<User>('/users', data)
  },

  // 更新用户
  updateUser: async (id: string, data: Partial<User>): Promise<User> => {
    return request.put<User>(`/users/${id}`, data)
  },

  // 删除用户
  deleteUser: async (id: string): Promise<void> => {
    return request.delete<void>(`/users/${id}`)
  },

  // 批量删除用户
  deleteUsers: async (ids: string[]): Promise<void> => {
    return request.post<void>('/users/batch-delete', { ids })
  },

  // 重置用户密码
  resetPassword: async (id: string, newPassword: string): Promise<void> => {
    return request.post<void>(`/users/${id}/reset-password`, { newPassword })
  },

  // 更新用户状态
  updateUserStatus: async (id: string, status: string): Promise<void> => {
    return request.patch<void>(`/users/${id}/status`, { status })
  },
}
