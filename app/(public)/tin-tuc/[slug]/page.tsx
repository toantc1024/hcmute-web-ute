'use client'

import { useEffect, useState, useCallback } from 'react'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { postsApi } from '@/features/posts/api'
import type { PostDto } from '@/types/api.types'
import { Calendar, User, Eye, ArrowLeft, Share2, Clock, FolderOpen, Tags } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('vi-VN', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export default function PostDetailPublicPage() {
  const params = useParams()
  const slug = params.slug as string

  const [post, setPost] = useState<PostDto | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPost = useCallback(async () => {
    if (!slug) return
    setIsLoading(true)
    setError(null)
    try {
      const response = await postsApi.getPublicBySlug(slug)
      if (response.result && response.data) {
        setPost(response.data)
      } else {
        setError('Không tìm thấy bài viết')
      }
    } catch (err) {
      setError('Đã xảy ra lỗi khi tải bài viết')
    } finally {
      setIsLoading(false)
    }
  }, [slug])

  useEffect(() => {
    fetchPost()
  }, [fetchPost])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="size-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground">Đang tải...</p>
        </div>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">{error || 'Không tìm thấy bài viết'}</p>
        <Button variant="outline" asChild className="rounded-3xl">
          <Link href="/tin-tuc">
            <ArrowLeft className="size-4 mr-2" />
            Quay lại danh sách
          </Link>
        </Button>
      </div>
    )
  }

  const owner = post.authors?.find(a => a.authorType === '0')

  return (
    <main className="min-h-screen">
      {post.coverImageUrl && (
        <div className="relative h-[50vh] lg:h-[60vh]">
          <img
            src={post.coverImageUrl}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>
      )}

      <article className={cn(
        'container mx-auto px-4 lg:px-8',
        post.coverImageUrl ? '-mt-32 relative z-10' : 'pt-12'
      )}>
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              'bg-card/95 backdrop-blur-xl',
              'border border-border/50',
              'rounded-3xl p-8 lg:p-12',
              'shadow-xl'
            )}
          >
            <div className="mb-6">
              <Link
                href="/tin-tuc"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft className="size-4" />
                Quay lại danh sách
              </Link>
            </div>

            {post.categories && post.categories.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {post.categories.map((cat) => (
                  <span
                    key={cat.id}
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary"
                  >
                    <FolderOpen className="size-3" />
                    {cat.name}
                  </span>
                ))}
              </div>
            )}

            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-2xl lg:text-4xl font-bold mb-6"
            >
              {post.title}
            </motion.h1>

            <div className="flex flex-wrap items-center gap-4 pb-6 border-b border-border mb-8">
              {owner && (
                <div className="flex items-center gap-2">
                  <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                    {owner.avatarUrl ? (
                      <img src={owner.avatarUrl} alt={owner.fullName} className="size-full object-cover" />
                    ) : (
                      <User className="size-5 text-primary" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{owner.fullName}</p>
                    <p className="text-xs text-muted-foreground">Tác giả</p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Calendar className="size-4" />
                <span>{formatDate(post.publishedAt || post.createdDate)}</span>
              </div>

              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Eye className="size-4" />
                <span>{post.viewCount.toLocaleString()} lượt xem</span>
              </div>

              <Button variant="ghost" size="sm" className="ml-auto rounded-2xl">
                <Share2 className="size-4 mr-1" />
                Chia sẻ
              </Button>
            </div>

            {post.description && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-muted-foreground mb-8 font-medium"
              >
                {post.description}
              </motion.p>
            )}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="prose prose-lg dark:prose-invert max-w-none"
            >
              {post.content && (
                <div dangerouslySetInnerHTML={{ __html: post.content }} />
              )}
            </motion.div>

            {post.photoCredit && (
              <p className="text-xs text-muted-foreground mt-6">
                Nguồn ảnh: {post.photoCredit}
              </p>
            )}

            {post.tags && post.tags.length > 0 && (
              <div className="mt-8 pt-6 border-t border-border">
                <div className="flex flex-wrap items-center gap-2">
                  <Tags className="size-4 text-muted-foreground" />
                  {post.tags.map((tag) => (
                    <span
                      key={tag.id}
                      className="text-sm px-3 py-1 rounded-full bg-muted hover:bg-muted/80 transition-colors cursor-pointer"
                    >
                      #{tag.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </article>

      <div className="h-24" />
    </main>
  )
}
