import { useTranslation } from 'react-i18next'
import type { Project } from '@/types/project'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'

const pad = (value: number) => String(value).padStart(2, '0')

/**
 * Texto conceitual e materiais. Duas colunas assimétricas: a da esquerda traz o
 * rótulo (e a área construída, em escala grande); a da direita, o conteúdo.
 */
export function ProjectInfo({ project }: { project: Project }) {
  const { t, i18n } = useTranslation()
  const { summary, concept, materials, area } = project

  return (
    <section aria-label={t('project.aboutLabel')} className="border-t border-line bg-ink-950 py-32 lg:py-48">
      <Container>
        {/* ───────── Conceito ───────── */}
        <div className="grid gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">{t('project.concept')}</p>

            {area !== undefined && (
              <div className="mt-16 lg:mt-24">
                <p className="font-display text-headline tracking-tightest text-bone-50 tabular-nums">
                  {area.toLocaleString(i18n.language)}
                  <span className="ml-2 text-title text-ash-400">m²</span>
                </p>
                <p className="eyebrow mt-4">{t('common.builtArea')}</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p className="font-display text-statement tracking-[-0.01em] text-bone-50">
                {summary}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-12 max-w-xl space-y-6 text-lead text-ash-300 lg:mt-16">
                {concept.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* ───────── Materiais ───────── */}
        {materials.length > 0 && (
          <div className="mt-32 grid gap-y-12 lg:mt-48 lg:grid-cols-12">
            <p className="eyebrow lg:col-span-4">{t('project.materials')}</p>

            <Reveal className="lg:col-span-7 lg:col-start-6">
              <ol className="border-b border-line">
                {materials.map((material, index) => (
                  <li
                    key={material.name}
                    className="grid grid-cols-[2.5rem_1fr] gap-y-2 border-t border-line py-6 lg:grid-cols-[3rem_1fr_1.2fr] lg:gap-x-8 lg:py-7"
                  >
                    <span
                      aria-hidden="true"
                      className="pt-1 font-detail text-[0.6875rem] tabular-nums text-ash-500"
                    >
                      {pad(index + 1)}
                    </span>
                    <h3 className="font-display text-title tracking-[-0.01em] text-bone-50">
                      {material.name}
                    </h3>
                    <p className="col-start-2 text-[0.9375rem] leading-relaxed text-ash-400 lg:col-start-auto lg:pt-1.5">
                      {material.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        )}
      </Container>
    </section>
  )
}
