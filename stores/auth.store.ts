import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  UserWithPermissionsDto,
  GroupDto,
} from "@/types/permission.types";
import type { AuthenticationDto } from "@/types/auth.type";
import { extractPermissions } from "@/lib/permissions";

interface AuthState {
  user: UserWithPermissionsDto | null;
  accessToken: string | null;
  refreshToken: string | null;
  expiresAt: number | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  // Computed helpers
  permissions: Set<string>;
  groups: GroupDto[];

  setAuth: (auth: AuthenticationDto) => void;
  setUser: (user: UserWithPermissionsDto) => void;
  clearAuth: () => void;
  setLoading: (loading: boolean) => void;

  // Permission helpers
  hasPermission: (permission: string) => boolean;
  hasAnyPermission: (permissions: string[]) => boolean;
  hasAllPermissions: (permissions: string[]) => boolean;
  isInGroup: (groupCode: string) => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      expiresAt: null,
      isAuthenticated: false,
      isLoading: true,
      permissions: new Set<string>(),
      groups: [],

      setAuth: (auth: AuthenticationDto) => {
        localStorage.setItem("accessToken", auth.accessToken);
        localStorage.setItem("refreshToken", auth.refreshToken);
        set({
          accessToken: auth.accessToken,
          refreshToken: auth.refreshToken,
          expiresAt: null,
          isAuthenticated: true,
        });
      },

      setUser: (user: UserWithPermissionsDto) => {
        const groups = user.account?.groups || [];
        const permissions = extractPermissions(groups);
        set({
          user,
          groups,
          permissions,
        });
      },

      clearAuth: () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          expiresAt: null,
          isAuthenticated: false,
          permissions: new Set<string>(),
          groups: [],
        });
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      // Permission helpers
      hasPermission: (permission: string) => {
        return get().permissions.has(permission);
      },

      hasAnyPermission: (permissions: string[]) => {
        const userPermissions = get().permissions;
        return permissions.some((p) => userPermissions.has(p));
      },

      hasAllPermissions: (permissions: string[]) => {
        const userPermissions = get().permissions;
        return permissions.every((p) => userPermissions.has(p));
      },

      isInGroup: (groupCode: string) => {
        return get().groups.some((g) => g.code === groupCode);
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        expiresAt: state.expiresAt,
        isAuthenticated: state.isAuthenticated,
        user: state.user,
      }),
    },
  ),
);
