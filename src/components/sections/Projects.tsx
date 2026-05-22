import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { ProjectCard } from './ProjectCard'
import { projects } from '@/data/projects'
import { cn } from '@/lib/cn'
import type { Project } from '@/types'

type Filter = 'all' | Project['category']

const VALID_FILTERS = new Set(['all', 'ai', 'api', 'web', 'fullstack'])

const FILTERS: { label: string; value: Filter }[] = [
  { label: 'All', value: 'all' },
  { label: 'AI', value: 'ai' },
  { label: 'API', value: 'api' },
  { label: 'Web', value: 'web' },
  { label: 'Full-Stack', value: 'fullstack' },
]

export function Projects() {
  const [searchParams, setSearchParams] = useSearchParams()
  const raw = searchParams.get('filter') ?? 'all'
  const active: Filter = VALID_FILTERS.has(raw) ? (raw as Filter) : 'all'

  function setFilter(value: Filter) {
    if (value === 'all') {
      setSearchParams({}, { replace: true })
    } else {
      setSearchParams({ filter: value }, { replace: true })
    }
  }

  const filtered = active === 'all' ? projects : projects.filter(p => p.category === active)

  return (
    <SectionWrapper
      id="projects"
      label="What I've built"
      title="Projects"
      className="bg-[var(--color-bg-elevated)]"
    >
      {/* Filter tabs */}
      <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2 mb-10">
        {FILTERS.map(f => (
          <button
            key={f.value}
            role="tab"
            aria-selected={active === f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              'px-4 py-1.5 rounded-full text-sm font-mono',
              'transition-[color,background-color,border-color] duration-200',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]',
              active === f.value
                ? 'text-[var(--color-bg)] bg-[var(--color-accent)]'
                : 'text-[var(--color-text-muted)] border border-[var(--color-border)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Project grid */}
      {filtered.length > 0 ? (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map(project => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div
          className="flex flex-col items-center justify-center py-24 text-center"
          role="status"
          aria-live="polite"
        >
          <p
            className="text-5xl font-black mb-4 opacity-20"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-accent)' }}
          >
            {'{ }'}
          </p>
          <p className="text-sm font-mono" style={{ color: 'var(--color-text-dim)' }}>
            No projects in this category yet.
          </p>
        </div>
      )}
    </SectionWrapper>
  )
}
