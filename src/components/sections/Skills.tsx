import { motion } from 'framer-motion'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { Badge } from '@/components/ui/Badge'
import { skillCategories } from '@/data/skills'
import { fadeInUp } from '@/lib/motion'

const LEVEL_LABEL: Record<string, string> = {
  expert: '★★★',
  proficient: '★★☆',
  learning: '★☆☆',
}

export function Skills() {
  return (
    <SectionWrapper id="skills" label="My toolkit" title="Skills & Technologies">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map(category => (
          <motion.div
            key={category.name}
            variants={fadeInUp}
            className="rounded-xl p-6 border"
            style={{
              background: 'var(--color-bg-elevated)',
              borderColor: 'var(--color-border)',
            }}
          >
            <h3
              className="text-xs font-mono tracking-widest uppercase mb-5"
              style={{ color: 'var(--color-accent)' }}
            >
              {category.name}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map(skill => (
                <div key={skill.name} className="flex items-center gap-1.5 group">
                  <Badge className={skill.level === 'learning' ? 'opacity-60' : ''}>
                    {skill.name}
                  </Badge>
                  {skill.level && (
                    <span
                      className="text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 font-mono"
                      style={{ color: 'var(--color-text-dim)', fontSize: '9px' }}
                      title={skill.level}
                    >
                      {LEVEL_LABEL[skill.level]}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
