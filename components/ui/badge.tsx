import { type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const variantClasses = {
  default: 'rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300',
  secondary: 'rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300',
  outline: 'rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-200',
}

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: keyof typeof variantClasses
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return <span className={cn(variantClasses[variant], className)} {...props} />
}
