import { useEffect, useState } from 'react'
import { PAGE_MOUNTED_EVENT } from '@/lib/scroll'

/**
 * Observa as seções da página e devolve o id da que cruza a linha central da
 * tela. Ids que não existem no DOM são ignorados. No topo da página, devolve null.
 *
 * A observação é refeita quando a rota muda e, principalmente, quando a nova
 * página termina de montar (evento PAGE_MOUNTED_EVENT): com a transição entre
 * páginas, o pathname muda antes de as novas seções existirem.
 */
export function useActiveSection(ids: string[], routeKey: string) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [mounted, setMounted] = useState(0)
  const key = ids.join('|')

  useEffect(() => {
    const onMounted = () => setMounted((n) => n + 1)
    window.addEventListener(PAGE_MOUNTED_EVENT, onMounted)
    return () => window.removeEventListener(PAGE_MOUNTED_EVENT, onMounted)
  }, [])

  useEffect(() => {
    setActiveId(null)

    const elements = key
      .split('|')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const { id } = entry.target
          setActiveId((current) =>
            entry.isIntersecting ? id : current === id ? null : current,
          )
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [key, routeKey, mounted])

  return activeId
}
