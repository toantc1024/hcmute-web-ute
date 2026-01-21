'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { 
  Building2, 
  Globe,
  Users,
  FileText,
  Plus,
  MoreHorizontal,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  ExternalLink,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'

interface Tenant {
  id: string
  code: string
  description: string
  status: 'active' | 'inactive'
  userCount: number
  postCount: number
  isMain: boolean
}

const mockTenants: Tenant[] = [
  {
    id: '1',
    code: 'main',
    description: 'Website chính của trường',
    status: 'active',
    userCount: 150,
    postCount: 892,
    isMain: true,
  },
  {
    id: '2',
    code: 'fit',
    description: 'Khoa Công nghệ Thông tin',
    status: 'active',
    userCount: 45,
    postCount: 234,
    isMain: false,
  },
  {
    id: '3',
    code: 'fee',
    description: 'Khoa Điện - Điện tử',
    status: 'active',
    userCount: 38,
    postCount: 189,
    isMain: false,
  },
  {
    id: '4',
    code: 'fme',
    description: 'Khoa Cơ khí',
    status: 'inactive',
    userCount: 25,
    postCount: 156,
    isMain: false,
  },
]

export default function TenantsPage() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <div className="size-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
            <Building2 className="size-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Quản lý Tenant</h1>
            <p className="text-muted-foreground">
              Quản lý các đơn vị/khoa trong hệ thống
            </p>
          </div>
        </div>
        <Button
          className="rounded-3xl"
          effect="expandIcon"
          icon={Plus}
          iconPlacement="left"
        >
          Tạo tenant
        </Button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {mockTenants.map((tenant, index) => (
          <motion.div
            key={tenant.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={cn(
              'bg-card/50 backdrop-blur-sm',
              'border border-border/50',
              'rounded-3xl p-6',
              'hover:shadow-lg hover:border-primary/20',
              'transition-all duration-300'
            )}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={cn(
                  'size-14 rounded-2xl flex items-center justify-center',
                  tenant.isMain 
                    ? 'bg-gradient-to-br from-primary to-primary/80' 
                    : 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20'
                )}>
                  {tenant.isMain ? (
                    <Globe className="size-7 text-primary-foreground" />
                  ) : (
                    <Building2 className="size-7 text-primary" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold uppercase">{tenant.code}</h3>
                    {tenant.isMain && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary text-primary-foreground">
                        Chính
                      </span>
                    )}
                    <span className={cn(
                      'inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full',
                      tenant.status === 'active'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                        : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    )}>
                      {tenant.status === 'active' ? (
                        <CheckCircle className="size-3" />
                      ) : (
                        <XCircle className="size-3" />
                      )}
                      {tenant.status === 'active' ? 'Hoạt động' : 'Khóa'}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {tenant.description}
                  </p>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="size-8">
                    <MoreHorizontal className="size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <ExternalLink className="size-4 mr-2" />
                    Truy cập
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Edit className="size-4 mr-2" />
                    Chỉnh sửa
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="text-destructive"
                    disabled={tenant.isMain}
                  >
                    <Trash2 className="size-4 mr-2" />
                    Xóa
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="flex items-center gap-6 pt-4 border-t border-border/50">
              <div className="flex items-center gap-2">
                <div className="size-8 rounded-xl bg-muted flex items-center justify-center">
                  <Users className="size-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-lg font-semibold">{tenant.userCount}</p>
                  <p className="text-xs text-muted-foreground">Người dùng</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-8 rounded-xl bg-muted flex items-center justify-center">
                  <FileText className="size-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-lg font-semibold">{tenant.postCount}</p>
                  <p className="text-xs text-muted-foreground">Bài viết</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
