import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import type { Project } from '@/types/project'
import { cn } from '@/lib/cn'
import { Container } from '@/components/ui/Container'

interface ProjectPagerProps {
  previous: Project
  next: Project
}

interface PagerLinkProps {
  project: Project
  direction: 'previous' | 'next'
}

function PagerLink({ project, direction }: PagerLinkProps) {
  const { t } = useTranslation()
  const isNext = direction === 'next'

  return (
    <Link
      to={`/projects/${project.slug}`}
      className={cn(
        'group press block py-14 lg:py-24',
        isNext
          ? 'border-t border-line lg:border-t-0 lg:border-l lg:pl-12 lg:text-right'
          : 'lg:pr-12',
      )}
    >
      <p className="eyebrow">{isNext ? t('project.nextProject') : t('project.previousProject')}</p>
      <p
        className={cn(
          'mt-6 font-display text-headline tracking-tightest text-bone-50 transition-transform duration-700 ease-cinematic',
          isNext ? 'group-hover:-translate-x-2' : 'group-hover:translate-x-2',
        )}
      >
        {project.title}
      </p>
      <p className="mt-4 font-detail text-[0.6875rem] uppercase tracking-[0.18em] text-ash-500">
        {t(`categories.${project.category}`)} — {project.year}
      </p>
    </Link>
  )
}

/** Anterior e próximo seguem a ordem do array de projetos e voltam ao início no fim. */
export function ProjectPager({ previous, next }: ProjectPagerProps) {
  const { t } = useTranslation()
  return (
    <nav aria-label={t('project.moreProjects')} className="border-t border-line bg-ink-950">
      <Container>
        <div className="grid lg:grid-cols-2">
          <PagerLink project={previous} direction="previous" />
          <PagerLink project={next} direction="next" />
        </div>

        <div className="flex justify-center border-t border-line py-10">
          <Link
            to="/#projects"
            className="link-line text-[0.8125rem] font-medium uppercase tracking-[0.22em] text-bone-50"
          >
            {t('common.allProjects')}
          </Link>
        </div>
      </Container>
    </nav>
  )
}
