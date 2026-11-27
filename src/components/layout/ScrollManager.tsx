import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'
import { persistPosition, readPosition, savePosition } from '@/lib/scroll'

/**
 * Rolagem durante a navegação. O posicionamento de uma página NOVA é feito pelo
 * PageTransition (depois do fade de saída). Aqui ficam:
 * - o registro da posição de cada entrada do histórico (voltar/avançar e recarregar);
 * - a rolagem dentro da MESMA página: âncora (/#projects) ou clique no logo (topo).
 */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const previous = useRef<{ key: string; pathname: string } | null>(null)

  // A restauração é manual: o navegador não sabe esperar a transição de página
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  }, [])

  // Guarda a posição ao sair/recarregar
  const currentKey = useRef(key)
  currentKey.current = key
  useEffect(() => {
    const onPageHide = () => persistPosition(currentKey.current, window.scrollY)
    window.addEventListener('pagehide', onPageHide)
    return () => window.removeEventListener('pagehide', onPageHide)
  }, [])

  useEffect(() => {
    if (previous.current?.key === key) return // reexecução do StrictMode

    const before = previous.current
    previous.current = { key, pathname }
    if (!before) return // primeira renderização: o PageTransition cuida

    // A página anterior ainda está na tela neste instante: guarda a posição dela
    savePosition(before.key, window.scrollY)

    if (before.pathname !== pathname) return // página nova: PageTransition

    // Mesma página
    if (navigationType === 'POP') {
      const saved = readPosition(key)
      if (saved !== undefined) window.scrollTo({ top: saved, behavior: 'instant' })
      return
    }
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (target) target.scrollIntoView({ behavior: 'smooth' })
    else if (!hash) window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname, hash, key, navigationType])

  return null
}
