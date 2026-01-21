'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { 
  Shield, 
  Users, 
  Lock,
  Plus,
  MoreHorizontal,
  Edit,
  Trash2,
  ChevronRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'

interface Group {
  id: string
  name: string
  code: string
  description: string
  userCount: number
  permissionCount: number
  isSystem: boolean
}

const mockGroups: Group[] = [
  {
    id: '1',
    name: 'Quản trị viên',
    code: 'SYSTEM_ADMIN',
    description: 'Toàn quyền trên hệ thống',
    userCount: 3,
    permissionCount: 50,
    isSystem: true,
  },
  {
    id: '2',
    name: 'Biên tập viên',
    code: 'EDITOR',
    description: 'Quản lý và duyệt bài viết',
    userCount: 15,
    permissionCount: 20,
    isSystem: false,
  },
  {
    id: '3',
    name: 'Tác giả',
    code: 'AUTHOR',
    description: 'Tạo và quản lý bài viết cá nhân',
    userCount: 45,
    permissionCount: 10,
    isSystem: false,
  },
  {
    id: '4',
    name: 'Người dùng',
    code: 'USER',
    description: 'Quyền cơ bản',
    userCount: 200,
    permissionCount: 5,
    isSystem: true,
  },
]

export default function GroupsPage() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <div className="size-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
            <Shield className="size-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Nhóm quyền</h1>
            <p className="text-muted-foreground">
              Quản lý phân quyền người dùng
            </p>
          </div>
        </div>
        <Button
          className="rounded-3xl"
          //   effect="expandIcon"
          //   icon={Plus}
          // iconPlacement="left"
        >
          Tạo nhóm
        </Button>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockGroups.map((group, index) => (
          <motion.div
            key={group.id}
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
                <div className="size-12 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center">
                  <Shield className="size-6 text-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{group.name}</h3>
                    {group.isSystem && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                        Hệ thống
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground font-mono">{group.code}</p>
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
                    <Edit className="size-4 mr-2" />
                    Chỉnh sửa
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Lock className="size-4 mr-2" />
                    Phân quyền
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="text-destructive"
                    disabled={group.isSystem}
                  >
                    <Trash2 className="size-4 mr-2" />
                    Xóa
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
              {group.description}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-border/50">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Users className="size-4" />
                  <span>{group.userCount} người dùng</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Lock className="size-4" />
                  <span>{group.permissionCount} quyền</span>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="rounded-xl">
                Chi tiết
                <ChevronRight className="size-4 ml-1" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
