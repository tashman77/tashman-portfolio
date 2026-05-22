import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { scaleIn } from '@/lib/motion'
import type { Project } from '@/types'

const CATEGORY_COLORS: Record<Project['category'], string> = {
  ai: 'text-[#67e8f9]',
  api: 'text-[#86efac]',
  web: 'text-[#c4b5fd]',
  fullstack: 'text-[#fda4af]',
}

const CATEGORY_LABELS: Record<Project['category'], string> = {
  ai: 'AI',
  api: 'API',
  web: 'Web',
  fullstack: 'Full-Stack',
}

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.div
      variants={scaleIn}
      className="rounded-2xl overflow-hidden flex flex-col group glow-border"
      style={{
        background: 'var(--color-bg-elevated)',
      }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Image / Screenshot area */}
      <div
        className="relative h-44 flex items-center justify-center overflow-hidden"
        style={{ background: 'var(--color-bg-subtle)' }}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            width={640}
            height={176}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        ) : (
          /* Placeholder with grid + category label */
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(var(--color-ghost) 1px, transparent 1px), linear-gradient(90deg, var(--color-ghost) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'radial-gradient(circle at 50% 50%, rgba(6,182,212,0.06), transparent 70%)',
              }}
            />
            <span
              className={`relative text-4xl font-black opacity-20 ${CATEGORY_COLORS[project.category]}`}
            >
              {'{'}
            </span>
            <span className={`relative text-lg font-mono font-semibold ${CATEGORY_COLORS[project.category]}`}>
              {CATEGORY_LABELS[project.category]}
            </span>
            <span
              className={`relative text-4xl font-black opacity-20 ${CATEGORY_COLORS[project.category]}`}
            >
              {'}'}
            </span>
          </div>
        )}

        {/* Top-right link icons overlay */}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {project.liveUrl && project.liveUrl !== '#' && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live demo"
              className="w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors"
              style={{ background: 'var(--color-bg)/80', color: 'var(--color-accent)' }}
            >
              <ExternalLink size={14} />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub repo"
              className="w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors"
              style={{ background: 'var(--color-bg)/80', color: 'var(--color-text-muted)' }}
            >
              <Github size={14} />
            </a>
          )}
        </div>

        {/* Featured badge */}
        {project.featured && (
          <div
            className="absolute top-3 left-3 px-2 py-0.5 rounded-full text-xs font-mono"
            style={{
              background: 'var(--color-accent)',
              color: 'var(--color-bg)',
            }}
          >
            Featured
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5">
        <h3
          className="font-semibold mb-2 leading-snug"
          style={{ color: 'var(--color-text)' }}
        >
          {project.title}
        </h3>
        <p
          className="text-sm leading-relaxed mb-4 flex-1 line-clamp-3"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {project.description}
        </p>

        {/* Tech stack tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {project.techStack.map(tech => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        {/* Footer links */}
        <div className="flex items-center gap-4 mt-4 pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
          {project.liveUrl && project.liveUrl !== '#' && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs transition-colors"
              style={{ color: 'var(--color-accent)' }}
            >
              <ExternalLink size={12} /> Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs transition-colors"
              style={{ color: 'var(--color-text-muted)' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-text)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-text-muted)')}
            >
              <Github size={12} /> Source
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}
