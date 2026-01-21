"use client";

import { type ReactNode } from "react";
import { usePermissions } from "@/hooks/use-permissions";
import type { PermissionCode } from "@/types/permission.types";

interface PermissionGuardProps {
  /**
   * Required permissions - user needs AT LEAST ONE of these
   */
  permissions?: (PermissionCode | string)[];
  /**
   * Required permissions - user needs ALL of these
   */
  allPermissions?: (PermissionCode | string)[];
  /**
   * Required group codes - user needs to be in AT LEAST ONE
   */
  groups?: string[];
  /**
   * Content to render when user has permission
   */
  children: ReactNode;
  /**
   * Optional fallback when user doesn't have permission
   */
  fallback?: ReactNode;
}

/**
 * Component to conditionally render content based on user permissions
 *
 * @example
 * // Render if user has any of the permissions
 * <PermissionGuard permissions={[PERMISSIONS.POST_CREATE, PERMISSIONS.POST_UPDATE_ANY]}>
 *   <CreatePostButton />
 * </PermissionGuard>
 *
 * @example
 * // Render if user has ALL permissions
 * <PermissionGuard allPermissions={[PERMISSIONS.USER_LIST_ALL, PERMISSIONS.USER_UPDATE_STATUS]}>
 *   <UserManagement />
 * </PermissionGuard>
 *
 * @example
 * // Render if user is in any of the groups
 * <PermissionGuard groups={["UNIT_ADMIN", "LEADER"]}>
 *   <AdminControls />
 * </PermissionGuard>
 */
export function PermissionGuard({
  permissions,
  allPermissions,
  groups,
  children,
  fallback = null,
}: PermissionGuardProps) {
  const { hasAny, hasAll, inAnyGroup } = usePermissions();

  // Check permissions
  const hasRequiredPermissions =
    !permissions || permissions.length === 0 || hasAny(permissions);
  const hasAllRequiredPermissions =
    !allPermissions || allPermissions.length === 0 || hasAll(allPermissions);
  const isInRequiredGroup =
    !groups || groups.length === 0 || inAnyGroup(groups);

  // User must pass all specified checks
  const canAccess =
    hasRequiredPermissions && hasAllRequiredPermissions && isInRequiredGroup;

  if (!canAccess) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}

/**
 * Higher-order component to wrap a component with permission check
 */
export function withPermissions<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  options: Omit<PermissionGuardProps, "children">,
) {
  return function WithPermissionsComponent(props: P) {
    return (
      <PermissionGuard {...options}>
        <WrappedComponent {...props} />
      </PermissionGuard>
    );
  };
}
