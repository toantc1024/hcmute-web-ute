// Permission types
export * from "@/types/permission.types";

// Permission utilities
export * from "@/lib/permissions";

// Sidebar configuration
export * from "@/lib/sidebar-config";

// Hooks
export { usePermissions, useCanAccess } from "@/hooks/use-permissions";

// Components
export {
  PermissionGuard,
  withPermissions,
} from "@/components/auth/permission-guard";
