import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { navItems, studio } from '@/data/site'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { cn } from '@/lib/cn'
import { easeCinematic } from '@/lib/motion'
import { LineMask } from '@/components/ui/LineMask'

interface MobileMenuProps {
  open: boolean
  activeId: string | null
  onClose: () => void
}

export function MobileMenu({ open, activeId, onClose }: MobileMenuProps) {
  const { t } = useTranslation()
  useLockBodyScroll(open)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          className="fixed inset-0 z-40 flex flex-col bg-ink-950 md:hidden"
          // Só opacidade: um painel de tela cheia com clip-path repinta a tela a cada quadro
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: easeCinematic }}
        >
          <nav aria-label={t('nav.mobile')} className="flex flex-1 flex-col justify-center px-(--gutter) pt-24">
            <ul className="flex flex-col gap-3">
              {navItems.map((item, index) => {
                const isActive = item.id === activeId
                return (
                  <li key={item.id}>
                    <LineMask delay={0.15 + index * 0.08}>
                      <Link
                        to={item.to}
                        onClick={onClose}
                        aria-current={isActive ? 'location' : undefined}
                        className="group flex items-baseline gap-5"
                      >
                        <span className="w-6 font-detail text-xs text-ash-500">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={cn(
                            'font-display text-headline tracking-tightest transition-colors duration-500',
                            isActive ? 'text-bone-50' : 'text-ash-400 group-active:text-bone-50',
                          )}
                        >
                          {t(item.labelKey)}
                        </span>
                        {isActive && (
                          <span aria-hidden="true" className="size-1.5 rounded-full bg-brass-400" />
                        )}
                      </Link>
                    </LineMask>
                  </li>
                )
              })}
            </ul>
          </nav>

          <motion.div
            className="flex items-end justify-between border-t border-line px-(--gutter) py-6 font-detail text-[0.6875rem] uppercase tracking-[0.18em] text-ash-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <span>{t('studio.tagline')}</span>
            <span>{studio.year}</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
