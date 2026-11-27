import { useCallback, useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'
import { navItems } from '@/data/site'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useHeaderState } from '@/hooks/useHeaderState'
import { cn } from '@/lib/cn'
import { easeCinematic } from '@/lib/motion'
import { Container } from '@/components/ui/Container'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'

// Seções observadas na página inicial; "About" é uma página própria (ativa pela rota)
const sectionIds = ['projects', 'experience']

export function Header() {
  const { t } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrolled, hidden } = useHeaderState()
  const { pathname } = useLocation()
  const observedId = useActiveSection(sectionIds, pathname)
  // Na página de um projeto, "Projects" continua ativo; em /about, "About"
  const activeId = pathname.startsWith('/projects/')
    ? 'projects'
    : pathname === '/about'
      ? 'about'
      : observedId

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  // Se a tela crescer para desktop com o menu aberto, fecha o overlay
  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)')
    const onChange = () => {
      if (query.matches) setMenuOpen(false)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const isHidden = hidden && !menuOpen
  const showBackground = scrolled && !menuOpen

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: isHidden ? '-100%' : 0 }}
        transition={{
          opacity: { duration: 1, delay: 0.6 },
          y: { duration: 0.7, ease: easeCinematic },
        }}
      >
        {/* Fundo: transparente no topo, sólido com linha fina depois da rolagem */}
        <div
          aria-hidden="true"
          className={cn(
            'absolute inset-0 -z-10 border-b border-line bg-ink-950 transition-opacity duration-700 ease-cinematic',
            showBackground ? 'opacity-100' : 'opacity-0',
          )}
        />

        <Container
          className={cn(
            'flex items-center justify-between transition-[height] duration-700 ease-cinematic',
            scrolled ? 'h-16' : 'h-20 lg:h-24',
          )}
        >
          <Logo />

          {/* Navegação desktop */}
          <nav aria-label={t('nav.primary')} className="hidden md:block">
            <ul className="flex items-center gap-10 lg:gap-14">
              {navItems.map((item, index) => {
                const isActive = item.id === activeId
                return (
                  <li key={item.id}>
                    <Link
                      to={item.to}
                      aria-current={isActive ? 'location' : undefined}
                      className="group relative flex items-baseline gap-2 py-2"
                    >
                      <span className="font-detail text-[0.625rem] text-ash-500 transition-colors duration-500 group-hover:text-brass-400">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={cn(
                          'text-[0.8125rem] uppercase tracking-[0.18em] transition-colors duration-500',
                          isActive ? 'text-bone-50' : 'text-ash-300 group-hover:text-bone-50',
                        )}
                      >
                        {t(item.labelKey)}
                      </span>

                      {/* Linha de hover */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-ash-500 transition-transform duration-500 ease-cinematic group-hover:scale-x-100"
                      />
                      {/* Indicador da página ativa: desliza entre os itens */}
                      {isActive && (
                        <motion.span
                          layoutId="nav-indicator"
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-0.5 h-px bg-bone-50"
                          transition={{ duration: 0.6, ease: easeCinematic }}
                        />
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3 md:gap-0">
          {/* Idioma: presente em todas as páginas, no desktop e no mobile */}
          <LanguageSwitcher className="md:ml-10 md:border-l md:border-line md:pl-8 lg:ml-14 lg:pl-10" />

          {/* Botão do menu mobile */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="relative -mr-2 grid size-11 place-items-center md:hidden"
          >
            <span className="sr-only">{menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}</span>
            <motion.span
              aria-hidden="true"
              className="absolute h-px w-6 bg-bone-50"
              animate={{ y: menuOpen ? 0 : -4, rotate: menuOpen ? 45 : 0 }}
              transition={{ duration: 0.5, ease: easeCinematic }}
            />
            <motion.span
              aria-hidden="true"
              className="absolute h-px w-6 bg-bone-50"
              animate={{ y: menuOpen ? 0 : 4, rotate: menuOpen ? -45 : 0 }}
              transition={{ duration: 0.5, ease: easeCinematic }}
            />
          </button>
          </div>
        </Container>
      </motion.header>

      {/* Fora do <header>: o transform do header quebraria o position: fixed */}
      <MobileMenu open={menuOpen} activeId={activeId} onClose={closeMenu} />
    </>
  )
}
