'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import {
  FileText,
  Users,
  Eye,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  BarChart3,
  FolderOpen,
  Tags,
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/stores/auth.store'

interface StatCard {
  title: string
  value: string
  change: string
  changeType: 'positive' | 'negative' | 'neutral'
  icon: React.ElementType
  color: string
  href: string
}

const statCards: StatCard[] = [
  {
    title: 'Tổng bài viết',
    value: '1,234',
    change: '+12%',
    changeType: 'positive',
    icon: FileText,
    color: 'from-blue-500 to-blue-600',
    href: '/admin/posts',
  },
  {
    title: 'Đang chờ duyệt',
    value: '23',
    change: '+5',
    changeType: 'neutral',
    icon: Clock,
    color: 'from-amber-500 to-orange-500',
    href: '/admin/posts?status=pending',
  },
  {
    title: 'Đã xuất bản',
    value: '892',
    change: '+8%',
    changeType: 'positive',
    icon: CheckCircle2,
    color: 'from-emerald-500 to-green-500',
    href: '/admin/posts?status=published',
  },
  {
    title: 'Lượt xem',
    value: '45.2K',
    change: '+24%',
    changeType: 'positive',
    icon: Eye,
    color: 'from-violet-500 to-purple-600',
    href: '/admin/analytics',
  },
]

interface QuickAction {
  title: string
  description: string
  icon: React.ElementType
  color: string
  href: string
}

const quickActions: QuickAction[] = [
  {
    title: 'Tạo bài viết mới',
    description: 'Bắt đầu viết bài mới',
    icon: FileText,
    color: 'from-blue-500 to-cyan-500',
    href: '/admin/posts/new',
  },
  {
    title: 'Quản lý danh mục',
    description: 'Thêm, sửa danh mục',
    icon: FolderOpen,
    color: 'from-emerald-500 to-teal-500',
    href: '/admin/categories',
  },
  {
    title: 'Quản lý thẻ',
    description: 'Tổ chức nội dung',
    icon: Tags,
    color: 'from-violet-500 to-purple-500',
    href: '/admin/tags',
  },
  {
    title: 'Thống kê',
    description: 'Xem báo cáo chi tiết',
    icon: BarChart3,
    color: 'from-rose-500 to-pink-500',
    href: '/admin/analytics',
  },
]

interface RecentPost {
  id: string
  title: string
  status: 'draft' | 'pending' | 'published' | 'rejected'
  author: string
  date: string
}

const recentPosts: RecentPost[] = [
  { id: '1', title: 'Thông báo tuyển sinh năm 2026', status: 'published', author: 'Admin', date: '2 giờ trước' },
  { id: '2', title: 'Hội thảo khoa học quốc tế', status: 'pending', author: 'Phòng KHCN', date: '5 giờ trước' },
  { id: '3', title: 'Kết quả xét tuyển đợt 1', status: 'draft', author: 'Phòng Đào tạo', date: '1 ngày trước' },
  { id: '4', title: 'Lễ kỷ niệm 60 năm thành lập', status: 'published', author: 'Admin', date: '2 ngày trước' },
  { id: '5', title: 'Chương trình học bổng mới', status: 'rejected', author: 'Phòng CTSV', date: '3 ngày trước' },
]

const statusConfig = {
  draft: { label: 'Bản nháp', color: 'bg-muted text-muted-foreground' },
  pending: { label: 'Chờ duyệt', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  published: { label: 'Đã xuất bản', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' },
  rejected: { label: 'Từ chối', color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
}

function GlassCard({
  card,
  index,
}: {
  card: StatCard
  index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link href={card.href}>
        <div className={cn(
          'group relative overflow-hidden',
          'bg-card/50 backdrop-blur-sm',
          'border border-border/50',
          'rounded-3xl p-6',
          'hover:shadow-lg hover:border-primary/20',
          'transition-all duration-300'
        )}>
          <div
            className={cn(
              'absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl transform translate-x-8 -translate-y-8 transition-opacity',
              `bg-gradient-to-br ${card.color}`,
              'opacity-10 group-hover:opacity-20'
            )}
          />

          <div
            className={cn(
              'w-14 h-14 rounded-2xl shadow-lg flex items-center justify-center mb-4',
              `bg-gradient-to-br ${card.color}`
            )}
          >
            <card.icon className="h-7 w-7 text-white" />
          </div>

          <h3 className="text-sm font-medium text-muted-foreground mb-1">
            {card.title}
          </h3>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">{card.value}</span>
            <span
              className={cn(
                'text-sm font-medium',
                card.changeType === 'positive' && 'text-emerald-500',
                card.changeType === 'negative' && 'text-red-500',
                card.changeType === 'neutral' && 'text-amber-500'
              )}
            >
              {card.change}
            </span>
          </div>

          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <ArrowUpRight className="size-5 text-primary" />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

function QuickActionCard({
  action,
  index,
}: {
  action: QuickAction
  index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 + index * 0.1 }}
    >
      <Link href={action.href}>
        <div className={cn(
          'group relative overflow-hidden',
          'bg-card/50 backdrop-blur-sm',
          'border border-border/50',
          'rounded-3xl p-6',
          'hover:shadow-lg hover:border-primary/20',
          'transition-all duration-300'
        )}>
          <div
            className={cn(
              'absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl transform translate-x-6 -translate-y-6 transition-opacity',
              `bg-gradient-to-br ${action.color}`,
              'opacity-10 group-hover:opacity-20'
            )}
          />

          <div
            className={cn(
              'w-12 h-12 rounded-2xl shadow-md flex items-center justify-center mb-4',
              `bg-gradient-to-br ${action.color}`
            )}
          >
            <action.icon className="h-6 w-6 text-white" />
          </div>

          <h3 className="text-base font-semibold mb-1 group-hover:text-primary transition-colors">
            {action.title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {action.description}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}

export default function AdminDashboardPage() {
  const { user } = useAuthStore()

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold mb-2">
          Xin chào, {user?.fullName?.split(' ').pop() || 'Admin'}! 👋
        </h1>
        <p className="text-muted-foreground">
          Đây là tổng quan hoạt động của hệ thống hôm nay.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => (
          <GlassCard key={card.title} card={card} index={index} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2"
        >
          <div className={cn(
            'bg-card/50 backdrop-blur-sm',
            'border border-border/50',
            'rounded-3xl p-6'
          )}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Bài viết gần đây</h2>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/admin/posts">
                  Xem tất cả
                  <ArrowUpRight className="size-4 ml-1" />
                </Link>
              </Button>
            </div>

            <div className="space-y-4">
              {recentPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  className="flex items-center justify-between p-4 rounded-2xl hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium truncate">{post.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {post.author} • {post.date}
                    </p>
                  </div>
                  <span className={cn(
                    'text-xs font-medium px-3 py-1 rounded-full flex-shrink-0 ml-4',
                    statusConfig[post.status].color
                  )}>
                    {statusConfig[post.status].label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className={cn(
            'bg-card/50 backdrop-blur-sm',
            'border border-border/50',
            'rounded-3xl p-6 h-full'
          )}>
            <h2 className="text-xl font-semibold mb-6">Thao tác nhanh</h2>
            <div className="grid grid-cols-1 gap-4">
              {quickActions.map((action, index) => (
                <QuickActionCard key={action.title} action={action} index={index} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
