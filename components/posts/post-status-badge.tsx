'use client'

import { cn } from '@/lib/utils'
import { PostStatus } from '@/types/api.types'
import { 
  FileEdit, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Globe, 
  Archive,
  Send,
  CheckCheck,
  Sparkles,
} from 'lucide-react'

interface PostStatusBadgeProps {
  status: PostStatus
  className?: string
}

const statusConfig: Record<PostStatus, { label: string; color: string; icon: React.ElementType }> = {
  [PostStatus.DRAFT]: {
    label: 'Bản nháp',
    color: 'bg-muted text-muted-foreground',
    icon: FileEdit,
  },
  [PostStatus.PENDING]: {
    label: 'Chờ duyệt',
    color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    icon: Clock,
  },
  [PostStatus.APPROVED_BY_UNIT_EDITOR]: {
    label: 'BTV đơn vị đã duyệt',
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    icon: CheckCircle,
  },
  [PostStatus.APPROVED_BY_UNIT_LEADER]: {
    label: 'Lãnh đạo đơn vị đã duyệt',
    color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    icon: CheckCheck,
  },
  [PostStatus.APPROVED_BY_UNIT_ADMIN]: {
    label: 'Quản trị đơn vị đã duyệt',
    color: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
    icon: Sparkles,
  },
  [PostStatus.APPROVED_BY_SCHOOL_EDITOR]: {
    label: 'BTV trường đã duyệt',
    color: 'bg-blue-200 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
    icon: CheckCircle,
  },
  [PostStatus.APPROVED_BY_SCHOOL_LEADER]: {
    label: 'Lãnh đạo trường đã duyệt',
    color: 'bg-indigo-200 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300',
    icon: CheckCheck,
  },
  [PostStatus.APPROVED_BY_SCHOOL_ADMIN]: {
    label: 'Admin trường đã duyệt',
    color: 'bg-violet-200 text-violet-800 dark:bg-violet-900/50 dark:text-violet-300',
    icon: Sparkles,
  },
  [PostStatus.PUBLISHED]: {
    label: 'Đã xuất bản',
    color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    icon: Globe,
  },
  [PostStatus.REJECTED]: {
    label: 'Từ chối',
    color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    icon: XCircle,
  },
  [PostStatus.HIDDEN]: {
    label: 'Đã ẩn',
    color: 'bg-slate-100 text-slate-700 dark:bg-slate-900/30 dark:text-slate-400',
    icon: Archive,
  },
  [PostStatus.WAITING_PUBLISH]: {
    label: 'Chờ xuất bản',
    color: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
    icon: Send,
  },
}

export function PostStatusBadge({ status, className }: PostStatusBadgeProps) {
  const config = statusConfig[status] || statusConfig[PostStatus.DRAFT]
  const Icon = config.icon

  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full',
      config.color,
      className
    )}>
      <Icon className="size-3.5" />
      {config.label}
    </span>
  )
}

export function getStatusLabel(status: PostStatus): string {
  return statusConfig[status]?.label || 'Không xác định'
}

export function getStatusColor(status: PostStatus): string {
  return statusConfig[status]?.color || statusConfig[PostStatus.DRAFT].color
}
