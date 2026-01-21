import { apiClient, type ApiResponse, type PaginationDto, type KeysetPaginationDto } from '@/lib/api-client'
import type { 
  PostDto, 
  CreatePostRequest, 
  UpdatePostRequest,
} from '@/types/api.types'

export interface PostsQueryParams {
  page?: number
  size?: number
  sort?: string
  q?: string
  status?: string
  categoryId?: string
  tagId?: string
  authorId?: string
}

export const postsApi = {
  getAll: async (params?: PostsQueryParams): Promise<ApiResponse<PaginationDto<PostDto>>> => {
    return apiClient.get<PaginationDto<PostDto>>('/api/v1/admin/posts', params as Record<string, string | number | boolean | undefined>)
  },

  getById: async (id: string): Promise<ApiResponse<PostDto>> => {
    return apiClient.get<PostDto>(`/api/v1/admin/posts/${id}`)
  },

  getOwn: async (params?: PostsQueryParams): Promise<ApiResponse<KeysetPaginationDto<PostDto>>> => {
    return apiClient.get<KeysetPaginationDto<PostDto>>('/api/v1/admin/posts/own', params as Record<string, string | number | boolean | undefined>)
  },

  create: async (data: CreatePostRequest): Promise<ApiResponse<void>> => {
    return apiClient.post<void>('/api/v1/admin/posts', data)
  },

  update: async (id: string, data: UpdatePostRequest): Promise<ApiResponse<void>> => {
    return apiClient.put<void>(`/api/v1/admin/posts/${id}`, data)
  },

  updateOwn: async (id: string, data: UpdatePostRequest): Promise<ApiResponse<void>> => {
    return apiClient.put<void>(`/api/v1/admin/posts/own/${id}`, data)
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    return apiClient.delete<void>(`/api/v1/admin/posts/${id}`)
  },

  submit: async (id: string, version: number): Promise<ApiResponse<void>> => {
    return apiClient.post<void>(`/api/v1/admin/posts/${id}/submit`, { version })
  },

  approve: async (id: string, version: number, comment?: string): Promise<ApiResponse<void>> => {
    return apiClient.post<void>(`/api/v1/admin/posts/${id}/approve`, { version, comment })
  },

  reject: async (id: string, version: number, reason: string): Promise<ApiResponse<void>> => {
    return apiClient.post<void>(`/api/v1/admin/posts/${id}/reject`, { version, reason })
  },

  publish: async (id: string, version: number): Promise<ApiResponse<void>> => {
    return apiClient.post<void>(`/api/v1/admin/posts/${id}/publish`, { version })
  },

  getPublic: async (params?: PostsQueryParams): Promise<ApiResponse<KeysetPaginationDto<PostDto>>> => {
    return apiClient.get<KeysetPaginationDto<PostDto>>('/api/v1/posts', params as Record<string, string | number | boolean | undefined>)
  },

  getPublicBySlug: async (slug: string): Promise<ApiResponse<PostDto>> => {
    return apiClient.get<PostDto>(`/api/v1/posts/${slug}`)
  },
}
