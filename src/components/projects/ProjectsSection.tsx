import { useTranslation } from 'react-i18next'
import { useProjects } from '@/hooks/useProjects'
import { useProjectFilter } from '@/hooks/useProjectFilter'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { ProjectFilterBar } from './ProjectFilterBar'
import { ProjectGrid } from './ProjectGrid'

const pad = (value: number) => String(value).padStart(2, '0')

export function ProjectsSection() {
  const { t } = useTranslation()
  const projects = useProjects()
  const { options, active, setActive, visible } = useProjectFilter(projects)

  // Período coberto pelos projetos, calculado a partir dos dados
  const years = projects.map((project) => project.year)
  const period = years.length > 0 ? `${Math.min(...years)}–${Math.max(...years)}` : ''

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative scroll-mt-16 border-t border-line bg-ink-950 pt-28 pb-28 lg:pt-36 lg:pb-36"
    >
      <Container>
        {/* ───────── Cabeçalho editorial ───────── */}
        <div className="grid gap-y-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="eyebrow">{t('projects.eyebrow')}</p>
          </Reveal>

          <div className="lg:col-span-9">
            <Reveal>
              <h2
                id="projects-title"
                className="font-display text-headline tracking-tightest text-bone-50"
              >
                {t('projects.title')}
                <br />
                <em className="text-ash-400">{period}.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-8 max-w-md text-lead text-ash-400">
                {t('projects.intro')}
              </p>
            </Reveal>
          </div>
        </div>

        {/* ───────── Filtros ───────── */}
        <Reveal delay={0.2} className="mt-14 lg:mt-20">
          <div className="flex flex-col border-y border-line lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <ProjectFilterBar options={options} active={active} onChange={setActive} />
            <p role="status" className="eyebrow shrink-0 pb-5 tabular-nums lg:py-0">
              {t('projects.showing', { visible: pad(visible.length), total: pad(projects.length) })}
            </p>
          </div>
        </Reveal>

        {/* ───────── Grade ───────── */}
        <div className="mt-10 lg:mt-14">
          <ProjectGrid projects={visible} filter={active} />
        </div>
      </Container>
    </section>
  )
}
