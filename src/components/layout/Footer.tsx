import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail } from 'lucide-react'

const NAV_LINKS = [
  { label: 'About',        to: '/about' },
  { label: 'Projects',     to: '/projects' },
  { label: 'Skills',       to: '/skills' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact',      to: '/contact' },
]

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)]/60 bg-[var(--color-bg-elevated)]">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">

          {/* Brand */}
          <div>
            <Link
              to="/"
              className="inline-block font-black tracking-widest mb-3 hover:text-[var(--color-accent)] transition-colors"
              style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', letterSpacing: '0.1em', color: 'var(--color-text)' }}
            >
              YT<span style={{ color: 'var(--color-accent)' }}>.</span>
            </Link>
            <p className="text-xs leading-relaxed max-w-xs" style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)', lineHeight: 1.8 }}>
              Web Developer & AI Tooling Enthusiast. Building at the intersection of code and intelligence.
            </p>
          </div>

          {/* Quick nav */}
          <div>
            <p className="text-xs font-mono text-[var(--color-accent)] tracking-widest uppercase mb-4">
              Navigation
            </p>
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-xs font-mono tracking-wider uppercase hover:text-[var(--color-accent)] transition-colors w-fit"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Socials */}
          <div>
            <p className="text-xs font-mono text-[var(--color-accent)] tracking-widest uppercase mb-4">
              Connect
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="https://github.com/tashman77"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-xs font-mono hover:text-[var(--color-accent)] transition-colors w-fit"
                style={{ color: 'var(--color-text-muted)' }}
              >
                <Github size={14} /> github.com/tashman77
              </a>
              <a
                href="https://www.linkedin.com/in/tashman03/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-xs font-mono hover:text-[var(--color-accent)] transition-colors w-fit"
                style={{ color: 'var(--color-text-muted)' }}
              >
                <Linkedin size={14} /> linkedin.com/in/tashman03
              </a>
              <a
                href="mailto:yousef@example.com"
                className="flex items-center gap-2.5 text-xs font-mono hover:text-[var(--color-accent)] transition-colors w-fit"
                style={{ color: 'var(--color-text-muted)' }}
              >
                <Mail size={14} /> Get in touch
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--color-border)]/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs font-mono" style={{ color: 'var(--color-text-dim)' }}>
            © 2026 Yousef Tashman. All rights reserved.
          </p>
          <p className="text-xs font-mono" style={{ color: 'var(--color-text-dim)' }}>
            Built with React, Vite & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
