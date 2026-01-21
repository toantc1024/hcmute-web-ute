'use client'

import { useCallback, useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { postsApi, type PostsQueryParams } from './api'
import type { PostDto } from '@/types/api.types'

export function usePostsQuery() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [posts, setPosts] = useState<PostDto[]>([])
  const [totalElements, setTotalElements] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const getQueryParams = useCallback((): PostsQueryParams => {
    return {
      page: parseInt(searchParams.get('page') || '0'),
      size: parseInt(searchParams.get('size') || '10'),
      sort: searchParams.get('sort') || 'createdDate,desc',
      q: searchParams.get('q') || undefined,
      status: searchParams.get('status') || undefined,
      categoryId: searchParams.get('categoryId') || undefined,
      tagId: searchParams.get('tagId') || undefined,
      authorId: searchParams.get('authorId') || undefined,
    }
  }, [searchParams])

  const fetchPosts = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const params = getQueryParams()
      const response = await postsApi.getAll(params)
      if (response.result && response.data) {
        setPosts(response.data.content)
        setTotalElements(response.data.totalElements)
        setTotalPages(response.data.totalPages)
      } else {
        setError(response.message || 'Failed to fetch posts')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setIsLoading(false)
    }
  }, [getQueryParams])

  const updateQueryParams = useCallback((updates: Partial<PostsQueryParams>) => {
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

  useEffect(() => {
    fetchPosts()
  }, [fetchPosts])

  return {
    posts,
    totalElements,
    totalPages,
    isLoading,
    error,
    refetch: fetchPosts,
    updateQueryParams,
    queryParams: getQueryParams(),
  }
}

export function usePost(id: string) {
  const [post, setPost] = useState<PostDto | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPost = useCallback(async () => {
    if (!id) return
    setIsLoading(true)
    setError(null)
    try {
      const response = await postsApi.getById(id)
      if (response.result && response.data) {
        setPost(response.data)
      } else {
        setError(response.message || 'Failed to fetch post')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setIsLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchPost()
  }, [fetchPost])

  return {
    post,
    isLoading,
    error,
    refetch: fetchPost,
  }
}
