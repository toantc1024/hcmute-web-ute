'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { 
  Settings, 
  Bell, 
  Palette, 
  Globe, 
  Shield, 
  Database,
  ChevronRight,
} from 'lucide-react'
import Link from 'next/link'

interface SettingsSection {
  title: string
  description: string
  icon: React.ElementType
  color: string
  href: string
}

const settingsSections: SettingsSection[] = [
  {
    title: 'Thông báo',
    description: 'Cấu hình thông báo và email',
    icon: Bell,
    color: 'from-blue-500 to-cyan-500',
    href: '/admin/settings/notifications',
  },
  {
    title: 'Giao diện',
    description: 'Tùy chỉnh theme và hiển thị',
    icon: Palette,
    color: 'from-violet-500 to-purple-500',
    href: '/admin/settings/appearance',
  },
  {
    title: 'Ngôn ngữ & Vùng',
    description: 'Cài đặt ngôn ngữ và múi giờ',
    icon: Globe,
    color: 'from-emerald-500 to-teal-500',
    href: '/admin/settings/localization',
  },
  {
    title: 'Bảo mật',
    description: 'Mật khẩu và xác thực',
    icon: Shield,
    color: 'from-rose-500 to-pink-500',
    href: '/admin/settings/security',
  },
  {
    title: 'Dữ liệu',
    description: 'Sao lưu và khôi phục',
    icon: Database,
    color: 'from-amber-500 to-orange-500',
    href: '/admin/settings/data',
  },
]

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="size-12 rounded-2xl bg-gradient-to-br from-slate-500 to-slate-600 flex items-center justify-center">
          <Settings className="size-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Cài đặt</h1>
          <p className="text-muted-foreground">
            Quản lý cài đặt hệ thống
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {settingsSections.map((section, index) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link href={section.href}>
              <div className={cn(
                'group bg-card/50 backdrop-blur-sm',
                'border border-border/50',
                'rounded-3xl p-6',
                'hover:shadow-lg hover:border-primary/20',
                'transition-all duration-300',
                'flex items-center gap-4'
              )}>
                <div className={cn(
                  'size-14 rounded-2xl flex items-center justify-center flex-shrink-0',
                  `bg-gradient-to-br ${section.color}`
                )}>
                  <section.icon className="size-7 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                    {section.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {section.description}
                  </p>
                </div>
                <ChevronRight className="size-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
