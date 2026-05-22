import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { TestimonialCard } from './TestimonialCard'
import { testimonials } from '@/data/testimonials'

export function Testimonials() {
  return (
    <SectionWrapper
      id="testimonials"
      label="What people say"
      title="Testimonials"
      className="bg-[var(--color-bg-elevated)]"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map(t => (
          <TestimonialCard key={t.id} testimonial={t} />
        ))}
      </div>
    </SectionWrapper>
  )
}
