'use client'

import { useCallback, useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { DataTable, DataTablePagination, DataTableFilter, type Column } from '@/components/data-table'
import { usersApi, type UsersQueryParams } from '@/features/users/api'
import type { UserDto } from '@/types/api.types'
import { UserStatus } from '@/types/api.types'
import { 
  MoreHorizontal,
  Users,
  Shield,
  Ban,
  CheckCircle,
  Mail,
  User,
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'

const statusFilterOptions = [
  { value: UserStatus.ACTIVE, label: 'Hoạt động' },
  { value: UserStatus.INACTIVE, label: 'Khóa' },
]

const statusConfig = {
  [UserStatus.ACTIVE]: {
    label: 'Hoạt động',
    color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    icon: CheckCircle,
  },
  [UserStatus.INACTIVE]: {
    label: 'Khóa',
    color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    icon: Ban,
  },
  [UserStatus.DELETED]: {
    label: 'Đã xóa',
    color: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400',
    icon: Ban,
  },
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date)
}

export default function UsersPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [users, setUsers] = useState<UserDto[]>([])
  const [totalElements, setTotalElements] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  const getQueryParams = useCallback((): UsersQueryParams => {
    return {
      page: parseInt(searchParams.get('page') || '0'),
      size: parseInt(searchParams.get('size') || '10'),
      sort: searchParams.get('sort') || 'createdDate,desc',
      fullName: searchParams.get('q') || undefined,
      status: searchParams.get('status') || undefined,
    }
  }, [searchParams])

  const queryParams = getQueryParams()

  const fetchUsers = useCallback(async () => {
    setIsLoading(true)
    try {
      const response = await usersApi.getAll(queryParams)
      if (response.result && response.data) {
        setUsers(response.data.content)
        setTotalElements(response.data.totalElements)
        setTotalPages(response.data.totalPages)
      }
    } catch (error) {
      console.error('Failed to fetch users:', error)
    } finally {
      setIsLoading(false)
    }
  }, [queryParams])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  const updateQueryParams = useCallback((updates: Partial<UsersQueryParams & { q?: string }>) => {
    const params = new URLSearchParams(searchParams.toString())
    Object.entries(updates).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.set(key, String(value))
      } else {
        params.delete(key)
      }
    })
    router.push(`?${params.toString()}`)
  }, [searchParams, router])

  const columns: Column<UserDto>[] = [
    {
      key: 'user',
      header: 'Người dùng',
      render: (user) => (
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center overflow-hidden">
            {user.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.fullName} className="size-full object-cover" />
            ) : (
              <User className="size-5 text-primary" />
            )}
          </div>
          <div>
            <p className="font-medium">{user.fullName}</p>
            <p className="text-xs text-muted-foreground">@{user.username}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'email',
      header: 'Email',
      render: (user) => (
        <div className="flex items-center gap-2 text-muted-foreground">
          <Mail className="size-4" />
          <span className="text-sm">{user.email}</span>
        </div>
      ),
    },
    {
      key: 'groups',
      header: 'Nhóm quyền',
      render: (user) => (
        <div className="flex flex-wrap gap-1">
          {user.groupNames?.slice(0, 2).map((group) => (
            <span
              key={group}
              className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary"
            >
              {group}
            </span>
          ))}
          {(user.groupNames?.length || 0) > 2 && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
              +{(user.groupNames?.length || 0) - 2}
            </span>
          )}
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Trạng thái',
      width: '120px',
      render: (user) => {
        const config = statusConfig[user.status] || statusConfig[UserStatus.ACTIVE]
        const Icon = config.icon
        return (
          <span className={cn(
            'inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded-full',
            config.color
          )}>
            <Icon className="size-3" />
            {config.label}
          </span>
        )
      },
    },
    {
      key: 'createdDate',
      header: 'Ngày tạo',
      width: '100px',
      sortable: true,
      render: (user) => (
        <span className="text-sm text-muted-foreground">
          {formatDate(user.createdDate)}
        </span>
      ),
    },
    {
      key: 'actions',
      header: '',
      width: '60px',
      render: (user) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="size-8">
              <MoreHorizontal className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <User className="size-4 mr-2" />
              Xem chi tiết
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Shield className="size-4 mr-2" />
              Phân quyền
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {user.status === UserStatus.ACTIVE ? (
              <DropdownMenuItem className="text-destructive">
                <Ban className="size-4 mr-2" />
                Khóa tài khoản
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem>
                <CheckCircle className="size-4 mr-2" />
                Mở khóa
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <div className="size-12 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center">
            <Users className="size-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Quản lý Người dùng</h1>
            <p className="text-muted-foreground">
              {totalElements} người dùng trong hệ thống
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={cn(
          'bg-card/50 backdrop-blur-sm',
          'border border-border/50',
          'rounded-3xl p-6'
        )}
      >
        <DataTableFilter
          searchValue={searchParams.get('q') || ''}
          onSearchChange={(q) => updateQueryParams({ q, page: 0 })}
          searchPlaceholder="Tìm kiếm người dùng..."
          filters={[
            {
              key: 'status',
              label: 'Trạng thái',
              options: statusFilterOptions,
              value: queryParams.status,
              onChange: (status) => updateQueryParams({ status, page: 0 }),
            },
          ]}
          onReset={() => router.push('/admin/users')}
          className="mb-6"
        />

        <DataTable
          data={users}
          columns={columns}
          keyExtractor={(user) => user.id}
          isLoading={isLoading}
          emptyMessage="Chưa có người dùng nào"
        />

        {totalPages > 0 && (
          <DataTablePagination
            currentPage={queryParams.page || 0}
            totalPages={totalPages}
            totalElements={totalElements}
            pageSize={queryParams.size || 10}
            onPageChange={(page) => updateQueryParams({ page })}
            onPageSizeChange={(size) => updateQueryParams({ size, page: 0 })}
            className="mt-6"
          />
        )}
      </motion.div>
    </div>
  )
}
