import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { FilterOption, Project, ProjectFilter } from '@/types/project'

/**
 * Estado do filtro por categoria. As opções são geradas a partir dos próprios
 * projetos (na ordem em que as categorias aparecem), então novos projetos ou
 * categorias entram nos filtros sem nenhuma alteração extra. O filtro ativo é
 * uma chave (não um texto), por isso sobrevive à troca de idioma.
 */
export function useProjectFilter(projects: Project[]) {
  const { t } = useTranslation()
  const [active, setActive] = useState<ProjectFilter>('all')

  const options = useMemo<FilterOption[]>(() => {
    const categories = [...new Set(projects.map((project) => project.category))]

    return [
      { value: 'all', label: t('categories.all'), count: projects.length },
      ...categories.map((category) => ({
        value: category,
        label: t(`categories.${category}`),
        count: projects.filter((project) => project.category === category).length,
      })),
    ]
  }, [projects, t])

  const visible = useMemo(
    () =>
      active === 'all' ? projects : projects.filter((project) => project.category === active),
    [projects, active],
  )

  return { options, active, setActive, visible }
}
