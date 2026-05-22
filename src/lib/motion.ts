import type { Variants } from 'framer-motion'

// Respect prefers-reduced-motion: pass these variants to motion components.
// When the user prefers reduced motion, all animations resolve instantly with
// no positional shift — only opacity fades (which are generally safe).
const reduced = typeof window !== 'undefined'
  && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const fadeInUp: Variants = {
  hidden:  { opacity: 0, y: reduced ? 0 : 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: reduced ? 0.01 : 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

export const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: reduced ? 0.01 : 0.4 },
  },
}

export const stagger: Variants = {
  hidden:  {},
  visible: {
    transition: { staggerChildren: reduced ? 0 : 0.1 },
  },
}

export const scaleIn: Variants = {
  hidden:  { opacity: 0, scale: reduced ? 1 : 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: reduced ? 0.01 : 0.4, ease: 'easeOut' },
  },
}

export const slideInLeft: Variants = {
  hidden:  { opacity: 0, x: reduced ? 0 : -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: reduced ? 0.01 : 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}
