import { type ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/utils'

type CardProps = ComponentPropsWithoutRef<'div'>
export function Card({ className, ...props }: CardProps) {
  return <div className={cn('rounded-[2rem] border border-white/10 bg-slate-950/85 shadow-glow', className)} {...props} />
}

export function CardHeader({ className, ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={cn('space-y-3 p-6', className)} {...props} />
}

export function CardTitle({ className, ...props }: ComponentPropsWithoutRef<'h2'>) {
  return <h2 className={cn('text-lg font-semibold text-white', className)} {...props} />
}

export function CardDescription({ className, ...props }: ComponentPropsWithoutRef<'p'>) {
  return <p className={cn('text-sm leading-6 text-slate-400', className)} {...props} />
}

export function CardContent({ className, ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={cn('p-6 pt-0', className)} {...props} />
}

export function CardFooter({ className, ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={cn('flex items-center justify-end gap-2 p-6 pt-0', className)} {...props} />
}
