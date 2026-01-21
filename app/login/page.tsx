'use client'

import { Suspense, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/stores/auth.store'
import { pkceService } from '@/features/auth/pkce.service'
import { ArrowRight, AlertCircle, GraduationCap, Shield, Sparkles } from 'lucide-react'

const errorMessages: Record<string, string> = {
  oauth_failed: 'Xác thực thất bại. Vui lòng thử lại.',
  no_code: 'Không nhận được mã xác thực.',
  no_verifier: 'Phiên đăng nhập đã hết hạn. Vui lòng thử lại.',
  exchange_failed: 'Không thể trao đổi mã xác thực.',
}

function LoginContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { isAuthenticated, isLoading } = useAuthStore()

  const error = searchParams.get('error')
  const errorMessage = error ? errorMessages[error] || 'Đã xảy ra lỗi.' : null

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace('/admin')
    }
  }, [isAuthenticated, isLoading, router])

  const handleLogin = () => {
    pkceService.initiateLogin()
  }

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary to-primary/80" />

        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 size-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 size-80 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/3 size-40 bg-white/10 rounded-full blur-2xl" />
        </div>

        <div className="relative z-10 flex flex-col justify-center p-12 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <img
                src="/logo/square-logo.png"
                alt="HCMUTE Logo"
                className="size-16 rounded-2xl bg-white/10 p-2"
              />
            </div>

            <h1 className="text-4xl font-bold mb-4">
              Hệ thống Quản lý Nội dung
            </h1>
            <p className="text-lg text-white/80 mb-12 max-w-md">
              Trường Đại học Sư phạm Kỹ thuật TP. Hồ Chí Minh
            </p>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-start gap-4"
              >
                <div className="size-12 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center">
                  <GraduationCap className="size-6" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Quản lý Bài viết</h3>
                  <p className="text-sm text-white/70">
                    Tạo, chỉnh sửa và xuất bản nội dung dễ dàng
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-start gap-4"
              >
                <div className="size-12 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center">
                  <Shield className="size-6" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Quy trình Duyệt bài</h3>
                  <p className="text-sm text-white/70">
                    Workflow duyệt bài đa cấp chuyên nghiệp
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-start gap-4"
              >
                <div className="size-12 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center">
                  <Sparkles className="size-6" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Giao diện Hiện đại</h3>
                  <p className="text-sm text-white/70">
                    Trải nghiệm quản trị thân thiện, trực quan
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center p-8 lg:p-12 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden flex justify-center mb-8">
            <img
              src="/logo/rectangle-logo.png"
              alt="HCMUTE Logo"
              className="h-12"
            />
          </div>

          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2">Đăng nhập</h2>
            <p className="text-muted-foreground">
              Sử dụng tài khoản HCMUTE để tiếp tục
            </p>
          </div>

          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-6 p-4 rounded-2xl bg-destructive/10 border border-destructive/20 flex items-center gap-3"
            >
              <AlertCircle className="size-5 text-destructive flex-shrink-0" />
              <p className="text-sm text-destructive">{errorMessage}</p>
            </motion.div>
          )}

          <div className="space-y-4">
            <Button
              onClick={handleLogin}
              className="w-full h-12 rounded-3xl text-base"
              effect="expandIcon"
              icon={ArrowRight}
              iconPlacement="right"
            >
              Đăng nhập với HCMUTE
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              Bằng việc đăng nhập, bạn đồng ý với{' '}
              <a href="#" className="text-primary hover:underline">
                Điều khoản sử dụng
              </a>{' '}
              và{' '}
              <a href="#" className="text-primary hover:underline">
                Chính sách bảo mật
              </a>
            </p>
          </div>

          <div className="mt-12 pt-8 border-t text-center">
            <p className="text-sm text-muted-foreground">
              Cần hỗ trợ?{' '}
              <a
                href="mailto:support@hcmute.edu.vn"
                className="text-primary hover:underline"
              >
                Liên hệ IT Support
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen w-full items-center justify-center">
          <div className="size-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  )
}
