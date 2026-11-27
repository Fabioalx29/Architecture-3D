import { useLayoutEffect, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { pageTransition } from '@/lib/motion'
import { usePageNavigation } from '@/lib/pageNavigation'
import { PAGE_MOUNTED_EVENT, placeNewPage } from '@/lib/scroll'
import { Footer } from './Footer'

/**
 * Envolve cada página: fade de saída/entrada (só opacidade, para não deslocar a
 * rolagem), posiciona a página recém-montada e inclui o rodapé.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const navigation = usePageNavigation()

  // Só na montagem: a página nova abre já na posição certa, ainda invisível
  useLayoutEffect(() => {
    placeNewPage(navigation)
    window.dispatchEvent(new Event(PAGE_MOUNTED_EVENT))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <motion.div
      initial={pageTransition.initial}
      animate={pageTransition.animate}
      exit={pageTransition.exit}
    >
      {children}
      <Footer />
    </motion.div>
  )
}
