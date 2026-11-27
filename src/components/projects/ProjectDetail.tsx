import type { Project } from '@/types/project'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { ProjectGallery } from './ProjectGallery'
import { ProjectHero } from './ProjectHero'
import { ProjectInfo } from './ProjectInfo'
import { ProjectPager } from './ProjectPager'

interface ProjectDetailProps {
  project: Project
  previous: Project
  next: Project
  /** Posição do projeto na lista (1 = primeiro) */
  position: number
  total: number
}

/** Página de um projeto: abertura, conceito e materiais, galeria e navegação. */
export function ProjectDetail({ project, previous, next, position, total }: ProjectDetailProps) {
  useDocumentTitle(project.title)

  return (
    <main className="bg-ink-950">
      <ProjectHero project={project} position={position} total={total} />
      <ProjectInfo project={project} />
      <ProjectGallery project={project} />
      {total > 1 && <ProjectPager previous={previous} next={next} />}
    </main>
  )
}
