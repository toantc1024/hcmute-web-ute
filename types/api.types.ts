export interface BaseDto {
  id: string
  createdDate: string
  createdBy: string
  version: number
}

export enum UserStatus {
  ACTIVE = '1',
  INACTIVE = '0',
  DELETED = '-1',
}

export enum PostStatus {
  DRAFT = 0,
  PENDING = 1,
  APPROVED_BY_UNIT_EDITOR = 2,
  APPROVED_BY_UNIT_LEADER = 3,
  APPROVED_BY_UNIT_ADMIN = 4,
  APPROVED_BY_SCHOOL_EDITOR = 5,
  APPROVED_BY_SCHOOL_LEADER = 6,
  APPROVED_BY_SCHOOL_ADMIN = 7,
  WAITING_PUBLISH = 8,
  PUBLISHED = 9,
  REJECTED = 10,
  HIDDEN = 11,
}

export enum AuthorType {
  OWNER = '0',
  CONTRIBUTOR = '1',
}

export enum ReviewLevel {
  UNIT_EDITOR = 0,
  UNIT_LEADER = 1,
  UNIT_ADMIN = 2,
  SCHOOL_EDITOR = 3,
  SCHOOL_LEADER = 4,
  SCHOOL_ADMIN = 5,
}

export enum ReviewStatus {
  PENDING = 0,
  APPROVED = 1,
  REJECTED = 2,
}

export enum ContentFormat {
  MARKDOWN = '0',
  HTML = '1',
  PUCK = '2',
}

export interface UserDto extends BaseDto {
  username: string
  email: string
  fullName: string
  avatarUrl?: string
  status: UserStatus
  isSystem: boolean
  isSuperAdmin: boolean
  groupNames?: string[]
}

export interface CategoryDto extends BaseDto {
  name: string
  slug: string
  description?: string
  parentId?: string
  tenantId: string
}

export interface TagDto extends BaseDto {
  name: string
  slug: string
  description?: string
  tenantId: string
}

export interface PostAuthorDto {
  userId: string
  fullName: string
  avatarUrl?: string
  authorType: AuthorType
}

export interface PostReviewerDto {
  userId: string
  fullName: string
  avatarUrl?: string
  reviewLevel: ReviewLevel
  status: ReviewStatus
}

export interface PostDto extends BaseDto {
  title: string
  slug: string
  coverImageUrl?: string
  photoCredit?: string
  metaTitle?: string
  metaDescription?: string
  status: PostStatus
  publishedAt?: string
  viewCount: number
  authorId: string
  authors: PostAuthorDto[]
  reviewers: PostReviewerDto[]
  tenantId: string
  allowCloning: boolean
  description?: string
  content?: string
  contentFormat?: ContentFormat
  categories?: CategoryDto[]
  tags?: TagDto[]
}

export interface GroupDto extends BaseDto {
  code: string
  groupName: string
  description?: string
  isSystem: boolean
  permissions: PermissionDto[]
}

export interface PermissionDto extends BaseDto {
  code: string
  resource: string
  action: string
  description?: string
}

export interface TenantDto extends BaseDto {
  code: string
  description?: string
  status: UserStatus
}



export interface CreatePostRequest {
  title: string
  description?: string
  content?: string
  contentFormat?: ContentFormat
  coverImageUrl?: string
  photoCredit?: string
  metaTitle?: string
  metaDescription?: string
  categoryIds?: string[]
  tagIds?: string[]
  allowCloning?: boolean
}

export interface UpdatePostRequest extends CreatePostRequest {
  version: number
}

export interface CreateCategoryRequest {
  name: string
  slug?: string
  description?: string
  parentId?: string
}

export interface UpdateCategoryRequest extends CreateCategoryRequest {
  version: number
}

export interface CreateTagRequest {
  name: string
  slug?: string
  description?: string
}

export interface UpdateTagRequest extends CreateTagRequest {
  version: number
}
