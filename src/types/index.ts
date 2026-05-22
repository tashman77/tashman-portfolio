export interface Project {
  id: string
  title: string
  description: string
  image: string
  techStack: string[]
  category: 'web' | 'ai' | 'api' | 'fullstack'
  liveUrl?: string
  githubUrl?: string
  featured: boolean
}

export interface SkillCategory {
  name: string
  skills: Skill[]
}

export interface Skill {
  name: string
  level?: 'expert' | 'proficient' | 'learning'
}

export interface Testimonial {
  id: string
  quote: string
  name: string
  role: string
  company: string
  avatar?: string | null
}
