'use client'
import { cn } from '@/lib/utils'

type Variant = 'default' | 'success' | 'error' | 'warn' | 'purple' | 'ghost'

const styles: Record<Variant, string> = {
  default: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  error:   'bg-red-500/10 text-red-400 border-red-500/20',
  warn:    'bg-amber-500/10 text-amber-400 border-amber-500/20',
  purple:  'bg-purple-500/10 text-purple-400 border-purple-500/20',
  ghost:   'bg-white/5 text-slate-400 border-white/10',
}

export function Badge({ children, variant = 'default', className }: {
  children: React.ReactNode
  variant?: Variant
  className?: string
}) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-widest border',
      styles[variant], className
    )}>
      {children}
    </span>
  )
}
