'use client'

import { useEffect, useState, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { postsApi } from '@/features/posts/api'
import { usePost } from '@/features/posts/hooks'
import { ContentFormat } from '@/types/api.types'
import {
  ArrowLeft,
  Save,
  Send,
  Image,
  FileText,
  Loader2,
} from 'lucide-react'

export default function EditPostPage() {
  const params = useParams()
  const router = useRouter()
  const postId = params.id as string
  
  const { post, isLoading: isLoadingPost, error } = usePost(postId)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    coverImageUrl: '',
    photoCredit: '',
    metaTitle: '',
    metaDescription: '',
    version: 0,
  })

  useEffect(() => {
    if (post) {
      setFormData({
        title: post.title || '',
        description: post.description || '',
        content: post.content || '',
        coverImageUrl: post.coverImageUrl || '',
        photoCredit: post.photoCredit || '',
        metaTitle: post.metaTitle || '',
        metaDescription: post.metaDescription || '',
        version: post.version,
      })
    }
  }, [post])

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = async () => {
    if (!formData.title.trim()) {
      alert('Vui lòng nhập tiêu đề bài viết')
      return
    }

    setIsSubmitting(true)
    try {
      const response = await postsApi.updateOwn(postId, {
        title: formData.title,
        description: formData.description || undefined,
        content: formData.content || undefined,
        contentFormat: ContentFormat.HTML,
        coverImageUrl: formData.coverImageUrl || undefined,
        photoCredit: formData.photoCredit || undefined,
        metaTitle: formData.metaTitle || undefined,
        metaDescription: formData.metaDescription || undefined,
        version: formData.version,
      })

      if (response.result) {
        router.push(`/admin/posts/${postId}`)
      } else {
        alert(response.message || 'Không thể cập nhật bài viết')
      }
    } catch (err) {
      console.error('Failed to update post:', err)
      alert('Đã xảy ra lỗi khi cập nhật bài viết')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoadingPost) {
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
        <div className="flex items-center gap-2">
          <Button
            className="rounded-3xl"
            onClick={handleSave}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <Loader2 className="size-4 mr-2 animate-spin" />
            ) : (
              <Save className="size-4 mr-2" />
            )}
            Lưu thay đổi
          </Button>
        </div>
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
            <div className="flex items-center gap-3 mb-6">
              <div className="size-10 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <FileText className="size-5 text-white" />
              </div>
              <h1 className="text-xl font-bold">Chỉnh sửa bài viết</h1>
            </div>

            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Tiêu đề <span className="text-destructive">*</span>
                </label>
                <Input
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  placeholder="Nhập tiêu đề bài viết..."
                  className="h-12 rounded-2xl text-lg"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Mô tả ngắn
                </label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder="Nhập mô tả ngắn cho bài viết..."
                  className="min-h-[100px] rounded-2xl resize-none"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Nội dung
                </label>
                <Textarea
                  value={formData.content}
                  onChange={(e) => handleChange('content', e.target.value)}
                  placeholder="Nhập nội dung bài viết..."
                  className="min-h-[300px] rounded-2xl resize-none font-mono"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Hỗ trợ định dạng HTML
                </p>
              </div>
            </div>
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
            <div className="flex items-center gap-2 mb-4">
              <Image className="size-5 text-muted-foreground" />
              <h2 className="font-semibold">Ảnh bìa</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">URL ảnh bìa</label>
                <Input
                  value={formData.coverImageUrl}
                  onChange={(e) => handleChange('coverImageUrl', e.target.value)}
                  placeholder="https://..."
                  className="rounded-2xl"
                />
              </div>

              {formData.coverImageUrl && (
                <div className="rounded-2xl overflow-hidden border border-border">
                  <img
                    src={formData.coverImageUrl}
                    alt="Preview"
                    className="w-full h-40 object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none'
                    }}
                  />
                </div>
              )}

              <div>
                <label className="text-sm font-medium mb-2 block">Nguồn ảnh</label>
                <Input
                  value={formData.photoCredit}
                  onChange={(e) => handleChange('photoCredit', e.target.value)}
                  placeholder="Nguồn ảnh..."
                  className="rounded-2xl"
                />
              </div>
            </div>
          </div>

          <div className={cn(
            'bg-card/50 backdrop-blur-sm',
            'border border-border/50',
            'rounded-3xl p-6'
          )}>
            <h2 className="font-semibold mb-4">SEO</h2>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Meta Title</label>
                <Input
                  value={formData.metaTitle}
                  onChange={(e) => handleChange('metaTitle', e.target.value)}
                  placeholder="Tiêu đề SEO..."
                  className="rounded-2xl"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Meta Description</label>
                <Textarea
                  value={formData.metaDescription}
                  onChange={(e) => handleChange('metaDescription', e.target.value)}
                  placeholder="Mô tả SEO..."
                  className="min-h-[80px] rounded-2xl resize-none"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
