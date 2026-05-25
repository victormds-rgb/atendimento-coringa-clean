'use client'

import { motion } from 'framer-motion'
import { Loader2, InboxIcon } from 'lucide-react'

export function LoadingState({ message = 'Carregando...' }) {
  return (
    <motion.div
      className="flex h-screen flex-col items-center justify-center gap-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      >
        <Loader2 className="h-8 w-8 text-cyan-500" />
      </motion.div>
      <p className="text-slate-400">{message}</p>
    </motion.div>
  )
}

export function EmptyState({
  icon: Icon = InboxIcon,
  title = 'Nenhum item encontrado',
  description = 'Comece criando um novo item',
  action = null,
}: {
  icon?: React.ComponentType<{ className?: string }>
  title?: string
  description?: string
  action?: React.ReactNode
}) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-slate-950/50 py-12"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Icon className="h-12 w-12 text-slate-600" />
      <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
      <p className="text-sm text-slate-400">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </motion.div>
  )
}

export function StatCard({
  label,
  value,
  change,
  icon: Icon,
  color = 'cyan',
}: {
  label: string
  value: string | number
  change?: { value: number; type: 'up' | 'down' }
  icon?: React.ComponentType<{ className?: string }>
  color?: 'cyan' | 'green' | 'purple' | 'orange'
}) {
  const colorClasses = {
    cyan: 'text-cyan-500 bg-cyan-500/10',
    green: 'text-green-500 bg-green-500/10',
    purple: 'text-purple-500 bg-purple-500/10',
    orange: 'text-orange-500 bg-orange-500/10',
  }

  return (
    <motion.div
      className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-6 shadow-glow"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <p className="mt-2 text-2xl font-bold text-slate-100">{value}</p>
          {change && (
            <p className={`mt-1 text-xs font-semibold ${
              change.type === 'up' ? 'text-green-500' : 'text-red-500'
            }`}>
              {change.type === 'up' ? '↑' : '↓'} {change.value}%
            </p>
          )}
        </div>
        {Icon && (
          <div className={`rounded-lg p-2 ${colorClasses[color]}`}>
            <Icon className="h-6 w-6" />
          </div>
        )}
      </div>
    </motion.div>
  )
}

export function SectionTitle({
  title,
  description = '',
}: {
  title: string
  description?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mb-6"
    >
      <h1 className="text-3xl font-bold text-slate-100">{title}</h1>
      {description && <p className="mt-2 text-slate-400">{description}</p>}
    </motion.div>
  )
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  )
}
