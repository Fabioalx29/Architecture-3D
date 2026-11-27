import { AnimatePresence } from 'motion/react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router'
import { PageTransition } from '@/components/layout/PageTransition'
import { PageNavigationContext } from '@/lib/pageNavigation'
import About from '@/pages/About'
import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'
import ProjectPage from '@/pages/ProjectPage'

/**
 * Rotas com transição entre páginas. A página atual sai (fade curto) antes de a
 * nova entrar. As informações da navegação (tipo, âncora) são passadas por
 * contexto de fora do <Routes>, porque dentro dele o hook de tipo de navegação
 * enxergaria a rota congelada que está saindo.
 */
export function AnimatedRoutes() {
  const location = useLocation()
  const navigationType = useNavigationType()

  return (
    <PageNavigationContext.Provider
      value={{ key: location.key, hash: location.hash, navigationType: String(navigationType) }}
    >
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/about" element={<PageTransition><About /></PageTransition>} />
          <Route
            path="/projects/:slug"
            element={<PageTransition><ProjectPage /></PageTransition>}
          />
          <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
        </Routes>
      </AnimatePresence>
    </PageNavigationContext.Provider>
  )
}
