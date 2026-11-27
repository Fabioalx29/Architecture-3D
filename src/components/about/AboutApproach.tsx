import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { duration, easeCinematic, revealViewport } from '@/lib/motion'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'

interface Step {
  title: string
  text: string
}

const pad = (value: number) => String(value).padStart(2, '0')

/**
 * Proposta criativa: a frase que resume o método e as quatro etapas. Cada etapa
 * abre com uma linha fina que se desenha ao entrar na tela (sem cartões).
 */
export function AboutApproach() {
  const { t } = useTranslation()
  const steps = t('about.approach.steps', { returnObjects: true }) as unknown as Step[]

  return (
    <section
      aria-labelledby="about-approach-title"
      className="bg-ink-950 py-28 lg:py-44"
    >
      <Container>
        <Reveal>
          <p className="eyebrow">{t('about.approach.eyebrow')}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <blockquote>
            <p
              id="about-approach-title"
              className="mt-10 max-w-5xl font-display text-headline tracking-tightest text-bone-50"
            >
              <em>{t('about.approach.quote')}</em>
            </p>
          </blockquote>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-10 max-w-sm text-lead text-ash-400 lg:ml-[58.333%]">
            {t('about.approach.intro')}
          </p>
        </Reveal>

        <ol className="mt-24 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-36 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={index} className="relative pt-6">
              <motion.span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left bg-bone-50/40"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={revealViewport}
                transition={{ duration: duration.slow, delay: index * 0.12, ease: easeCinematic }}
              />
              <Reveal delay={index * 0.12}>
                <p className="font-detail text-[0.6875rem] tabular-nums text-brass-400">
                  {pad(index + 1)}
                </p>
                <h3 className="mt-5 font-display text-title tracking-[-0.01em] text-bone-50">
                  {step.title}
                </h3>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-ash-400">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
