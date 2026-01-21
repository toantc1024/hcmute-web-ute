"use client";

import { useMemo } from "react";
import { useAuthStore } from "@/stores/auth.store";
import { PERMISSIONS, type PermissionCode } from "@/types/permission.types";
import {
  hasPermission,
  hasAnyPermission,
  hasAllPermissions,
  isInGroup,
  isInAnyGroup,
  hasElevatedRole,
  canManageContent,
  canCreateContent,
} from "@/lib/permissions";

/**
 * Hook to check user permissions
 */
export function usePermissions() {
  const { user, permissions, groups } = useAuthStore();

  const permissionHelpers = useMemo(() => {
    const permSet = permissions || new Set<string>();
    const userGroups = groups || [];

    return {
      /**
       * Check if user has a specific permission
       */
      has: (permission: PermissionCode | string) =>
        hasPermission(permSet, permission),

      /**
       * Check if user has ANY of the specified permissions
       */
      hasAny: (perms: (PermissionCode | string)[]) =>
        hasAnyPermission(permSet, perms),

      /**
       * Check if user has ALL of the specified permissions
       */
      hasAll: (perms: (PermissionCode | string)[]) =>
        hasAllPermissions(permSet, perms),

      /**
       * Check if user is in a specific group
       */
      inGroup: (groupCode: string) => isInGroup(userGroups, groupCode),

      /**
       * Check if user is in ANY of the specified groups
       */
      inAnyGroup: (groupCodes: string[]) =>
        isInAnyGroup(userGroups, groupCodes),

      /**
       * Check if user has elevated role (Admin or Leader)
       */
      isElevated: () => hasElevatedRole(userGroups),

      /**
       * Check if user can manage content (Admin, Leader, or Editor)
       */
      canManage: () => canManageContent(userGroups),

      /**
       * Check if user can create content
       */
      canCreate: () => canCreateContent(userGroups),

      /**
       * All permissions as Set
       */
      all: permSet,

      /**
       * All groups
       */
      groups: userGroups,

      /**
       * Permission constants for convenience
       */
      PERMISSIONS,
    };
  }, [permissions, groups]);

  return permissionHelpers;
}

/**
 * Hook to check if user can access a specific route based on permissions
 */
export function useCanAccess(requiredPermissions: (PermissionCode | string)[]) {
  const { hasAny } = usePermissions();

  return useMemo(() => {
    if (requiredPermissions.length === 0) return true;
    return hasAny(requiredPermissions);
  }, [hasAny, requiredPermissions]);
}
