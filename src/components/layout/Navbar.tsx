import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Github, Linkedin } from 'lucide-react'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { cn } from '@/lib/cn'

const NAV_LINKS = [
  { label: 'About',        to: '/about' },
  { label: 'Projects',     to: '/projects' },
  { label: 'Skills',       to: '/skills' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact',      to: '/contact' },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'text-xs font-mono tracking-widest uppercase transition-colors duration-200',
      isActive
        ? 'text-[var(--color-accent)]'
        : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
    )

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'text-sm font-mono tracking-wider uppercase py-1 transition-colors duration-200',
      isActive ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'
    )

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--color-border)]/60 bg-[var(--color-bg)]/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="font-black tracking-widest hover:text-[var(--color-accent)] transition-colors"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.3rem',
            color: 'var(--color-text)',
            letterSpacing: '0.08em',
          }}
        >
          YT<span style={{ color: 'var(--color-accent)' }}>.</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(link => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/tashman77"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hidden md:flex w-9 h-9 items-center justify-center rounded-full text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:bg-[var(--color-bg-subtle)] transition-colors duration-200"
          >
            <Github size={17} />
          </a>
          <a
            href="https://www.linkedin.com/in/tashman03/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hidden md:flex w-9 h-9 items-center justify-center rounded-full text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:bg-[var(--color-bg-subtle)] transition-colors duration-200"
          >
            <Linkedin size={17} />
          </a>
          <ThemeToggle />

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label="Toggle menu"
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-bg-subtle)] transition-colors"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-[var(--color-border)]/60 bg-[var(--color-bg)]"
          >
            <nav className="flex flex-col px-6 py-4 gap-4">
              {NAV_LINKS.map(link => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={mobileLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="flex gap-4 pt-2 border-t border-[var(--color-border)]/60">
                <a
                  href="https://github.com/tashman77"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]"
                  onClick={() => setMenuOpen(false)}
                >
                  <Github size={15} /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/tashman03/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]"
                  onClick={() => setMenuOpen(false)}
                >
                  <Linkedin size={15} /> LinkedIn
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
