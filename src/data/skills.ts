import type { SkillCategory } from '@/types'

export const skillCategories: SkillCategory[] = [
  {
    name: 'Frontend',
    skills: [
      { name: 'React', level: 'expert' },
      { name: 'TypeScript', level: 'expert' },
      { name: 'JavaScript', level: 'expert' },
      { name: 'HTML / CSS', level: 'expert' },
      { name: 'Tailwind CSS', level: 'expert' },
      { name: 'Next.js', level: 'proficient' },
      { name: 'Framer Motion', level: 'proficient' },
      { name: 'Flutter', level: 'proficient' },
    ],
  },
  {
    name: 'Backend & Databases',
    skills: [
      { name: 'Python', level: 'expert' },
      { name: 'Django', level: 'proficient' },
      { name: 'FastAPI', level: 'proficient' },
      { name: 'Java', level: 'proficient' },
      { name: 'PHP', level: 'proficient' },
      { name: 'Node.js', level: 'proficient' },
      { name: 'PostgreSQL', level: 'proficient' },
    ],
  },
  {
    name: 'AI & APIs',
    skills: [
      { name: 'Anthropic API', level: 'expert' },
      { name: 'OpenAI API', level: 'proficient' },
      { name: 'OpenCV', level: 'proficient' },
      { name: 'REST APIs', level: 'expert' },
      { name: 'Stripe API', level: 'proficient' },
      { name: 'GitHub API', level: 'proficient' },
    ],
  },
  {
    name: 'Tools & DevOps',
    skills: [
      { name: 'Git / GitHub', level: 'expert' },
      { name: 'Vite', level: 'expert' },
      { name: 'Vercel', level: 'proficient' },
      { name: 'Figma', level: 'proficient' },
      { name: 'Docker', level: 'learning' },
      { name: 'Linux', level: 'proficient' },
    ],
  },
]
