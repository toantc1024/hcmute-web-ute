import {
  LayoutDashboard,
  FileText,
  FolderOpen,
  Tags,
  Users,
  Settings,
  Shield,
  Building2,
  type LucideIcon,
} from "lucide-react";
import { PERMISSIONS, type PermissionCode } from "@/types/permission.types";

export interface NavItem {
  title: string;
  url: string;
  icon: LucideIcon;
  /**
   * Permission codes required to view this item.
   * User needs at least ONE of these permissions.
   * Empty array means always visible.
   */
  permissions: PermissionCode[];
  /**
   * Badge count (optional)
   */
  badge?: number;
  /**
   * Whether this item is disabled
   */
  disabled?: boolean;
  /**
   * Sub-items for collapsible menu
   */
  items?: Omit<NavItem, "items" | "icon">[];
}

export interface NavGroup {
  title: string;
  /**
   * Permission codes required to view this group.
   * User needs at least ONE of these permissions.
   * Empty array means always visible.
   */
  permissions: PermissionCode[];
  items: NavItem[];
}

/**
 * Main navigation configuration for admin sidebar
 */
export const adminNavConfig: NavGroup[] = [
  {
    title: "Nội dung",
    permissions: [], // Always visible section
    items: [
      {
        title: "Tổng quan",
        url: "/admin",
        icon: LayoutDashboard,
        permissions: [], // Always visible
      },
      {
        title: "Bài viết",
        url: "/admin/posts",
        icon: FileText,
        permissions: [
          PERMISSIONS.POST_LIST_ALL,
          PERMISSIONS.POST_GET_ANY,
          PERMISSIONS.POST_CREATE,
        ],
      },
      {
        title: "Danh mục",
        url: "/admin/categories",
        icon: FolderOpen,
        permissions: [
          PERMISSIONS.CATEGORY_LIST_ALL,
          PERMISSIONS.CATEGORY_GET_ANY,
          PERMISSIONS.CATEGORY_CREATE,
        ],
      },
      {
        title: "Thẻ",
        url: "/admin/tags",
        icon: Tags,
        permissions: [
          PERMISSIONS.TAG_LIST_ALL,
          PERMISSIONS.TAG_GET_ANY,
          PERMISSIONS.TAG_CREATE,
        ],
      },
    ],
  },
  {
    title: "Hệ thống",
    permissions: [
      PERMISSIONS.USER_LIST_ALL,
      PERMISSIONS.GROUP_LIST_ALL,
      PERMISSIONS.TENANT_GET_ANY,
    ],
    items: [
      {
        title: "Người dùng",
        url: "/admin/users",
        icon: Users,
        permissions: [PERMISSIONS.USER_LIST_ALL, PERMISSIONS.USER_GET_ANY],
      },
      {
        title: "Nhóm quyền",
        url: "/admin/groups",
        icon: Shield,
        permissions: [PERMISSIONS.GROUP_LIST_ALL, PERMISSIONS.GROUP_GET_ANY],
      },
      {
        title: "Tenant",
        url: "/admin/tenants",
        icon: Building2,
        permissions: [PERMISSIONS.TENANT_GET_ANY, PERMISSIONS.TENANT_LIST_ALL],
      },
      {
        title: "Cài đặt",
        url: "/admin/settings",
        icon: Settings,
        permissions: [PERMISSIONS.GROUP_UPDATE_ANY], // Only admins can access settings
      },
    ],
  },
];

/**
 * Filter navigation items based on user permissions
 */
export function filterNavByPermissions(
  navGroups: NavGroup[],
  userPermissions: Set<string> | string[],
): NavGroup[] {
  const permSet =
    userPermissions instanceof Set ? userPermissions : new Set(userPermissions);

  return navGroups
    .map((group) => {
      // Check if user has permission to see this group
      const canSeeGroup =
        group.permissions.length === 0 ||
        group.permissions.some((p) => permSet.has(p));

      if (!canSeeGroup) return null;

      // Filter items based on permissions
      const filteredItems = group.items.filter((item) => {
        if (item.permissions.length === 0) return true;
        return item.permissions.some((p) => permSet.has(p));
      });

      if (filteredItems.length === 0) return null;

      return {
        ...group,
        items: filteredItems,
      };
    })
    .filter((group): group is NavGroup => group !== null);
}
