import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import type { Project } from '@/types/project'
import { easeCinematic, fadeUp } from '@/lib/motion'
import { Container } from '@/components/ui/Container'
import { LineMask } from '@/components/ui/LineMask'
import { Photo } from '@/components/ui/Photo'

interface ProjectHeroProps {
  project: Project
  /** Posição do projeto na lista (1 = primeiro) */
  position: number
  total: number
}

const pad = (value: number) => String(value).padStart(2, '0')

const label = 'font-detail text-[0.625rem] uppercase tracking-[0.22em] text-ash-300'

/**
 * Abertura da página: a fotografia ocupa a tela inteira e o nome do projeto
 * fica no canto inferior, com a ficha (local, ano, categoria) numa linha fina.
 */
export function ProjectHero({ project, position, total }: ProjectHeroProps) {
  const { t } = useTranslation()
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { cover } = project

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])

  const facts = [
    { label: t('common.location'), value: project.location },
    { label: t('common.year'), value: String(project.year) },
    { label: t('common.category'), value: t(`categories.${project.category}`) },
  ]

  return (
    <section
      ref={sectionRef}
      aria-label={project.title}
      // min-h (e não h): em telas baixas ou com título longo a seção cresce em vez de cortar a ficha
      className="relative isolate min-h-svh overflow-hidden bg-ink-950"
    >
      {/* ───────── Fotografia principal ───────── */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: easeCinematic }}
      >
        <motion.div
          className="absolute inset-x-0 -top-[8%] h-[116%]"
          style={reduceMotion ? undefined : { y: imageY }}
        >
          <motion.div
            className="size-full"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1.02 }}
            transition={{ duration: 2.2, ease: easeCinematic }}
          >
            <Photo
              src={cover.src}
              srcSet={cover.srcSet}
              sizes="100vw"
              alt={cover.alt}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="size-full object-cover"
            />
          </motion.div>
        </motion.div>

        {/* Sombreamento funcional: legibilidade do menu (topo) e do título (base) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1/4 bg-linear-to-b from-ink-950/55 to-ink-950/0"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-ink-950/90 to-ink-950/0"
        />
      </motion.div>

      {/* ───────── Texto ───────── */}
      <Container className="relative z-10 flex min-h-svh flex-col justify-between gap-16 pt-28 pb-8 lg:pt-32 lg:pb-12">
        <motion.div className="flex items-center justify-between" {...fadeUp(0.3)}>
          <Link
            to="/#projects"
            className="group inline-flex items-center gap-3 font-detail text-[0.6875rem] uppercase tracking-[0.22em] text-bone-100 transition-colors duration-500 hover:text-bone-50"
          >
            <span
              aria-hidden="true"
              className="transition-transform duration-500 ease-cinematic group-hover:-translate-x-1"
            >
              ←
            </span>
            {t('common.allProjects')}
          </Link>
          <p className="font-detail text-[0.6875rem] uppercase tracking-[0.22em] tabular-nums text-bone-100">
            {pad(position)} / {pad(total)}
          </p>
        </motion.div>

        <div>
          <h1 className="font-display text-display tracking-tightest text-bone-50">
            <LineMask delay={0.5}>{project.title}</LineMask>
          </h1>

          <motion.dl
            className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-bone-50/25 pt-5 lg:mt-12 lg:grid-cols-4"
            {...fadeUp(1)}
          >
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className={label}>{fact.label}</dt>
                <dd className="mt-2 text-[0.9375rem] text-bone-50">{fact.value}</dd>
              </div>
            ))}
            {cover.credit && (
              <div>
                <dt className={label}>{t('common.photograph')}</dt>
                <dd className="mt-2 text-[0.9375rem] text-bone-50">
                  <a
                    href={cover.credit.url}
                    target="_blank"
                    rel="noreferrer"
                    className="link-line"
                  >
                    {cover.credit.author} / {cover.credit.source}
                  </a>
                </dd>
              </div>
            )}
          </motion.dl>
        </div>
      </Container>
    </section>
  )
}
