import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'markerless-tracking',
    title: 'Markerless Tracking System',
    description:
      'University research project using computer vision to track motion without physical markers. Built with OpenCV and a React dashboard for real-time visualization.',
    image: '',
    techStack: ['Python', 'OpenCV', 'React', 'FastAPI', 'NumPy'],
    category: 'ai',
    githubUrl: 'https://github.com/tashman77',
    featured: true,
  },
  {
    id: 'ai-chat-dashboard',
    title: 'AI Chat Dashboard',
    description:
      'Real-time chat interface powered by the Anthropic API with streaming responses, conversation history, and a prompt library for common tasks.',
    image: '',
    techStack: ['React', 'TypeScript', 'Anthropic API', 'Tailwind CSS', 'Node.js'],
    category: 'ai',
    liveUrl: '#',
    githubUrl: 'https://github.com/tashman77',
    featured: true,
  },
  {
    id: 'api-integration-hub',
    title: 'API Integration Hub',
    description:
      'Unified dashboard aggregating data from multiple third-party APIs with webhook handling, real-time updates, and a clean management interface.',
    image: '',
    techStack: ['Next.js', 'Prisma', 'PostgreSQL', 'Stripe API', 'GitHub API'],
    category: 'api',
    liveUrl: '#',
    githubUrl: 'https://github.com/tashman77',
    featured: true,
  },
  {
    id: 'portfolio',
    title: 'Developer Portfolio',
    description:
      'This site — built with Vite, React, TypeScript, Tailwind v4, and Framer Motion. Dark-mode first, fully responsive, smooth scroll navigation.',
    image: '',
    techStack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    category: 'web',
    githubUrl: 'https://github.com/tashman77',
    featured: false,
  },
]
