import { useTranslation } from 'react-i18next'
import { aboutImages } from '@/data/site'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { AboutFigure } from './AboutFigure'

/** Filosofia arquitetônica: uma frase em escala grande, a fotografia e dois parágrafos. */
export function AboutPhilosophy() {
  const { t } = useTranslation()
  const paragraphs = t('about.philosophy.paragraphs', { returnObjects: true }) as unknown as string[]

  return (
    <section
      aria-labelledby="about-philosophy-title"
      className="border-t border-line bg-ink-950 py-28 lg:py-44"
    >
      <Container>
        <Reveal>
          <p className="eyebrow">{t('about.philosophy.eyebrow')}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2
            id="about-philosophy-title"
            className="mt-10 max-w-5xl font-display text-headline tracking-tightest text-bone-50 lg:ml-[16.666%]"
          >
            {t('about.philosophy.statement')}
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-y-14 lg:mt-32 lg:grid-cols-12 lg:items-start">
          <AboutFigure
            image={aboutImages.philosophy}
            alt={t('about.images.philosophy')}
            figure={3}
            ratio="aspect-4/3 lg:aspect-5/4"
            sizes="(min-width: 1024px) 58vw, 100vw"
            parallax={60}
            className="lg:col-span-7"
          />

          <div className="max-w-sm space-y-6 text-lead text-ash-300 lg:col-span-4 lg:col-start-9 lg:mt-48">
            {paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={0.08 * (index + 1)}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
