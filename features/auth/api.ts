import { apiClient, type ApiResponse } from "@/lib/api-client";
import type { UserWithPermissionsDto } from "@/types/permission.types";
import type {
  AuthenticationDto,
  ExchangeTokenRequest,
  RefreshTokenRequest,
} from "@/types/auth.type";

export const authApi = {
  exchange: async (
    request: ExchangeTokenRequest,
  ): Promise<ApiResponse<AuthenticationDto>> => {
    return apiClient.post<AuthenticationDto>("/api/auth/exchange", request);
  },

  refreshToken: async (
    request: RefreshTokenRequest,
  ): Promise<ApiResponse<AuthenticationDto>> => {
    return apiClient.post<AuthenticationDto>(
      "/api/auth/refresh-token",
      request,
    );
  },

  logout: async (): Promise<ApiResponse<void>> => {
    return apiClient.post<void>("/api/auth/logout");
  },

  /**
   * Get current user profile with permissions
   * Returns user data including account, groups, and permissions
   */
  getProfile: async (): Promise<ApiResponse<UserWithPermissionsDto>> => {
    return apiClient.get<UserWithPermissionsDto>(
      "/api/v1/users/profile",
    );
  },
};
