'use client'

import { useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { DataTable, DataTablePagination, DataTableFilter, type Column } from '@/components/data-table'
import { PostStatusBadge } from '@/components/posts/post-status-badge'
import { PostWorkflowCompact } from '@/components/posts/post-workflow-progress'
import { usePostsQuery } from '@/features/posts/hooks'
import type { PostDto } from '@/types/api.types'
import { PostStatus } from '@/types/api.types'
import { 
  Plus, 
  Eye, 
  Edit, 
  MoreHorizontal,
  FileText,
  Calendar,
  User,
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import Link from 'next/link'

const statusFilterOptions = [
  { value: String(PostStatus.DRAFT), label: 'Bản nháp' },
  { value: String(PostStatus.PENDING), label: 'Chờ duyệt' },
  { value: String(PostStatus.APPROVED_BY_UNIT_EDITOR), label: 'BTV đơn vị đã duyệt' },
  { value: String(PostStatus.APPROVED_BY_UNIT_LEADER), label: 'Lãnh đạo đơn vị đã duyệt' },
  { value: String(PostStatus.PUBLISHED), label: 'Đã xuất bản' },
  { value: String(PostStatus.REJECTED), label: 'Từ chối' },
  { value: String(PostStatus.HIDDEN), label: 'Đã ẩn' },
]

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('vi-VN', { 
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

function getAuthorName(post: PostDto): string {
  const owner = post.authors?.find(a => a.authorType === '0')
  return owner?.fullName || 'Không xác định'
}

export default function PostsListPage() {
  const router = useRouter()
  const {
    posts,
    totalElements,
    totalPages,
    isLoading,
    error,
    queryParams,
    updateQueryParams,
    refetch,
  } = usePostsQuery()

  const handleSearchChange = useCallback((q: string) => {
    updateQueryParams({ q, page: 0 })
  }, [updateQueryParams])

  const handleStatusChange = useCallback((status: string) => {
    updateQueryParams({ status: status || undefined, page: 0 })
  }, [updateQueryParams])

  const handlePageChange = useCallback((page: number) => {
    updateQueryParams({ page })
  }, [updateQueryParams])

  const handlePageSizeChange = useCallback((size: number) => {
    updateQueryParams({ size, page: 0 })
  }, [updateQueryParams])

  const handleSort = useCallback((column: string) => {
    const currentSort = queryParams.sort || 'createdDate,desc'
    const [currentColumn, currentDir] = currentSort.split(',')
    
    let newDir = 'asc'
    if (currentColumn === column) {
      newDir = currentDir === 'asc' ? 'desc' : 'asc'
    }
    
    updateQueryParams({ sort: `${column},${newDir}` })
  }, [queryParams.sort, updateQueryParams])

  const handleResetFilters = useCallback(() => {
    router.push('/admin/posts')
  }, [router])

  const columns: Column<PostDto>[] = [
    {
      key: 'title',
      header: 'Tiêu đề',
      sortable: true,
      render: (post) => (
        <div className="max-w-md">
          <Link 
            href={`/admin/posts/${post.id}`}
            className="font-medium hover:text-primary transition-colors line-clamp-1"
          >
            {post.title}
          </Link>
          {post.description && (
            <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
              {post.description}
            </p>
          )}
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Trạng thái',
      width: '180px',
      sortable: true,
      render: (post) => <PostStatusBadge status={post.status} />,
    },
    {
      key: 'workflow',
      header: 'Tiến trình',
      width: '200px',
      render: (post) => <PostWorkflowCompact currentStatus={post.status} />,
    },
    {
      key: 'author',
      header: 'Tác giả',
      width: '150px',
      render: (post) => (
        <div className="flex items-center gap-2">
          <div className="size-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <User className="size-3.5 text-primary" />
          </div>
          <span className="text-sm truncate">{getAuthorName(post)}</span>
        </div>
      ),
    },
    {
      key: 'createdDate',
      header: 'Ngày tạo',
      width: '160px',
      sortable: true,
      render: (post) => (
        <div className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="size-3.5" />
          <span className="text-sm">{formatDate(post.createdDate)}</span>
        </div>
      ),
    },
    {
      key: 'viewCount',
      header: 'Lượt xem',
      width: '100px',
      sortable: true,
      render: (post) => (
        <div className="flex items-center gap-2 text-muted-foreground">
          <Eye className="size-3.5" />
          <span className="text-sm">{post.viewCount.toLocaleString()}</span>
        </div>
      ),
    },
    {
      key: 'actions',
      header: '',
      width: '60px',
      render: (post) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="size-8">
              <MoreHorizontal className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href={`/admin/posts/${post.id}`}>
                <Eye className="size-4 mr-2" />
                Xem chi tiết
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={`/admin/posts/${post.id}/edit`}>
                <Edit className="size-4 mr-2" />
                Chỉnh sửa
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="text-destructive focus:text-destructive"
            >
              Xóa bài viết
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ]

  const [sortColumn, sortDir] = (queryParams.sort || 'createdDate,desc').split(',')

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <FileText className="size-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Quản lý Bài viết</h1>
              <p className="text-muted-foreground">
                {totalElements} bài viết trong hệ thống
              </p>
            </div>
          </div>
        </div>
        <Button
          asChild
          className="rounded-3xl"
          effect="expandIcon"
          icon={Plus}
          iconPlacement="left"
        >
          <Link href="/admin/posts/new">
            Tạo bài viết
          </Link>
        </Button>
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
          searchValue={queryParams.q}
          onSearchChange={handleSearchChange}
          searchPlaceholder="Tìm kiếm bài viết..."
          filters={[
            {
              key: 'status',
              label: 'Trạng thái',
              options: statusFilterOptions,
              value: queryParams.status,
              onChange: handleStatusChange,
            },
          ]}
          onReset={handleResetFilters}
          className="mb-6"
        />

        <DataTable
          data={posts}
          columns={columns}
          keyExtractor={(post) => post.id}
          isLoading={isLoading}
          emptyMessage="Chưa có bài viết nào"
          sortColumn={sortColumn}
          sortDirection={sortDir as 'asc' | 'desc'}
          onSort={handleSort}
        />

        {totalPages > 0 && (
          <DataTablePagination
            currentPage={queryParams.page || 0}
            totalPages={totalPages}
            totalElements={totalElements}
            pageSize={queryParams.size || 10}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
            className="mt-6"
          />
        )}
      </motion.div>
    </div>
  )
}
