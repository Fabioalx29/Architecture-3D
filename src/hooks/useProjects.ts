import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { projects as sources } from '@/data/projects'
import type { Project, ProjectMaterial } from '@/types/project'

/**
 * Junta os dados fixos (src/data/projects.ts) com os textos do idioma atual
 * (src/locales/*.json → projects.items.<slug>). Recalcula quando o idioma muda.
 */
export function useProjects(): Project[] {
  const { t, i18n } = useTranslation()

  return useMemo(
    () =>
      sources.map((source) => {
        const base = `projects.items.${source.slug}`
        const galleryAlts = t(`${base}.galleryAlts`, { returnObjects: true }) as unknown as string[]

        return {
          ...source,
          location: t(`${base}.location`),
          summary: t(`${base}.summary`),
          concept: t(`${base}.concept`, { returnObjects: true }) as unknown as string[],
          materials: t(`${base}.materials`, { returnObjects: true }) as unknown as ProjectMaterial[],
          cover: { ...source.cover, alt: t(`${base}.coverAlt`) },
          gallery: source.gallery.map((image, index) => ({ ...image, alt: galleryAlts[index] ?? '' })),
        }
      }),
    // `t` muda de identidade quando o idioma muda; language cobre os dois casos
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, i18n.language],
  )
}
