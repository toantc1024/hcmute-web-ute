'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { PostStatus } from '@/types/api.types'
import { 
  FileEdit, 
  Clock, 
  CheckCircle, 
  Globe, 
  ArrowRight,
} from 'lucide-react'

interface WorkflowStep {
  status: PostStatus[]
  label: string
  icon: React.ElementType
  description: string
}

const workflowSteps: WorkflowStep[] = [
  {
    status: [PostStatus.DRAFT],
    label: 'Bản nháp',
    icon: FileEdit,
    description: 'Soạn thảo nội dung',
  },
  {
    status: [
      PostStatus.PENDING, 
      PostStatus.APPROVED_BY_UNIT_EDITOR, 
      PostStatus.APPROVED_BY_UNIT_LEADER, 
      PostStatus.APPROVED_BY_UNIT_ADMIN,
      PostStatus.APPROVED_BY_SCHOOL_EDITOR,
      PostStatus.APPROVED_BY_SCHOOL_LEADER,
      PostStatus.APPROVED_BY_SCHOOL_ADMIN
    ],
    label: 'Duyệt bài',
    icon: Clock,
    description: 'Chờ phê duyệt',
  },
  {
    status: [PostStatus.WAITING_PUBLISH],
    label: 'Chờ xuất bản',
    icon: CheckCircle,
    description: 'Đã duyệt xong',
  },
  {
    status: [PostStatus.PUBLISHED],
    label: 'Xuất bản',
    icon: Globe,
    description: 'Công khai',
  },
]

interface PostWorkflowProgressProps {
  currentStatus: PostStatus
  className?: string
}

function getStepIndex(status: PostStatus): number {
  const index = workflowSteps.findIndex(step => step.status.includes(status))
  return index >= 0 ? index : 0
}

function getStepProgress(status: PostStatus): number {
  if (status === PostStatus.REJECTED) return -1
  
  const stepIndex = getStepIndex(status)
  
  if (stepIndex === 1) {
    if (status === PostStatus.PENDING) return 0
    if (status === PostStatus.APPROVED_BY_UNIT_EDITOR) return 15
    if (status === PostStatus.APPROVED_BY_UNIT_LEADER) return 30
    if (status === PostStatus.APPROVED_BY_UNIT_ADMIN) return 45
    if (status === PostStatus.APPROVED_BY_SCHOOL_EDITOR) return 60
    if (status === PostStatus.APPROVED_BY_SCHOOL_LEADER) return 75
    if (status === PostStatus.APPROVED_BY_SCHOOL_ADMIN) return 90
  }
  
  return stepIndex
}

export function PostWorkflowProgress({ currentStatus, className }: PostWorkflowProgressProps) {
  const currentStepIndex = getStepIndex(currentStatus)
  const isRejected = currentStatus === PostStatus.REJECTED

  return (
    <div className={cn('w-full', className)}>
      <div className="flex items-center justify-between relative">
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-muted -z-10" />
        <motion.div 
          className="absolute top-5 left-0 h-0.5 bg-primary -z-10"
          initial={{ width: '0%' }}
          animate={{ 
            width: isRejected ? '0%' : `${(currentStepIndex / (workflowSteps.length - 1)) * 100}%` 
          }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />

        {workflowSteps.map((step, index) => {
          const isCompleted = !isRejected && currentStepIndex > index
          const isCurrent = !isRejected && currentStepIndex === index
          const Icon = step.icon

          return (
            <div key={step.label} className="flex flex-col items-center relative z-10">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  'size-10 rounded-full flex items-center justify-center transition-all duration-300',
                  isCompleted && 'bg-primary text-primary-foreground',
                  isCurrent && 'bg-primary text-primary-foreground ring-4 ring-primary/20',
                  !isCompleted && !isCurrent && 'bg-muted text-muted-foreground',
                  isRejected && 'bg-destructive/10 text-destructive'
                )}
              >
                <Icon className="size-5" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.2 }}
                className="mt-3 text-center"
              >
                <p className={cn(
                  'text-sm font-medium',
                  (isCompleted || isCurrent) && 'text-foreground',
                  !isCompleted && !isCurrent && 'text-muted-foreground'
                )}>
                  {step.label}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {step.description}
                </p>
              </motion.div>
            </div>
          )
        })}
      </div>

      {isRejected && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 rounded-2xl bg-destructive/10 border border-destructive/20"
        >
          <p className="text-sm text-destructive font-medium">
            Bài viết đã bị từ chối. Vui lòng chỉnh sửa và gửi lại.
          </p>
        </motion.div>
      )}
    </div>
  )
}

interface PostWorkflowCompactProps {
  currentStatus: PostStatus
  className?: string
}

export function PostWorkflowCompact({ currentStatus, className }: PostWorkflowCompactProps) {
  const currentStepIndex = getStepIndex(currentStatus)
  const isRejected = currentStatus === PostStatus.REJECTED

  return (
    <div className={cn('flex items-center gap-2', className)}>
      {workflowSteps.map((step, index) => {
        const isCompleted = !isRejected && currentStepIndex > index
        const isCurrent = !isRejected && currentStepIndex === index
        const Icon = step.icon

        return (
          <div key={step.label} className="flex items-center">
            <div
              className={cn(
                'size-6 rounded-full flex items-center justify-center transition-all',
                isCompleted && 'bg-primary text-primary-foreground',
                isCurrent && 'bg-primary text-primary-foreground ring-2 ring-primary/20',
                !isCompleted && !isCurrent && 'bg-muted text-muted-foreground',
                isRejected && index === 0 && 'bg-destructive text-destructive-foreground'
              )}
            >
              <Icon className="size-3" />
            </div>
            {index < workflowSteps.length - 1 && (
              <ArrowRight className={cn(
                'size-4 mx-1',
                isCompleted ? 'text-primary' : 'text-muted-foreground/50'
              )} />
            )}
          </div>
        )
      })}
    </div>
  )
}
