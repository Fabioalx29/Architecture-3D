import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { navItems, studio } from '@/data/site'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'

/**
 * Rodapé completo, usado em todas as páginas. Composição assimétrica: uma
 * chamada grande à esquerda e, à direita, três colunas pequenas (estúdio,
 * navegação, contato) deslocadas na grade de 12 colunas.
 */
export function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-line bg-ink-950 pt-28 pb-8 lg:pt-40">
      <Container>
        <div className="grid gap-y-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">{t('footer.contact')}</p>
            <p className="mt-8 font-display text-headline tracking-tightest text-bone-50">
              {t('footer.cta')}
            </p>
            <a
              href={`mailto:${studio.email}`}
              className="link-line mt-10 text-[0.8125rem] font-medium uppercase tracking-[0.2em] text-bone-50"
            >
              {t('footer.ctaAction')}
            </a>
          </Reveal>

          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:col-span-5 lg:col-start-8 lg:grid-cols-2">
            <Reveal delay={0.1} className="sm:col-span-2">
              <p className="max-w-xs text-[0.9375rem] leading-relaxed text-ash-400">
                {t('footer.about')}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="eyebrow">{t('footer.navigate')}</p>
              <ul className="mt-6 grid gap-3.5">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={item.to}
                      className="link-line text-[0.9375rem] text-bone-100 transition-colors duration-500"
                    >
                      {t(item.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <dl className="grid gap-6 text-[0.9375rem]">
                <div>
                  <dt className="eyebrow">{t('footer.email')}</dt>
                  <dd className="mt-3">
                    <a href={`mailto:${studio.email}`} className="link-line text-bone-100">
                      {studio.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow">{t('footer.phone')}</dt>
                  <dd className="mt-3">
                    <a
                      href={`tel:${studio.phone.replace(/\s/g, '')}`}
                      className="link-line text-bone-100 tabular-nums"
                    >
                      {studio.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>

        {/* Linha final */}
        <div className="mt-28 flex flex-col gap-5 border-t border-line pt-6 font-detail text-[0.6875rem] uppercase tracking-[0.14em] text-ash-500 lg:mt-36 lg:flex-row lg:items-center lg:justify-between">
          <p>{t('footer.rights', { year })}</p>
          <p className="max-w-md normal-case tracking-normal lg:text-center">{t('footer.credits')}</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="link-line w-fit uppercase text-ash-300 transition-colors duration-500 hover:text-bone-50"
          >
            {t('common.backToTop')}
          </button>
        </div>
      </Container>
    </footer>
  )
}
