import { useTranslation } from 'react-i18next'
import { aboutImages } from '@/data/site'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { AboutFigure } from './AboutFigure'

/** Apresentação do estúdio: texto à esquerda, fotografia vertical deslocada à direita. */
export function AboutStudio() {
  const { t } = useTranslation()
  const paragraphs = t('about.studio.paragraphs', { returnObjects: true }) as unknown as string[]

  return (
    <section
      aria-labelledby="about-studio-title"
      className="border-t border-line bg-ink-950 py-28 lg:py-44"
    >
      <Container>
        <div className="grid gap-y-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow">{t('about.studio.eyebrow')}</p>
              <h2
                id="about-studio-title"
                className="mt-8 max-w-xl font-display text-section tracking-tightest text-bone-50"
              >
                {t('about.studio.heading')}
              </h2>
            </Reveal>
            <div className="mt-12 max-w-md space-y-6 text-lead text-ash-300 lg:mt-20 lg:ml-[16.666%]">
              {paragraphs.map((paragraph, index) => (
                <Reveal key={index} delay={0.08 * (index + 1)}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <AboutFigure
            image={aboutImages.studio}
            alt={t('about.images.studio')}
            figure={2}
            ratio="aspect-3/4"
            sizes="(min-width: 1024px) 38vw, 100vw"
            parallax={50}
            className="lg:col-span-4 lg:col-start-9 lg:mt-32"
          />
        </div>
      </Container>
    </section>
  )
}
