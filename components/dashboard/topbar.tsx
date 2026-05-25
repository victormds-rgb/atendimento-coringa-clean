'use client'

import { motion } from 'framer-motion'
import { Menu, Calendar, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface TopBarProps {
  title: string
  description?: string
  onMenuClick?: () => void
}

export default function TopBar({ title, description, onMenuClick }: TopBarProps) {
  return (
    <motion.div
      className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="px-6 py-4 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <motion.button
              onClick={onMenuClick}
              className="rounded-lg p-2 hover:bg-slate-900/50 lg:hidden"
              whileHover={{ scale: 1.05 }}
            >
              <Menu className="h-5 w-5 text-slate-400" />
            </motion.button>
            
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/50 px-3 py-1.5 text-xs text-slate-400">
                <Calendar className="h-3.5 w-3.5 text-cyan-500" />
                <span>{new Date().toLocaleDateString('pt-BR')}</span>
              </div>
              <h1 className="text-xl font-bold text-slate-100">{title}</h1>
              {description && <p className="text-sm text-slate-400">{description}</p>}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
