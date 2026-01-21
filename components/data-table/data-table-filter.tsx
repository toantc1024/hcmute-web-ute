'use client'

import { useState, useCallback } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, X, Filter } from 'lucide-react'

interface FilterOption {
  value: string
  label: string
}

interface DataTableFilterProps {
  searchValue?: string
  onSearchChange?: (value: string) => void
  searchPlaceholder?: string
  filters?: {
    key: string
    label: string
    options: FilterOption[]
    value?: string
    onChange: (value: string) => void
  }[]
  onReset?: () => void
  className?: string
}

export function DataTableFilter({
  searchValue = '',
  onSearchChange,
  searchPlaceholder = 'Tìm kiếm...',
  filters = [],
  onReset,
  className,
}: DataTableFilterProps) {
  const [localSearch, setLocalSearch] = useState(searchValue)

  const handleSearchSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault()
    onSearchChange?.(localSearch)
  }, [localSearch, onSearchChange])

  const handleClearSearch = useCallback(() => {
    setLocalSearch('')
    onSearchChange?.('')
  }, [onSearchChange])

  const hasActiveFilters = searchValue || filters.some(f => f.value)

  return (
    <div className={cn('flex flex-col sm:flex-row gap-4', className)}>
      {onSearchChange && (
        <form onSubmit={handleSearchSubmit} className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder={searchPlaceholder}
              className="pl-9 pr-9 h-10 rounded-2xl"
            />
            {localSearch && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
        </form>
      )}

      <div className="flex items-center gap-2 flex-wrap">
        {filters.map((filter) => (
          <select
            key={filter.key}
            value={filter.value || ''}
            onChange={(e) => filter.onChange(e.target.value)}
            className={cn(
              'h-10 px-3 rounded-2xl border border-input bg-background text-sm',
              'focus:outline-none focus:ring-2 focus:ring-ring',
              filter.value && 'border-primary'
            )}
          >
            <option value="">{filter.label}</option>
            {filter.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ))}

        {hasActiveFilters && onReset && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="size-4 mr-1" />
            Xóa bộ lọc
          </Button>
        )}
      </div>
    </div>
  )
}
