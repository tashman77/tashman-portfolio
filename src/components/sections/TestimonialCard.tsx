import { motion } from 'framer-motion'
import { scaleIn } from '@/lib/motion'
import type { Testimonial } from '@/types'

interface TestimonialCardProps {
  testimonial: Testimonial
}

function getInitials(name: string) {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <motion.div
      variants={scaleIn}
      className="rounded-2xl p-6 border flex flex-col gap-4"
      style={{
        background: 'var(--color-bg-elevated)',
        borderColor: 'var(--color-border)',
      }}
      whileHover={{ borderColor: 'var(--color-accent)', y: -2 }}
      transition={{ duration: 0.2 }}
    >
      {/* Quote mark */}
      <div
        className="text-5xl font-black leading-none select-none"
        style={{ color: 'var(--color-accent)', opacity: 0.3 }}
      >
        "
      </div>

      {/* Quote text */}
      <p
        className="text-sm leading-relaxed flex-1 italic"
        style={{ color: 'var(--color-text-muted)' }}
      >
        {testimonial.quote}
      </p>

      {/* Divider */}
      <div className="h-px" style={{ background: 'var(--color-border)' }} />

      {/* Author */}
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
          style={{
            background: 'var(--color-accent-bg)',
            color: 'var(--color-accent)',
            border: '1px solid var(--color-accent-dim)',
          }}
        >
          {testimonial.avatar ? (
            <img
              src={testimonial.avatar}
              alt={testimonial.name}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            getInitials(testimonial.name)
          )}
        </div>
        <div>
          <p className="text-sm font-semibold" style={{ color: 'var(--color-text)' }}>
            {testimonial.name}
          </p>
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            {testimonial.role} · {testimonial.company}
          </p>
        </div>
      </div>
    </motion.div>
  )
}
