import { useTranslation } from 'react-i18next'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'

interface Value {
  title: string
  text: string
}

const pad = (value: number) => String(value).padStart(2, '0')

/** Valores e princípios: título à esquerda (fixo no desktop) e lista numerada à direita. */
export function AboutValues() {
  const { t } = useTranslation()
  const items = t('about.values.items', { returnObjects: true }) as unknown as Value[]

  return (
    <section
      aria-labelledby="about-values-title"
      className="border-t border-line bg-ink-950 py-28 lg:py-44"
    >
      <Container>
        <div className="grid gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <p className="eyebrow">{t('about.values.eyebrow')}</p>
                <h2
                  id="about-values-title"
                  className="mt-8 max-w-xs font-display text-section tracking-tightest text-bone-50"
                >
                  {t('about.values.heading')}
                </h2>
              </Reveal>
            </div>
          </div>

          <ol className="border-b border-line lg:col-span-7 lg:col-start-6">
            {items.map((item, index) => (
              <li key={index} className="border-t border-line">
                <Reveal delay={0.04}>
                  <div className="group grid grid-cols-[2.5rem_1fr] gap-y-3 py-8 lg:grid-cols-[3rem_1fr_1.1fr] lg:gap-x-8 lg:py-10">
                    <span
                      aria-hidden="true"
                      className="pt-1 font-detail text-[0.6875rem] tabular-nums text-ash-500 transition-colors duration-500 group-hover:text-brass-400"
                    >
                      {pad(index + 1)}
                    </span>
                    <h3 className="font-display text-title tracking-[-0.01em] text-bone-50 transition-transform duration-700 ease-cinematic group-hover:translate-x-1.5">
                      {item.title}
                    </h3>
                    <p className="col-start-2 text-[0.9375rem] leading-relaxed text-ash-400 lg:col-start-auto lg:pt-1.5">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
