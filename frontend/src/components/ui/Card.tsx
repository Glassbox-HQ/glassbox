'use client'
import { cn } from '@/lib/utils'

export function Card({ children, className, hover = false }: {
  children: React.ReactNode
  className?: string
  hover?: boolean
}) {
  return (
    <div className={cn(
      'rounded-xl border border-[#27272a] bg-[#141417]/80 backdrop-blur-sm',
      hover && 'transition-all duration-200 hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5 hover:-translate-y-0.5',
      className
    )}>
      {children}
    </div>
  )
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('px-5 py-4 border-b border-[#27272a]', className)}>{children}</div>
}

export function CardBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('px-5 py-4', className)}>{children}</div>
}
