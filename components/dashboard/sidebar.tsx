'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  MessageCircle,
  Users,
  Calendar,
  Zap,
  Settings,
  LogOut,
} from 'lucide-react'
import { useAuth } from '@/context/auth-context'

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
}

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/conversations', label: 'Conversas', icon: MessageCircle },
  { href: '/patients', label: 'Pacientes', icon: Users },
  { href: '/schedule', label: 'Agenda', icon: Calendar },
  { href: '/ai-metrics', label: 'IA', icon: Zap },
  { href: '/settings', label: 'Configurações', icon: Settings },
]

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { signOut } = useAuth()

  const isActive = (href: string) => {
    return pathname.startsWith(href)
  }

  const handleLogout = async () => {
    try {
      await signOut()
      router.push('/login')
    } catch (error) {
      console.error('Erro ao sair:', error)
      router.push('/login')
    }
  }

  return (
    <motion.aside
      className="sticky top-0 flex h-screen flex-col gap-6 rounded-[2rem] border border-white/10 bg-slate-950 p-6 shadow-glow"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Logo */}
      <div className="space-y-4">
        <motion.div
          className="rounded-3xl bg-slate-900/50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-400">Coringa</p>
          <h2 className="mt-2 text-lg font-semibold text-slate-100">Clínica</h2>
        </motion.div>

        <motion.div
          className="rounded-3xl border border-white/10 bg-white/5 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Plano</p>
          <div className="mt-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-100">Enterprise</p>
              <p className="text-xs text-slate-500">IA e suporte ilimitados</p>
            </div>
            <span className="rounded-lg bg-cyan-500/20 px-2 py-1 text-xs font-semibold text-cyan-400">
              Premium
            </span>
          </div>
        </motion.div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item, index) => {
          const Icon = item.icon
          const active = isActive(item.href)

          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Link href={item.href}>
                <motion.button
                  className={`relative w-full rounded-2xl px-4 py-3 text-left font-medium transition-all ${
                    active
                      ? 'bg-cyan-500/20 text-cyan-400'
                      : 'text-slate-400 hover:bg-slate-900/50 hover:text-slate-100'
                  }`}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {active && (
                    <motion.div
                      className="absolute inset-y-0 left-0 w-1 rounded-r-lg bg-cyan-500"
                      layoutId="activeNav"
                      transition={{ duration: 0.2 }}
                    />
                  )}
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5" />
                    <span className="text-sm">{item.label}</span>
                  </div>
                </motion.button>
              </Link>
            </motion.div>
          )
        })}
      </nav>

      {/* Status Info */}
      <motion.div
        className="rounded-[1.75rem] border border-white/10 bg-white/5 p-4 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <p className="uppercase tracking-[0.3em] text-slate-500">Status</p>
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between rounded-2xl bg-slate-900/50 px-3 py-2">
            <span className="text-xs text-slate-400">Disponível</span>
            <div className="h-2 w-2 rounded-full bg-green-500" />
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-slate-900/50 px-3 py-2">
            <span className="text-xs text-slate-400">Cobertura</span>
            <span className="text-xs font-semibold text-slate-300">98%</span>
          </div>
        </div>
      </motion.div>

      {/* Action Button */}
      <motion.button
        className="rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-600 px-4 py-2.5 font-semibold text-slate-950 shadow-lg transition-all hover:shadow-cyan-500/50"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Nova triagem IA
      </motion.button>

      {/* Logout */}
      <motion.button
        className="flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm text-slate-400 transition-all hover:bg-red-500/20 hover:text-red-400"
        whileHover={{ x: -4 }}
        onClick={handleLogout}
      >
        <LogOut className="h-4 w-4" />
        Sair
      </motion.button>
    </motion.aside>
  )
}
