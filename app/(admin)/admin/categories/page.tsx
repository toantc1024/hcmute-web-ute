'use client'

import { useCallback, useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { DataTable, DataTablePagination, DataTableFilter, type Column } from '@/components/data-table'
import { categoriesApi, type CategoriesQueryParams } from '@/features/categories/api'
import type { CategoryDto } from '@/types/api.types'
import { 
  Plus, 
  Edit, 
  MoreHorizontal,
  FolderOpen,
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

export default function CategoriesPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [categories, setCategories] = useState<CategoryDto[]>([])
  const [totalElements, setTotalElements] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  const getQueryParams = useCallback((): CategoriesQueryParams => {
    return {
      page: parseInt(searchParams.get('page') || '0'),
      size: parseInt(searchParams.get('size') || '10'),
      sort: searchParams.get('sort') || 'createdDate,desc',
      name: searchParams.get('name') || undefined,
    }
  }, [searchParams])

  const queryParams = getQueryParams()

  const fetchCategories = useCallback(async () => {
    setIsLoading(true)
    try {
      const response = await categoriesApi.getAll(queryParams)
      if (response.result && response.data) {
        setCategories(response.data.content)
        setTotalElements(response.data.totalElements)
        setTotalPages(response.data.totalPages)
      }
    } catch (error) {
      console.error('Failed to fetch categories:', error)
    } finally {
      setIsLoading(false)
    }
  }, [queryParams])

  useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  const updateQueryParams = useCallback((updates: Partial<CategoriesQueryParams>) => {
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

  const columns: Column<CategoryDto>[] = [
    {
      key: 'name',
      header: 'Tên danh mục',
      sortable: true,
      render: (category) => (
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
            <FolderOpen className="size-5 text-white" />
          </div>
          <div>
            <p className="font-medium">{category.name}</p>
            <p className="text-xs text-muted-foreground">/{category.slug}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'description',
      header: 'Mô tả',
      render: (category) => (
        <span className="text-sm text-muted-foreground line-clamp-1">
          {category.description || 'Không có mô tả'}
        </span>
      ),
    },
    {
      key: 'createdDate',
      header: 'Ngày tạo',
      width: '120px',
      sortable: true,
      render: (category) => (
        <span className="text-sm text-muted-foreground">
          {formatDate(category.createdDate)}
        </span>
      ),
    },
    {
      key: 'actions',
      header: '',
      width: '60px',
      render: (category) => (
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
          <div className="size-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
            <FolderOpen className="size-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Quản lý Danh mục</h1>
            <p className="text-muted-foreground">
              {totalElements} danh mục trong hệ thống
            </p>
          </div>
        </div>
        <Button
          className="rounded-3xl"
          // effect="expandIcon"
          // icon={Plus}
          // iconPlacement="left"
        >
          Tạo danh mục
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
          searchPlaceholder="Tìm kiếm danh mục..."
          className="mb-6"
        />

        <DataTable
          data={categories}
          columns={columns}
          keyExtractor={(cat) => cat.id}
          isLoading={isLoading}
          emptyMessage="Chưa có danh mục nào"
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
