import { apiClient, type ApiResponse, type PaginationDto } from '@/lib/api-client'
import type { UserDto } from '@/types/api.types'

export interface UsersQueryParams {
  page?: number
  size?: number
  sort?: string
  username?: string
  email?: string
  fullName?: string
  status?: string
}

export const usersApi = {
  getAll: async (params?: UsersQueryParams): Promise<ApiResponse<PaginationDto<UserDto>>> => {
    return apiClient.get<PaginationDto<UserDto>>('/api/v1/admin/users', params as Record<string, string | number | boolean | undefined>)
  },

  getById: async (id: string): Promise<ApiResponse<UserDto>> => {
    return apiClient.get<UserDto>(`/api/v1/admin/users/${id}`)
  },

  updateStatus: async (id: string, status: string): Promise<ApiResponse<void>> => {
    return apiClient.patch<void>(`/api/v1/admin/users/${id}/status`, { status })
  },

  updateGroups: async (id: string, groupIds: string[]): Promise<ApiResponse<void>> => {
    return apiClient.patch<void>(`/api/v1/admin/users/${id}/update-groups`, { groupIds })
  },

  getProfile: async (): Promise<ApiResponse<UserDto>> => {
    return apiClient.get<UserDto>('/api/v1/users/profile')
  },
}
