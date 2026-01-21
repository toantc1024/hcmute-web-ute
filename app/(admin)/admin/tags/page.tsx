'use client'

import { useCallback, useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { DataTable, DataTablePagination, DataTableFilter, type Column } from '@/components/data-table'
import { tagsApi, type TagsQueryParams } from '@/features/tags/api'
import type { TagDto } from '@/types/api.types'
import { 
  Plus, 
  Edit, 
  MoreHorizontal,
  Tags,
  Trash2,
  ExternalLink,
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date)
}

export default function TagsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [tags, setTags] = useState<TagDto[]>([])
  const [totalElements, setTotalElements] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  const getQueryParams = useCallback((): TagsQueryParams => {
    return {
      page: parseInt(searchParams.get('page') || '0'),
      size: parseInt(searchParams.get('size') || '10'),
      sort: searchParams.get('sort') || 'createdDate,desc',
      name: searchParams.get('name') || undefined,
    }
  }, [searchParams])

  const queryParams = getQueryParams()

  const fetchTags = useCallback(async () => {
    setIsLoading(true)
    try {
      const response = await tagsApi.getAll(queryParams)
      if (response.result && response.data) {
        setTags(response.data.content)
        setTotalElements(response.data.totalElements)
        setTotalPages(response.data.totalPages)
      }
    } catch (error) {
      console.error('Failed to fetch tags:', error)
    } finally {
      setIsLoading(false)
    }
  }, [queryParams])

  useEffect(() => {
    fetchTags()
  }, [fetchTags])

  const updateQueryParams = useCallback((updates: Partial<TagsQueryParams>) => {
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

  const columns: Column<TagDto>[] = [
    {
      key: 'name',
      header: 'Tên thẻ',
      sortable: true,
      render: (tag) => (
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
            <Tags className="size-5 text-white" />
          </div>
          <div>
            <p className="font-medium">{tag.name}</p>
            <p className="text-xs text-muted-foreground">#{tag.slug}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'description',
      header: 'Mô tả',
      render: (tag) => (
        <span className="text-sm text-muted-foreground line-clamp-1">
          {tag.description || 'Không có mô tả'}
        </span>
      ),
    },
    {
      key: 'createdDate',
      header: 'Ngày tạo',
      width: '120px',
      sortable: true,
      render: (tag) => (
        <span className="text-sm text-muted-foreground">
          {formatDate(tag.createdDate)}
        </span>
      ),
    },
    {
      key: 'actions',
      header: '',
      width: '60px',
      render: (tag) => (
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
              <ExternalLink className="size-4 mr-2" />
              Xem bài viết
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">
              <Trash2 className="size-4 mr-2" />
              Xóa
            </DropdownMenuItem>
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
          <div className="size-12 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
            <Tags className="size-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Quản lý Thẻ</h1>
            <p className="text-muted-foreground">
              {totalElements} thẻ trong hệ thống
            </p>
          </div>
        </div>
        <Button
          className="rounded-3xl"
          effect="expandIcon"
          icon={Plus}
          iconPlacement="left"
        >
          Tạo thẻ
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
          searchValue={queryParams.name}
          onSearchChange={(name) => updateQueryParams({ name, page: 0 })}
          searchPlaceholder="Tìm kiếm thẻ..."
          className="mb-6"
        />

        <DataTable
          data={tags}
          columns={columns}
          keyExtractor={(tag) => tag.id}
          isLoading={isLoading}
          emptyMessage="Chưa có thẻ nào"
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
