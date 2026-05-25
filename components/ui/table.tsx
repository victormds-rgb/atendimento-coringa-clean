import { type ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/utils'

export function Table({ className, ...props }: ComponentPropsWithoutRef<'table'>) {
  return <table className={cn('w-full min-w-[640px] border-separate border-spacing-0 text-sm', className)} {...props} />
}

export function TableHeader({ className, ...props }: ComponentPropsWithoutRef<'thead'>) {
  return <thead className={cn('bg-slate-950/90', className)} {...props} />
}

export function TableBody({ className, ...props }: ComponentPropsWithoutRef<'tbody'>) {
  return <tbody className={cn('divide-y divide-white/5', className)} {...props} />
}

export function TableRow({ className, ...props }: ComponentPropsWithoutRef<'tr'>) {
  return <tr className={cn('transition-colors hover:bg-white/5', className)} {...props} />
}

export function TableHead({ className, ...props }: ComponentPropsWithoutRef<'th'>) {
  return <th className={cn('border-b border-white/10 px-4 py-3 text-left text-xs uppercase tracking-[0.2em] text-slate-400', className)} {...props} />
}

export function TableCell({ className, ...props }: ComponentPropsWithoutRef<'td'>) {
  return <td className={cn('border-b border-white/10 px-4 py-4 text-sm text-slate-200', className)} {...props} />
}
