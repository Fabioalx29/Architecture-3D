import { useParams } from 'react-router'
import { useProjects } from '@/hooks/useProjects'
import { ProjectDetail } from '@/components/projects/ProjectDetail'
import NotFound from '@/pages/NotFound'

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>()
  const projects = useProjects()
  const index = projects.findIndex((project) => project.slug === slug)

  if (index === -1) return <NotFound scope="project" />

  const total = projects.length
  const project = projects[index]
  const previous = projects[(index - 1 + total) % total]
  const next = projects[(index + 1) % total]

  // key: ao ir de um projeto para outro, a página reinicia suas animações
  return (
    <ProjectDetail
      key={project.slug}
      project={project}
      previous={previous}
      next={next}
      position={index + 1}
      total={total}
    />
  )
}
