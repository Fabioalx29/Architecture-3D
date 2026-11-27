import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { aboutImages, studio } from '@/data/site'
import { projects } from '@/data/projects'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'
import { Container } from '@/components/ui/Container'
import { LineMask } from '@/components/ui/LineMask'
import { AboutFigure } from './AboutFigure'

// A segunda linha do título recua, como no título da página inicial
const lineClasses = ['', 'pl-[6vw] italic text-ash-300 lg:pl-[12vw]']

/**
 * Abertura da página: título grande em duas linhas escalonadas e, abaixo, a
 * ficha do estúdio à esquerda e a fotografia principal sangrando à direita.
 */
export function AboutIntro() {
  const { t } = useTranslation()
  const titleLines = t('about.titleLines', { returnObjects: true }) as unknown as string[]

  const facts = [
    { label: t('about.facts.founded'), value: studio.founded },
    { label: t('about.facts.practice'), value: t('about.facts.practiceValue') },
    { label: t('about.facts.projects'), value: String(projects.length).padStart(2, '0') },
  ]

  return (
    <section className="bg-ink-950 pt-32 pb-28 lg:pt-44 lg:pb-40">
      <Container>
        <motion.p className="eyebrow" {...fadeUp(0.2)}>
          {t('about.eyebrow')}
        </motion.p>

        <h1
          aria-label={titleLines.join(' ')}
          className="mt-8 font-display text-page-title tracking-tightest text-bone-50 lg:mt-12"
        >
          {titleLines.map((line, index) => (
            <LineMask key={index} delay={0.35 + index * 0.14} className={cn(lineClasses[index])}>
              {line}
            </LineMask>
          ))}
        </h1>

        <div className="mt-20 grid gap-y-14 lg:mt-32 lg:grid-cols-12 lg:items-end">
          <motion.dl
            className="grid gap-6 font-detail text-[0.6875rem] uppercase tracking-[0.16em] lg:col-span-3 lg:pb-10"
            {...fadeUp(0.9)}
          >
            {facts.map((fact) => (
              <div key={fact.label} className="border-t border-line pt-4">
                <dt className="text-ash-500">{fact.label}</dt>
                <dd className="mt-2 text-bone-100">{fact.value}</dd>
              </div>
            ))}
          </motion.dl>

          <AboutFigure
            image={aboutImages.intro}
            alt={t('about.images.intro')}
            figure={1}
            ratio="aspect-4/3 lg:aspect-16/10"
            sizes="(min-width: 1024px) 66vw, 100vw"
            parallax={60}
            eager
            className="lg:col-span-8 lg:col-start-5"
          />
        </div>
      </Container>
    </section>
  )
}
