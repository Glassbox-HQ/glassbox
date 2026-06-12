'use client'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary:   'bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:from-blue-600 hover:to-indigo-600 shadow-lg shadow-blue-500/20',
  secondary: 'bg-white/8 border border-white/10 text-white hover:bg-white/14',
  ghost:     'text-slate-400 hover:text-white hover:bg-white/6',
  danger:    'bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20',
}
const sizes: Record<Size, string> = {
  sm:  'px-3 py-1.5 text-xs rounded-md',
  md:  'px-4 py-2 text-sm rounded-lg',
  lg:  'px-6 py-3 text-base rounded-xl',
}

export function Button({ children, variant = 'primary', size = 'md', className, ...props }: {
  children: React.ReactNode
  variant?: Variant
  size?: Size
  className?: string
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        'inline-flex items-center gap-2 font-semibold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500/40 disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant], sizes[size], className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
