// Permission types based on the API response structure

export interface PermissionDto {
  id: string;
  createdDate: string;
  createdBy: string;
  version: number;
  resource: string;
  code: string;
  description?: string;
}

export interface GroupDto {
  id: string;
  createdDate: string;
  createdBy: string;
  version: number;
  code: string;
  groupName: string;
  description?: string;
  isSystem: boolean;
  permissions: PermissionDto[];
  tenantId?: string;
}

export interface AccountDto {
  id: string;
  createdDate: string;
  createdBy: string;
  version: number;
  username: string;
  email: string;
  status: string;
  isSystem: boolean;
  groups: GroupDto[];
  tenantId?: string;
}

export interface UserWithPermissionsDto {
  id: string;
  createdDate: string;
  createdBy: string;
  version: number;
  account: AccountDto;
  fullName: string;
  avatarUrl?: string;
}

// Group Template types
export interface GroupTemplateRole {
  code: string;
  name: string;
  description: string;
  permissions: string[];
}

export interface GroupTemplateDto {
  id: string;
  createdDate: string;
  createdBy: string;
  version: number;
  templateName: string;
  description: string;
  isDefault: boolean;
  configJson: GroupTemplateRole[];
}

// Permission codes enum for type safety
export const PERMISSIONS = {
  // Group permissions
  GROUP_LIST_ALL: "group:list:all",
  GROUP_GET_ANY: "group:get:any",
  GROUP_CREATE: "group:create",
  GROUP_UPDATE_ANY: "group:update:any",
  GROUP_UPDATE_PERMISSIONS: "group:update-permissions:any",
  GROUP_UPDATE_STATUS: "group:update-status:any",

  // Permission management
  PERMISSION_LIST_ALL: "permission:list:all",
  PERMISSION_GET_ANY: "permission:get:any",

  // File permissions
  FILE_LIST_ALL: "file:list:all",
  FILE_GET_ANY: "file:get:any",
  FILE_UPLOAD_INTERNAL: "file:upload:internal",
  FILE_DOWNLOAD_INTERNAL: "file:download:internal",
  FILE_DELETE_ANY: "file:delete:any",

  // User permissions
  USER_LIST_ALL: "user:list:all",
  USER_GET_ANY: "user:get:any",
  USER_UPDATE_GROUPS: "user:update-groups:any",
  USER_UPDATE_STATUS: "user:update-status:any",

  // Tenant permissions
  TENANT_GET_ANY: "tenant:get:any",
  TENANT_LIST_ALL: "tenant:list:all",
  TENANT_CREATE: "tenant:create",
  TENANT_UPDATE_ANY: "tenant:update:any",
  TENANT_DELETE_ANY: "tenant:delete:any",

  // Group template permissions
  GROUP_TEMPLATE_LIST_ALL: "group-template:list:all",
  GROUP_TEMPLATE_GET_ANY: "group-template:get:any",

  // Category permissions
  CATEGORY_LIST_ALL: "category:list:all",
  CATEGORY_GET_ANY: "category:get:any",
  CATEGORY_CREATE: "category:create",
  CATEGORY_UPDATE_ANY: "category:update:any",
  CATEGORY_DELETE_ANY: "category:delete:any",

  // Tag permissions
  TAG_LIST_ALL: "tag:list:all",
  TAG_GET_ANY: "tag:get:any",
  TAG_CREATE: "tag:create",
  TAG_UPDATE_ANY: "tag:update:any",
  TAG_DELETE_ANY: "tag:delete:any",

  // Post permissions
  POST_LIST_ALL: "post:list:all",
  POST_GET_ANY: "post:get:any",
  POST_CREATE: "post:create",
  POST_UPDATE_ANY: "post:update:any",
  POST_UPDATE_OWN: "post:update:own",
  POST_UPDATE_REVIEW: "post:update:review",
  POST_UPDATE_HOTFIX: "post:update:hotfix",
  POST_DELETE_ANY: "post:delete:any",
  POST_SUBMIT: "post:submit",
  POST_CANCEL: "post:cancel",
  POST_APPROVE: "post:approve",
  POST_REJECT: "post:reject",
  POST_PUBLISH: "post:publish",
  POST_UNPUBLISH: "post:unpublish",
  POST_HIDE: "post:hide",
  POST_RESTORE: "post:restore",
  POST_CLONE_INTERNAL: "post:clone:internal",
  POST_CLONE_CROSS_TENANT: "post:clone:cross-tenant",
  POST_EXPORT_DOCX: "post:export-docx",
  POST_EXPORT_PDF: "post:export-pdf",
  POST_EXPORT_ZIP: "post:export-zip",
  POST_ASSIGN_REVIEWER: "post:assign:reviewer",
  POST_ASSIGN_CONTRIBUTOR: "post:assign:contributor",

  // Post history permissions
  POST_HISTORY_LIST_ALL: "post-history:list:all",
  POST_HISTORY_GET_ANY: "post-history:get:any",
} as const;

export type PermissionCode = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];
