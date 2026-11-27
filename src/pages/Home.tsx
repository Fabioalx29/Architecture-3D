import { Hero } from '@/components/home/Hero'
import { ProjectsSection } from '@/components/projects/ProjectsSection'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function Home() {
  useDocumentTitle()

  return (
    <main>
      <Hero />
      <ProjectsSection />
    </main>
  )
}
