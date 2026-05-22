import { cn } from '@/lib/cn'

interface BadgeProps {
  children: React.ReactNode
  className?: string
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-block px-2.5 py-0.5 rounded text-xs transition-all duration-200',
        'bg-[var(--color-accent-dim)] text-[var(--color-accent)]',
        'border border-[var(--color-accent)]/15',
        'hover:border-[var(--color-accent)]/40 hover:bg-[var(--color-accent-bg)]',
        className
      )}
      style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.03em' }}
    >
      {children}
    </span>
  )
}
