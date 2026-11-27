import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { setLanguage } from '@/i18n'
import { languages, type LanguageCode } from '@/i18n/languages'
import { cn } from '@/lib/cn'
import { easeCinematic } from '@/lib/motion'

/**
 * Seletor de idioma do cabeçalho. Fechado, mostra só o código do idioma atual;
 * aberto, lista os três com o nome na própria língua. Teclado: Enter/Espaço/↓
 * abrem, ↑↓ navegam, Esc fecha e devolve o foco ao botão.
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const current = languages.find((language) => language.code === i18n.language) ?? languages[1]

  // Fecha ao clicar fora
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  // Ao abrir, o foco vai para a opção atual
  useEffect(() => {
    if (!open) return
    const frame = requestAnimationFrame(() => {
      listRef.current?.querySelector<HTMLButtonElement>('[aria-current="true"]')?.focus()
    })
    return () => cancelAnimationFrame(frame)
  }, [open])

  const close = (returnFocus: boolean) => {
    setOpen(false)
    if (returnFocus) triggerRef.current?.focus()
  }

  const choose = (code: LanguageCode) => {
    void setLanguage(code)
    close(true)
  }

  const onListKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      close(true)
      return
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    const items = [...(listRef.current?.querySelectorAll<HTMLButtonElement>('button') ?? [])]
    const index = items.indexOf(document.activeElement as HTMLButtonElement)
    const step = event.key === 'ArrowDown' ? 1 : -1
    items[(index + step + items.length) % items.length]?.focus()
  }

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' && !open) {
            event.preventDefault()
            setOpen(true)
          }
        }}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="language-menu"
        aria-label={`${t('language.choose')}: ${current.label}`}
        className="group flex h-11 items-center gap-2.5 px-1 font-detail text-[0.6875rem] uppercase tracking-[0.18em] text-ash-300 transition-colors duration-500 hover:text-bone-50"
      >
        <span aria-hidden="true" className="relative block h-1.5 w-3">
          {/* Duas linhas finas: viram uma só quando o menu está aberto */}
          <motion.span
            className="absolute inset-x-0 top-0 h-px bg-current"
            animate={{ y: open ? 2.5 : 0 }}
            transition={{ duration: 0.4, ease: easeCinematic }}
          />
          <motion.span
            className="absolute inset-x-0 bottom-0 h-px bg-current"
            animate={{ y: open ? -2.5 : 0 }}
            transition={{ duration: 0.4, ease: easeCinematic }}
          />
        </span>
        <span lang={current.code}>{current.short}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="language-menu"
            className="absolute top-full right-0 z-10 mt-1 w-56 origin-top-right border border-line bg-ink-900"
            initial={{ opacity: 0, y: -6, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, y: -4, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: easeCinematic }}
          >
            <p className="eyebrow border-b border-line px-5 py-3.5">{t('language.label')}</p>
            <ul ref={listRef} onKeyDown={onListKeyDown} className="py-1.5">
              {languages.map((language) => {
                const isCurrent = language.code === current.code
                return (
                  <li key={language.code}>
                    <button
                      type="button"
                      lang={language.code}
                      aria-current={isCurrent}
                      onClick={() => choose(language.code)}
                      className={cn(
                        'group/option flex w-full items-baseline gap-4 px-5 py-3 text-left transition-colors duration-500 focus-visible:bg-graphite-800 focus-visible:outline-none',
                        isCurrent ? 'text-bone-50' : 'text-ash-400 hover:text-bone-50',
                      )}
                    >
                      <span className="w-12 font-detail text-[0.625rem] uppercase tracking-[0.18em] text-ash-500">
                        {language.short}
                      </span>
                      <span className="flex-1 text-[0.9375rem]">{language.label}</span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'h-px bg-brass-400 transition-[width] duration-500 ease-cinematic',
                          isCurrent ? 'w-4' : 'w-0 group-hover/option:w-2',
                        )}
                      />
                    </button>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
