'use client'

import { useEffect, useState, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { PostStatusBadge } from '@/components/posts/post-status-badge'
import { PostWorkflowProgress } from '@/components/posts/post-workflow-progress'
import { postsApi } from '@/features/posts/api'
import type { PostDto } from '@/types/api.types'
import { PostStatus, AuthorType } from '@/types/api.types'
import {
  ArrowLeft,
  Edit,
  Eye,
  Calendar,
  User,
  FolderOpen,
  Tags,
  Send,
  CheckCircle,
  XCircle,
  Clock,
  Globe,
  MoreHorizontal,
} from 'lucide-react'
import Link from 'next/link'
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
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

interface ActionButtonsProps {
  post: PostDto
  onAction: (action: string) => void
}

function ActionButtons({ post, onAction }: ActionButtonsProps) {
  const showSubmit = post.status === PostStatus.DRAFT || post.status === PostStatus.REJECTED
  const showApprove = [
    PostStatus.PENDING, 
    PostStatus.APPROVED_BY_UNIT_EDITOR, 
    PostStatus.APPROVED_BY_UNIT_LEADER,
    PostStatus.APPROVED_BY_UNIT_ADMIN,
    PostStatus.APPROVED_BY_SCHOOL_EDITOR,
    PostStatus.APPROVED_BY_SCHOOL_LEADER
  ].includes(post.status)
  const showPublish = post.status === PostStatus.WAITING_PUBLISH
  
  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" className="rounded-3xl" asChild>
        <Link href={`/admin/posts/${post.id}/edit`}>
          <Edit className="size-4 mr-2" />
          Chỉnh sửa
        </Link>
      </Button>
      
      {showSubmit && (
        <Button className="rounded-3xl" onClick={() => onAction('submit')}>
          <Send className="size-4 mr-2" />
          Gửi duyệt
        </Button>
      )}
      
      {showApprove && (
        <>
          <Button variant="outline" className="rounded-3xl text-destructive border-destructive hover:bg-destructive/10" onClick={() => onAction('reject')}>
            <XCircle className="size-4 mr-2" />
            Từ chối
          </Button>
          <Button className="rounded-3xl" onClick={() => onAction('approve')}>
            <CheckCircle className="size-4 mr-2" />
            Duyệt bài
          </Button>
        </>
      )}
      
      {showPublish && (
        <Button className="rounded-3xl" onClick={() => onAction('publish')}>
          <Globe className="size-4 mr-2" />
          Xuất bản
        </Button>
      )}
      
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="rounded-2xl">
            <MoreHorizontal className="size-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>
            <Eye className="size-4 mr-2" />
            Xem trước
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive">
            Xóa bài viết
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export default function PostDetailPage() {
  const params = useParams()
  const router = useRouter()
  const postId = params.id as string
  
  const [post, setPost] = useState<PostDto | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPost = useCallback(async () => {
    if (!postId) return
    setIsLoading(true)
    setError(null)
    try {
      const response = await postsApi.getById(postId)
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
  }, [postId])

  useEffect(() => {
    fetchPost()
  }, [fetchPost])

  const handleAction = async (action: string) => {
    if (!post) return
    
    try {
      switch (action) {
        case 'submit':
          await postsApi.submit(post.id, post.version)
          break
        case 'approve':
          await postsApi.approve(post.id, post.version)
          break
        case 'reject':
          await postsApi.reject(post.id, post.version, 'Cần chỉnh sửa thêm')
          break
        case 'publish':
          await postsApi.publish(post.id, post.version)
          break
      }
      fetchPost()
    } catch (err) {
      console.error('Action failed:', err)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="size-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground">Đang tải...</p>
        </div>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <p className="text-destructive">{error || 'Không tìm thấy bài viết'}</p>
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="size-4 mr-2" />
          Quay lại
        </Button>
      </div>
    )
  }

  const owner = post.authors?.find(a => a.authorType === AuthorType.OWNER)
  const contributors = post.authors?.filter(a => a.authorType === AuthorType.CONTRIBUTOR) || []

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <Button variant="ghost" onClick={() => router.back()} className="rounded-2xl">
          <ArrowLeft className="size-4 mr-2" />
          Quay lại
        </Button>
        <ActionButtons post={post} onAction={handleAction} />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 space-y-6"
        >
          <div className={cn(
            'bg-card/50 backdrop-blur-sm',
            'border border-border/50',
            'rounded-3xl p-6'
          )}>
            <div className="flex items-center gap-3 mb-4">
              <PostStatusBadge status={post.status} />
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Eye className="size-4" />
                {post.viewCount.toLocaleString()} lượt xem
              </div>
            </div>

            <h1 className="text-2xl font-bold mb-4">{post.title}</h1>

            {post.description && (
              <p className="text-muted-foreground mb-6">{post.description}</p>
            )}

            {post.coverImageUrl && (
              <div className="rounded-2xl overflow-hidden mb-6">
                <img
                  src={post.coverImageUrl}
                  alt={post.title}
                  className="w-full h-auto object-cover"
                />
                {post.photoCredit && (
                  <p className="text-xs text-muted-foreground mt-2 text-center">
                    Nguồn ảnh: {post.photoCredit}
                  </p>
                )}
              </div>
            )}

            {post.content && (
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <div dangerouslySetInnerHTML={{ __html: post.content }} />
              </div>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <div className={cn(
            'bg-card/50 backdrop-blur-sm',
            'border border-border/50',
            'rounded-3xl p-6'
          )}>
            <h2 className="font-semibold mb-4">Tiến trình duyệt bài</h2>
            <PostWorkflowProgress currentStatus={post.status} />
          </div>

          <div className={cn(
            'bg-card/50 backdrop-blur-sm',
            'border border-border/50',
            'rounded-3xl p-6'
          )}>
            <h2 className="font-semibold mb-4">Thông tin</h2>
            <dl className="space-y-4">
              <div>
                <dt className="text-xs text-muted-foreground mb-1">Tác giả</dt>
                <dd className="flex items-center gap-2">
                  <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                    {owner?.avatarUrl ? (
                      <img src={owner.avatarUrl} alt={owner.fullName} className="size-full object-cover" />
                    ) : (
                      <User className="size-4 text-primary" />
                    )}
                  </div>
                  <span className="font-medium text-sm">{owner?.fullName || 'Không xác định'}</span>
                </dd>
              </div>

              {contributors.length > 0 && (
                <div>
                  <dt className="text-xs text-muted-foreground mb-1">Đồng tác giả</dt>
                  <dd className="flex flex-wrap gap-2">
                    {contributors.map((c) => (
                      <span key={c.userId} className="text-xs bg-muted px-2 py-1 rounded-full">
                        {c.fullName}
                      </span>
                    ))}
                  </dd>
                </div>
              )}

              <div>
                <dt className="text-xs text-muted-foreground mb-1">Ngày tạo</dt>
                <dd className="flex items-center gap-2 text-sm">
                  <Calendar className="size-4 text-muted-foreground" />
                  {formatDate(post.createdDate)}
                </dd>
              </div>

              {post.publishedAt && (
                <div>
                  <dt className="text-xs text-muted-foreground mb-1">Ngày xuất bản</dt>
                  <dd className="flex items-center gap-2 text-sm">
                    <Globe className="size-4 text-muted-foreground" />
                    {formatDate(post.publishedAt)}
                  </dd>
                </div>
              )}

              {post.categories && post.categories.length > 0 && (
                <div>
                  <dt className="text-xs text-muted-foreground mb-1">Danh mục</dt>
                  <dd className="flex flex-wrap gap-2">
                    {post.categories.map((cat) => (
                      <span key={cat.id} className="inline-flex items-center gap-1 text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                        <FolderOpen className="size-3" />
                        {cat.name}
                      </span>
                    ))}
                  </dd>
                </div>
              )}

              {post.tags && post.tags.length > 0 && (
                <div>
                  <dt className="text-xs text-muted-foreground mb-1">Thẻ</dt>
                  <dd className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span key={tag.id} className="inline-flex items-center gap-1 text-xs bg-muted px-2 py-1 rounded-full">
                        <Tags className="size-3" />
                        {tag.name}
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          {post.reviewers && post.reviewers.length > 0 && (
            <div className={cn(
              'bg-card/50 backdrop-blur-sm',
              'border border-border/50',
              'rounded-3xl p-6'
            )}>
              <h2 className="font-semibold mb-4">Người duyệt</h2>
              <div className="space-y-3">
                {post.reviewers.map((reviewer) => (
                  <div key={reviewer.userId} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="size-8 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                        {reviewer.avatarUrl ? (
                          <img src={reviewer.avatarUrl} alt={reviewer.fullName} className="size-full object-cover" />
                        ) : (
                          <User className="size-4 text-muted-foreground" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{reviewer.fullName}</p>
                        <p className="text-xs text-muted-foreground">{reviewer.reviewLevel}</p>
                      </div>
                    </div>
                    <div className={cn(
                      'size-6 rounded-full flex items-center justify-center',
                      reviewer.status === 1 && 'bg-emerald-100 text-emerald-600',
                      reviewer.status === 2 && 'bg-red-100 text-red-600',
                      reviewer.status === 0 && 'bg-amber-100 text-amber-600'
                    )}>
                      {reviewer.status === 1 && <CheckCircle className="size-4" />}
                      {reviewer.status === 2 && <XCircle className="size-4" />}
                      {reviewer.status === 0 && <Clock className="size-4" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
