const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080'
const TENANT_ID = process.env.NEXT_PUBLIC_TENANT_ID || 'main'

export interface ApiResponse<T> {
  result: boolean
  code?: string
  data?: T
  message?: string
}

export interface PaginationDto<T> {
  content: T[]
  totalElements: number
  totalPages: number
}

export interface KeysetPaginationDto<T> {
  content: T[]
  nextCursor?: string
  hasMore: boolean
}

export interface RequestConfig {
  headers?: Record<string, string>
  signal?: AbortSignal
}

class ApiClient {
  private baseUrl: string
  private tenantId: string

  constructor(baseUrl: string, tenantId: string) {
    this.baseUrl = baseUrl
    this.tenantId = tenantId
  }

  private getAuthToken(): string | null {
    if (typeof window === 'undefined') return null
    return localStorage.getItem('accessToken')
  }

  private buildHeaders(config?: RequestConfig): Headers {
    const headers = new Headers({
      'Content-Type': 'application/json',
      'X-Tenant-ID': this.tenantId,
      ...config?.headers,
    })

    const token = this.getAuthToken()
    if (token) {
      headers.set('Authorization', `Bearer ${token}`)
    }

    return headers
  }

  private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
    if (!response.ok) {
      if (response.status === 401) {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('accessToken')
          localStorage.removeItem('refreshToken')
          // Redirect to Keycloak instead of /login
          import('@/features/auth/pkce.service').then(({ pkceService }) => {
            pkceService.initiateLogin()
          })
        }
      }
      const error = await response.json().catch(() => ({ message: 'Unknown error' }))
      return { result: false, message: error.message || `HTTP ${response.status}` }
    }
    return response.json()
  }

  async get<T>(endpoint: string, params?: Record<string, string | number | boolean | undefined>, config?: RequestConfig): Promise<ApiResponse<T>> {
    const url = new URL(`${this.baseUrl}${endpoint}`)
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          url.searchParams.append(key, String(value))
        }
      })
    }

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: this.buildHeaders(config),
      credentials: 'include',
      signal: config?.signal,
    })

    return this.handleResponse<T>(response)
  }

  async post<T>(endpoint: string, body?: unknown, config?: RequestConfig): Promise<ApiResponse<T>> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: this.buildHeaders(config),
      credentials: 'include',
      body: body ? JSON.stringify(body) : undefined,
      signal: config?.signal,
    })

    return this.handleResponse<T>(response)
  }

  async put<T>(endpoint: string, body?: unknown, config?: RequestConfig): Promise<ApiResponse<T>> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'PUT',
      headers: this.buildHeaders(config),
      credentials: 'include',
      body: body ? JSON.stringify(body) : undefined,
      signal: config?.signal,
    })

    return this.handleResponse<T>(response)
  }

  async patch<T>(endpoint: string, body?: unknown, config?: RequestConfig): Promise<ApiResponse<T>> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'PATCH',
      headers: this.buildHeaders(config),
      credentials: 'include',
      body: body ? JSON.stringify(body) : undefined,
      signal: config?.signal,
    })

    return this.handleResponse<T>(response)
  }

  async delete<T>(endpoint: string, config?: RequestConfig): Promise<ApiResponse<T>> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'DELETE',
      headers: this.buildHeaders(config),
      credentials: 'include',
      signal: config?.signal,
    })

    return this.handleResponse<T>(response)
  }

  setTenantId(tenantId: string) {
    this.tenantId = tenantId
  }
}

export const apiClient = new ApiClient(API_BASE_URL, TENANT_ID)
