import { apiClient, type ApiResponse, type PaginationDto } from '@/lib/api-client'
import type { 
  CategoryDto, 
  CreateCategoryRequest, 
  UpdateCategoryRequest,
} from '@/types/api.types'

export interface CategoriesQueryParams {
  page?: number
  size?: number
  sort?: string
  name?: string
  slug?: string
  parentId?: string
}

export const categoriesApi = {
  getAll: async (params?: CategoriesQueryParams): Promise<ApiResponse<PaginationDto<CategoryDto>>> => {
    return apiClient.get<PaginationDto<CategoryDto>>('/api/v1/admin/categories', params as Record<string, string | number | boolean | undefined>)
  },

  getById: async (id: string): Promise<ApiResponse<CategoryDto>> => {
    return apiClient.get<CategoryDto>(`/api/v1/admin/categories/${id}`)
  },

  create: async (data: CreateCategoryRequest): Promise<ApiResponse<void>> => {
    return apiClient.post<void>('/api/v1/admin/categories', data)
  },

  update: async (id: string, data: UpdateCategoryRequest): Promise<ApiResponse<void>> => {
    return apiClient.put<void>(`/api/v1/admin/categories/${id}`, data)
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    return apiClient.delete<void>(`/api/v1/admin/categories/${id}`)
  },
}
