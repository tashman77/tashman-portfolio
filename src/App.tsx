import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'sonner'
import { lazy, Suspense } from 'react'
import { Layout } from '@/components/layout/Layout'

/* Lazy-loaded pages for code splitting */
const HomePage        = lazy(() => import('@/pages/HomePage'))
const AboutPage       = lazy(() => import('@/pages/AboutPage'))
const ProjectsPage    = lazy(() => import('@/pages/ProjectsPage'))
const SkillsPage      = lazy(() => import('@/pages/SkillsPage'))
const TestimonialsPage = lazy(() => import('@/pages/TestimonialsPage'))
const ContactPage     = lazy(() => import('@/pages/ContactPage'))
const NotFoundPage    = lazy(() => import('@/pages/NotFoundPage'))

function PageLoader() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: 'var(--color-bg)' }}
    >
      <div
        className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
        style={{ borderColor: 'var(--color-accent)', borderTopColor: 'transparent' }}
      />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'var(--color-bg-elevated)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-text)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
          },
        }}
      />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index       element={<HomePage />} />
            <Route path="about"        element={<AboutPage />} />
            <Route path="projects"     element={<ProjectsPage />} />
            <Route path="skills"       element={<SkillsPage />} />
            <Route path="testimonials" element={<TestimonialsPage />} />
            <Route path="contact"      element={<ContactPage />} />
            <Route path="*"            element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
