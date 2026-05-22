import { motion, useMotionValue, useMotionTemplate, useAnimationFrame } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Download, ArrowRight, Github, Linkedin } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { GridPattern } from '@/components/ui/the-infinite-grid'
import { fadeInUp, stagger } from '@/lib/motion'

export function Hero() {
  /* Infinite scrolling grid offsets */
  const gridOffsetX = useMotionValue(0)
  const gridOffsetY = useMotionValue(0)

  useAnimationFrame(() => {
    gridOffsetX.set((gridOffsetX.get() + 0.4) % 40)
    gridOffsetY.set((gridOffsetY.get() + 0.4) % 40)
  })

  /* Mouse-reveal mask */
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const maskImage = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, black, transparent)`

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const { left, top } = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - left)
    mouseY.set(e.clientY - top)
  }

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden"
    >
      {/* ── Background: dim scrolling grid ── */}
      <div className="absolute inset-0 z-0" style={{ opacity: 0.06, color: 'var(--color-accent)' }}>
        <GridPattern offsetX={gridOffsetX} offsetY={gridOffsetY} />
      </div>

      {/* ── Background: mouse-reveal bright grid ── */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          maskImage,
          WebkitMaskImage: maskImage,
          opacity: 0.45,
          color: 'var(--color-accent)',
        }}
      >
        <GridPattern offsetX={gridOffsetX} offsetY={gridOffsetY} />
      </motion.div>

      {/* ── Ambient glow orbs ── */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Cyan glow — bottom left */}
        <div
          className="absolute"
          style={{
            width: 600,
            height: 600,
            bottom: -180,
            left: -120,
            background: 'radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 65%)',
            animation: 'glow-pulse 6s ease-in-out infinite',
          }}
        />
        {/* Cyan glow — top right */}
        <div
          className="absolute"
          style={{
            width: 500,
            height: 500,
            top: -120,
            right: -80,
            background: 'radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 70%)',
            animation: 'glow-pulse 8s ease-in-out infinite reverse',
          }}
        />
      </div>

      {/* ── Ghost name — outlined Bebas Neue ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center pointer-events-none overflow-hidden z-0"
      >
        <span
          className="select-none leading-none font-black"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(100px, 22vw, 300px)',
            color: 'transparent',
            WebkitTextStroke: '1px var(--color-ghost)',
            letterSpacing: '-0.01em',
            opacity: 0.85,
            transform: 'translateX(-2%)',
          }}
        >
          TASHMAN
        </span>
      </div>

      {/* ── Main hero content ── */}
      <div className="relative z-10 max-w-6xl mx-auto w-full pt-20">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Terminal label + blinking cursor */}
          <motion.p
            variants={fadeInUp}
            className="text-xs tracking-widest uppercase mb-6 cursor-blink"
            style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-mono)' }}
          >
            Web Developer &amp; AI Tooling Enthusiast
          </motion.p>

          {/* Name — Bebas Neue */}
          <motion.h1
            variants={fadeInUp}
            className="leading-none mb-5 font-black"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(52px, 9vw, 112px)',
              color: 'var(--color-text)',
              letterSpacing: '0.01em',
            }}
          >
            Yousef
            <br />
            <span style={{ color: 'var(--color-accent)' }}>Tashman</span>
          </motion.h1>

          {/* Animated accent bar */}
          <motion.div
            variants={fadeInUp}
            className="mb-8 rounded-full overflow-hidden"
            style={{ width: 64, height: 2, background: 'var(--color-bg-subtle)' }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'var(--color-accent)', boxShadow: '0 0 8px var(--color-accent)' }}
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ delay: 0.9, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={fadeInUp}
            className="leading-relaxed mb-10 max-w-xl"
            style={{
              color: 'var(--color-text-muted)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.875rem',
              lineHeight: '1.85',
            }}
          >
            Building AI-powered applications and modern web experiences.
            <br />
            CS graduate turning algorithmic thinking into clean, shipped products.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-3 mb-10">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded text-xs font-mono tracking-widest uppercase transition-all duration-200 font-bold"
              style={{
                background: 'var(--color-accent)',
                color: 'var(--color-bg)',
                boxShadow: '0 0 20px rgba(6,182,212,0.3)',
              }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 28px rgba(6,182,212,0.5)')}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 0 20px rgba(6,182,212,0.3)')}
            >
              View My Work <ArrowRight size={13} />
            </Link>
            <Button href="/resume.pdf" variant="secondary" download>
              <Download size={13} /> Resume
            </Button>
          </motion.div>

          {/* Social links */}
          <motion.div variants={fadeInUp} className="flex items-center gap-5">
            <a
              href="https://github.com/tashman77"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-mono tracking-wider uppercase transition-all duration-200 group"
              style={{ color: 'var(--color-text-muted)' }}
            >
              <span
                className="w-7 h-7 rounded flex items-center justify-center border transition-all duration-200 group-hover:text-[var(--color-accent)]"
                style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--color-accent)'
                  e.currentTarget.style.boxShadow = '0 0 8px rgba(6,182,212,0.3)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--color-border)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <Github size={13} />
              </span>
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/tashman03/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-mono tracking-wider uppercase transition-all duration-200 group"
              style={{ color: 'var(--color-text-muted)' }}
            >
              <span
                className="w-7 h-7 rounded flex items-center justify-center border transition-all duration-200"
                style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--color-accent)'
                  e.currentTarget.style.color = 'var(--color-accent)'
                  e.currentTarget.style.boxShadow = '0 0 8px rgba(6,182,212,0.3)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--color-border)'
                  e.currentTarget.style.color = 'var(--color-text-muted)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <Linkedin size={13} />
              </span>
              LinkedIn
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-6 flex items-center gap-3 z-10"
      >
        <motion.div
          animate={{ scaleY: [1, 0.4, 1] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="w-px h-10 origin-top"
          style={{ background: 'var(--color-accent)', opacity: 0.5 }}
        />
        <span
          className="text-xs font-mono tracking-widest uppercase"
          style={{ color: 'var(--color-text-dim)' }}
        >
          scroll
        </span>
      </motion.div>

      {/* ── Corner watermark ── */}
      <div
        className="absolute top-24 right-6 text-xs font-mono opacity-20 hidden lg:block z-10"
        style={{ color: 'var(--color-accent)', writingMode: 'vertical-rl' }}
      >
        PORTFOLIO_2026
      </div>
    </section>
  )
}
