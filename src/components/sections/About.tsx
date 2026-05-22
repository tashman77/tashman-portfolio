import { motion } from 'framer-motion'
import { Code2, Plug, Brain } from 'lucide-react'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { fadeInUp, slideInLeft } from '@/lib/motion'

const specializations = [
  {
    icon: Code2,
    title: 'Web Development',
    description:
      'Crafting responsive, performant UIs with React and TypeScript. From pixel-perfect landing pages to complex SPAs.',
  },
  {
    icon: Plug,
    title: 'API Integrations',
    description:
      'Wiring up third-party services — payment gateways, analytics, productivity tools — into seamless product experiences.',
  },
  {
    icon: Brain,
    title: 'AI-Powered Apps',
    description:
      'Building with the Anthropic and OpenAI APIs to ship intelligent features: chat interfaces, content analyzers, and automation tools.',
  },
]

export function About() {
  return (
    <SectionWrapper id="about" label="Who I am" title="About Me">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Avatar side */}
        <motion.div variants={slideInLeft} className="flex justify-center lg:justify-start">
          <div className="relative">
            {/* Glow ring */}
            <div
              className="absolute inset-0 rounded-2xl"
              style={{
                background: 'radial-gradient(circle at 50% 0%, rgba(6,182,212,0.15), transparent 70%)',
              }}
            />
            <div
              className="relative w-64 h-64 rounded-2xl border-2 flex items-center justify-center overflow-hidden"
              style={{
                borderColor: 'var(--color-accent)',
                background: 'var(--color-bg-elevated)',
              }}
            >
              {/* Placeholder avatar — replace with <img src="/avatar.jpg" ... /> */}
              <div className="text-center">
                <div
                  className="text-6xl font-black mb-2 leading-none"
                  style={{ color: 'var(--color-accent)' }}
                >
                  YT
                </div>
                <p className="text-xs font-mono" style={{ color: 'var(--color-text-dim)' }}>
                  // avatar.jpg
                </p>
              </div>
            </div>
            {/* Floating accent dot */}
            <div
              className="absolute -bottom-3 -right-3 w-6 h-6 rounded-full border-2"
              style={{
                background: 'var(--color-accent)',
                borderColor: 'var(--color-bg)',
              }}
            />
          </div>
        </motion.div>

        {/* Text side */}
        <motion.div variants={fadeInUp}>
          <p
            className="text-base lg:text-lg leading-relaxed mb-6"
            style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.875rem', lineHeight: '1.8' }}
          >
            Yousef Tashman is a Computer Science graduate building at the intersection of web
            development and applied AI. Currently contributing to a university markerless tracking
            project, he brings hands-on research experience alongside a toolkit that spans Python,
            Java, PHP, Django, and Flutter.
          </p>
          <p
            className="text-base leading-relaxed"
            style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.875rem', lineHeight: '1.8' }}
          >
            Known for turning algorithmic thinking into clean, shipped products — whether that's a
            full-stack web app, an AI-powered automation tool, or a research prototype that needs
            a real interface.
          </p>
        </motion.div>
      </div>

      {/* Specialization cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16">
        {specializations.map(({ icon: Icon, title, description }) => (
          <motion.div
            key={title}
            variants={fadeInUp}
            className="rounded-xl p-6 border transition-all duration-300 group"
            style={{
              background: 'var(--color-bg-elevated)',
              borderColor: 'var(--color-border)',
            }}
            whileHover={{ y: -3 }}
            onHoverStart={e => ((e.target as HTMLElement).style.borderColor = 'var(--color-accent)')}
            onHoverEnd={e => ((e.target as HTMLElement).style.borderColor = 'var(--color-border)')}
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-colors"
              style={{ background: 'var(--color-accent-bg)' }}
            >
              <Icon size={20} style={{ color: 'var(--color-accent)' }} />
            </div>
            <h3
              className="font-semibold mb-2"
              style={{ color: 'var(--color-text)' }}
            >
              {title}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              {description}
            </p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
