import { cn } from '@/lib/cn'

interface CardProps {
  children: React.ReactNode
  className?: string
}

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-[var(--color-border)]',
        'bg-[var(--color-bg-elevated)]',
        'transition-all duration-300',
        className
      )}
    >
      {children}
    </div>
  )
}
