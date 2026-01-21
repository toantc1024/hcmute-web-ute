import { apiClient, type ApiResponse, type PaginationDto } from '@/lib/api-client'
import type { 
  TagDto, 
  CreateTagRequest, 
  UpdateTagRequest,
} from '@/types/api.types'

export interface TagsQueryParams {
  page?: number
  size?: number
  sort?: string
  name?: string
  slug?: string
}

export const tagsApi = {
  getAll: async (params?: TagsQueryParams): Promise<ApiResponse<PaginationDto<TagDto>>> => {
    return apiClient.get<PaginationDto<TagDto>>('/api/v1/admin/tags', params as Record<string, string | number | boolean | undefined>)
  },

  getById: async (id: string): Promise<ApiResponse<TagDto>> => {
    return apiClient.get<TagDto>(`/api/v1/admin/tags/${id}`)
  },

  create: async (data: CreateTagRequest): Promise<ApiResponse<void>> => {
    return apiClient.post<void>('/api/v1/admin/tags', data)
  },

  update: async (id: string, data: UpdateTagRequest): Promise<ApiResponse<void>> => {
    return apiClient.put<void>(`/api/v1/admin/tags/${id}`, data)
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    return apiClient.delete<void>(`/api/v1/admin/tags/${id}`)
  },
}
