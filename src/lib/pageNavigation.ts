import { createContext, useContext } from 'react'

/** Informação da navegação em andamento, entregue às páginas por fora do <Routes>. */
export interface PageNavigation {
  key: string
  hash: string
  navigationType: string
}

export const PageNavigationContext = createContext<PageNavigation>({
  key: 'default',
  hash: '',
  navigationType: 'POP',
})

export const usePageNavigation = () => useContext(PageNavigationContext)
