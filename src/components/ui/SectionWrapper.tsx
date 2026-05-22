import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { cn } from '@/lib/cn'
import { stagger } from '@/lib/motion'

interface SectionWrapperProps {
  id: string
  children: React.ReactNode
  className?: string
  label?: string
  title?: string
}

export function SectionWrapper({ id, children, className, label, title }: SectionWrapperProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px 0px' })

  return (
    <section id={id} className={cn('scroll-mt-20 py-24 px-6', className)}>
      <div className="max-w-6xl mx-auto">
        {(label || title) && (
          <div className="mb-14">
            {label && (
              <p className="text-[var(--color-accent)] text-xs font-mono tracking-widest uppercase mb-3">
                {label}
              </p>
            )}
            {title && (
              <h2
                className="font-black leading-none"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                  color: 'var(--color-text)',
                  letterSpacing: '0.02em',
                }}
              >
                {title}
              </h2>
            )}
            <div className="mt-5 flex items-center gap-3">
              <div className="h-px w-12 bg-[var(--color-accent)]" style={{ boxShadow: '0 0 8px var(--color-accent)' }} />
              <div className="h-px flex-1 bg-[var(--color-border)]" />
            </div>
          </div>
        )}
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}
