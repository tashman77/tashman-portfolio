import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { Send, Github, Linkedin, Mail, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Button } from '@/components/ui/Button'
import { fadeInUp, slideInLeft } from '@/lib/motion'
import { cn } from '@/lib/cn'

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  message: z.string().min(20, 'Please describe your project (at least 20 characters)'),
})

type FormData = z.infer<typeof schema>

const inputBase = cn(
  'w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200',
  'bg-[var(--color-bg-subtle)] border border-[var(--color-border)]',
  'text-[var(--color-text)] placeholder:text-[var(--color-text-dim)]',
  'focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/30'
)

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  async function onSubmit(_data: FormData) {
    // Simulate async submission — wire up EmailJS here later
    await new Promise(resolve => setTimeout(resolve, 800))
    toast.success("Message sent! I'll get back to you soon.")
    reset()
  }

  function onError() {
    // Focus the first field with an error for screen-reader/keyboard users
    if (errors.name) setFocus('name')
    else if (errors.email) setFocus('email')
    else if (errors.message) setFocus('message')
  }

  return (
    <SectionWrapper id="contact" label="Work with me" title="Let's Collaborate">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Left: pitch */}
        <motion.div variants={slideInLeft} className="flex flex-col justify-center">
          <p
            className="text-base lg:text-lg leading-relaxed mb-8"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Whether you have a project in mind, need a technical collaborator, or just want to
            talk shop about AI tooling and web development — my inbox is open.
          </p>
          <div className="flex flex-col gap-4">
            <a
              href="mailto:yousef@example.com"
              className="flex items-center gap-3 text-sm group transition-colors w-fit"
              style={{ color: 'var(--color-text-muted)' }}
            >
              <span
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
                style={{ background: 'var(--color-accent-bg)', color: 'var(--color-accent)' }}
              >
                <Mail size={16} />
              </span>
              <span className="group-hover:text-[var(--color-accent)] transition-colors">
                yousef@example.com
              </span>
            </a>
            <a
              href="https://github.com/tashman77"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm group transition-colors w-fit"
              style={{ color: 'var(--color-text-muted)' }}
            >
              <span
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--color-accent-bg)', color: 'var(--color-accent)' }}
              >
                <Github size={16} />
              </span>
              <span className="group-hover:text-[var(--color-accent)] transition-colors">
                github.com/tashman77
              </span>
            </a>
            <a
              href="https://www.linkedin.com/in/tashman03/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm group transition-colors w-fit"
              style={{ color: 'var(--color-text-muted)' }}
            >
              <span
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--color-accent-bg)', color: 'var(--color-accent)' }}
              >
                <Linkedin size={16} />
              </span>
              <span className="group-hover:text-[var(--color-accent)] transition-colors">
                linkedin.com/in/tashman03
              </span>
            </a>
          </div>
        </motion.div>

        {/* Right: form */}
        <motion.div variants={fadeInUp}>
          <form onSubmit={handleSubmit(onSubmit, onError)} className="flex flex-col gap-5">
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-mono tracking-wider uppercase mb-1.5"
                style={{ color: 'var(--color-text-muted)' }}
              >
                Name
              </label>
              <input
                id="name"
                placeholder="Your name"
                autoComplete="name"
                aria-describedby={errors.name ? 'name-error' : undefined}
                aria-invalid={!!errors.name}
                className={cn(inputBase, errors.name && 'border-red-500/60 focus:border-red-500')}
                {...register('name')}
              />
              {errors.name && (
                <p id="name-error" role="alert" className="mt-1 text-xs text-red-400">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-mono tracking-wider uppercase mb-1.5"
                style={{ color: 'var(--color-text-muted)' }}
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                aria-describedby={errors.email ? 'email-error' : undefined}
                aria-invalid={!!errors.email}
                className={cn(inputBase, errors.email && 'border-red-500/60 focus:border-red-500')}
                {...register('email')}
              />
              {errors.email && (
                <p id="email-error" role="alert" className="mt-1 text-xs text-red-400">{errors.email.message}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="block text-xs font-mono tracking-wider uppercase mb-1.5"
                style={{ color: 'var(--color-text-muted)' }}
              >
                Project Description
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Tell me about your project..."
                aria-describedby={errors.message ? 'message-error' : undefined}
                aria-invalid={!!errors.message}
                className={cn(
                  inputBase,
                  'resize-none',
                  errors.message && 'border-red-500/60 focus:border-red-500'
                )}
                {...register('message')}
              />
              {errors.message && (
                <p id="message-error" role="alert" className="mt-1 text-xs text-red-400">{errors.message.message}</p>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting}
              className="self-start mt-1"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={15} className="animate-spin" /> Sending...
                </>
              ) : (
                <>
                  Send Message <Send size={15} />
                </>
              )}
            </Button>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
