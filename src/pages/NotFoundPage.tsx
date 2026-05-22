import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { fadeInUp, stagger } from '@/lib/motion'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(var(--color-border) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          opacity: 0.5,
        }}
      />

      {/* Ghost 404 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
      >
        <span
          className="select-none font-black leading-none"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(160px, 30vw, 400px)',
            color: 'transparent',
            WebkitTextStroke: '1px var(--color-ghost)',
            letterSpacing: '-0.02em',
          }}
        >
          404
        </span>
      </div>

      {/* Content */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center"
      >
        <motion.p
          variants={fadeInUp}
          className="text-xs font-mono tracking-widest uppercase mb-4"
          style={{ color: 'var(--color-accent)' }}
        >
          Error_404
        </motion.p>

        <motion.h1
          variants={fadeInUp}
          className="font-black mb-4"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            color: 'var(--color-text)',
            letterSpacing: '0.02em',
          }}
        >
          Page Not Found
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="text-sm mb-8 max-w-sm mx-auto"
          style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)', lineHeight: 1.8 }}
        >
          The page you're looking for doesn't exist or has been moved.
        </motion.p>

        <motion.div variants={fadeInUp}>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded text-xs font-mono tracking-widest uppercase transition-all duration-200"
            style={{
              background: 'var(--color-accent)',
              color: 'var(--color-bg)',
              boxShadow: '0 0 20px rgba(6,182,212,0.3)',
            }}
          >
            <ArrowLeft size={13} /> Back Home
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}
