'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { postsApi } from '@/features/posts/api'
import { ContentFormat } from '@/types/api.types'
import {
  ArrowLeft,
  Save,
  Send,
  Image,
  FileText,
} from 'lucide-react'

export default function NewPostPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    coverImageUrl: '',
    photoCredit: '',
    metaTitle: '',
    metaDescription: '',
  })

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = async (shouldSubmit = false) => {
    if (!formData.title.trim()) {
      alert('Vui lòng nhập tiêu đề bài viết')
      return
    }

    setIsSubmitting(true)
    try {
      const response = await postsApi.create({
        title: formData.title,
        description: formData.description || undefined,
        content: formData.content || undefined,
        contentFormat: ContentFormat.HTML,
        coverImageUrl: formData.coverImageUrl || undefined,
        photoCredit: formData.photoCredit || undefined,
        metaTitle: formData.metaTitle || undefined,
        metaDescription: formData.metaDescription || undefined,
      })

      if (response.result) {
        router.push('/admin/posts')
      } else {
        alert(response.message || 'Không thể tạo bài viết')
      }
    } catch (error) {
      console.error('Failed to create post:', error)
      alert('Đã xảy ra lỗi khi tạo bài viết')
    } finally {
      setIsSubmitting(false)
    }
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
            variant="outline"
            className="rounded-3xl"
            onClick={() => handleSave(false)}
            disabled={isSubmitting}
          >
            <Save className="size-4 mr-2" />
            Lưu nháp
          </Button>
          <Button
            className="rounded-3xl"
            onClick={() => handleSave(true)}
            disabled={isSubmitting}
          >
            <Send className="size-4 mr-2" />
            Lưu và gửi duyệt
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
              <h1 className="text-xl font-bold">Tạo bài viết mới</h1>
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
