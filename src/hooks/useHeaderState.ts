import { useEffect, useState } from 'react'
import { useMotionValueEvent, useScroll } from 'motion/react'

interface Options {
  /** Rolagem (px) a partir da qual o header ganha fundo */
  threshold?: number
  /** Rolagem (px) a partir da qual o header pode se esconder ao descer */
  hideAfter?: number
}

/**
 * Estado visual do header durante a rolagem:
 * - scrolled: já saiu do topo (ganha fundo/blur e fica mais compacto)
 * - hidden: rolando para baixo (esconde); volta ao rolar para cima
 */
export function useHeaderState({ threshold = 24, hideAfter = 320 }: Options = {}) {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)

  // Recarregar a página no meio da rolagem
  useEffect(() => {
    setScrolled(scrollY.get() > threshold)
  }, [scrollY, threshold])

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0
    setScrolled(latest > threshold)

    if (latest > hideAfter && latest > previous) setHidden(true)
    else if (latest < previous) setHidden(false)
  })

  return { scrolled, hidden }
}
