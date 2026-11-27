import { AnimatePresence, motion } from 'motion/react'
import type { Project, ProjectFilter } from '@/types/project'
import { ProjectTile, type TileLayout } from './ProjectTile'

/**
 * Composição em 9 posições, repetida (4 fileiras de 2 a 3 fotografias). A
 * posição vem da ORDEM na lista filtrada (e não do projeto), então qualquer
 * filtro produz uma grade equilibrada.
 *
 * Desktop: 12 colunas; nenhuma foto passa de 7 colunas, as proporções são mais
 * horizontais (menos altura por item) e os recuos verticais são curtos. Mobile:
 * coluna única, alternando largura total e largura reduzida alinhada à direita.
 */
const layouts: TileLayout[] = [
  // Fileira 1
  {
    column: 'w-full lg:col-span-6',
    ratio: 'aspect-3/2',
    offset: '',
    sizes: '(min-width: 1024px) 50vw, 100vw',
    size: 'lg',
  },
  {
    column: 'ml-auto w-[80%] lg:ml-0 lg:w-full lg:col-span-4 lg:col-start-8',
    ratio: 'aspect-4/5',
    offset: 'lg:mt-14',
    sizes: '(min-width: 1024px) 33vw, 80vw',
    size: 'md',
  },
  // Fileira 2
  {
    column: 'w-[88%] lg:w-full lg:col-span-4 lg:col-start-2',
    ratio: 'aspect-4/5',
    offset: '',
    sizes: '(min-width: 1024px) 33vw, 88vw',
    size: 'md',
  },
  {
    column: 'ml-auto w-full lg:ml-0 lg:col-span-5 lg:col-start-7',
    ratio: 'aspect-4/3',
    offset: 'lg:mt-10',
    sizes: '(min-width: 1024px) 42vw, 100vw',
    size: 'md',
  },
  // Fileira 3
  {
    column: 'w-full lg:col-span-7',
    ratio: 'aspect-16/10',
    offset: '',
    sizes: '(min-width: 1024px) 58vw, 100vw',
    size: 'lg',
  },
  {
    column: 'ml-auto w-[72%] lg:ml-0 lg:w-full lg:col-span-3 lg:col-start-10',
    ratio: 'aspect-3/4',
    offset: 'lg:mt-20',
    sizes: '(min-width: 1024px) 25vw, 72vw',
    size: 'sm',
  },
  // Fileira 4
  {
    column: 'w-[78%] lg:w-full lg:col-span-4',
    ratio: 'aspect-square',
    offset: '',
    sizes: '(min-width: 1024px) 33vw, 78vw',
    size: 'md',
  },
  {
    column: 'ml-auto w-full lg:ml-0 lg:col-span-4 lg:col-start-5',
    ratio: 'aspect-4/5',
    offset: 'lg:mt-12',
    sizes: '(min-width: 1024px) 33vw, 100vw',
    size: 'md',
  },
  {
    column: 'w-[72%] lg:w-full lg:col-span-3 lg:col-start-10',
    ratio: 'aspect-3/4',
    offset: 'lg:mt-24',
    sizes: '(min-width: 1024px) 25vw, 72vw',
    size: 'sm',
  },
]

interface ProjectGridProps {
  projects: Project[]
  filter: ProjectFilter
}

export function ProjectGrid({ projects, filter }: ProjectGridProps) {
  return (
    // mode="wait": a grade atual some antes da nova entrar (troca de filtro suave)
    <AnimatePresence mode="wait">
      <motion.div
        key={filter}
        className="grid grid-cols-1 gap-x-6 gap-y-12 lg:grid-cols-12 lg:items-start lg:gap-x-8 lg:gap-y-16"
        exit={{ opacity: 0, transition: { duration: 0.3 } }}
      >
        {projects.map((project, index) => (
          <ProjectTile
            key={project.slug}
            project={project}
            index={index}
            layout={layouts[index % layouts.length]}
          />
        ))}
      </motion.div>
    </AnimatePresence>
  )
}
