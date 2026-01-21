import type { GroupDto, PermissionCode } from "@/types/permission.types";

/**
 * Extract all permission codes from user's groups
 */
export function extractPermissions(groups: GroupDto[]): Set<string> {
  const permissions = new Set<string>();

  groups.forEach((group) => {
    group.permissions.forEach((permission) => {
      permissions.add(permission.code);
    });
  });

  return permissions;
}

/**
 * Check if user has a specific permission
 */
export function hasPermission(
  userPermissions: Set<string> | string[],
  permission: PermissionCode | string,
): boolean {
  if (Array.isArray(userPermissions)) {
    return userPermissions.includes(permission);
  }
  return userPermissions.has(permission);
}

/**
 * Check if user has ANY of the specified permissions
 */
export function hasAnyPermission(
  userPermissions: Set<string> | string[],
  permissions: (PermissionCode | string)[],
): boolean {
  return permissions.some((p) => hasPermission(userPermissions, p));
}

/**
 * Check if user has ALL of the specified permissions
 */
export function hasAllPermissions(
  userPermissions: Set<string> | string[],
  permissions: (PermissionCode | string)[],
): boolean {
  return permissions.every((p) => hasPermission(userPermissions, p));
}

/**
 * Get user's group codes
 */
export function getGroupCodes(groups: GroupDto[]): string[] {
  return groups.map((group) => group.code);
}

/**
 * Check if user is in a specific group
 */
export function isInGroup(groups: GroupDto[], groupCode: string): boolean {
  return groups.some((group) => group.code === groupCode);
}

/**
 * Check if user is in ANY of the specified groups
 */
export function isInAnyGroup(
  groups: GroupDto[],
  groupCodes: string[],
): boolean {
  return groupCodes.some((code) => isInGroup(groups, code));
}

/**
 * Common role checks
 */
export function isUnitAdmin(groups: GroupDto[]): boolean {
  return isInGroup(groups, "UNIT_ADMIN");
}

export function isLeader(groups: GroupDto[]): boolean {
  return isInGroup(groups, "LEADER");
}

export function isEditor(groups: GroupDto[]): boolean {
  return isInGroup(groups, "EDITOR");
}

export function isContributor(groups: GroupDto[]): boolean {
  return isInGroup(groups, "CONTRIBUTOR");
}

/**
 * Check if user has elevated permissions (Admin or Leader)
 */
export function hasElevatedRole(groups: GroupDto[]): boolean {
  return isInAnyGroup(groups, ["UNIT_ADMIN", "LEADER"]);
}

/**
 * Check if user can manage content (Admin, Leader, or Editor)
 */
export function canManageContent(groups: GroupDto[]): boolean {
  return isInAnyGroup(groups, ["UNIT_ADMIN", "LEADER", "EDITOR"]);
}

/**
 * Check if user can create content (Admin, Leader, Editor, or Contributor)
 */
export function canCreateContent(groups: GroupDto[]): boolean {
  return isInAnyGroup(groups, [
    "UNIT_ADMIN",
    "LEADER",
    "EDITOR",
    "CONTRIBUTOR",
  ]);
}
