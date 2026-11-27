import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import type { ProjectImage } from '@/types/project'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { easeCinematic } from '@/lib/motion'
import { Photo } from '@/components/ui/Photo'

interface LightboxProps {
  images: ProjectImage[]
  /** Índice da fotografia aberta; null = fechado */
  index: number | null
  title: string
  onClose: () => void
  onIndexChange: (index: number) => void
}

const pad = (value: number) => String(value).padStart(2, '0')

// A imagem entra pelo lado para o qual o visitante está navegando
const slide = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 56 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -56 }),
}

const textButton =
  'press border-b border-bone-50/30 pb-1 text-[0.8125rem] uppercase tracking-[0.18em] text-bone-100 transition-colors duration-500 hover:border-bone-50 hover:text-bone-50'

/**
 * Visualização ampliada: teclado (setas e Esc), gesto de arrastar no toque,
 * foco preso no diálogo e rolagem da página travada enquanto aberto.
 */
export function Lightbox({ images, index, title, onClose, onIndexChange }: LightboxProps) {
  const { t } = useTranslation()
  const open = index !== null
  const total = images.length
  const current = index === null ? null : images[index]
  const [direction, setDirection] = useState(1)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useLockBodyScroll(open)

  const go = useCallback(
    (step: 1 | -1) => {
      if (index === null || total < 2) return
      setDirection(step)
      onIndexChange((index + step + total) % total)
    },
    [index, total, onIndexChange],
  )

  // Foco: vai para "Close" ao abrir e volta ao item que abriu o diálogo ao fechar
  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    return () => previouslyFocused?.focus()
  }, [open])

  // Teclado
  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') return onClose()
      if (event.key === 'ArrowRight') return go(1)
      if (event.key === 'ArrowLeft') return go(-1)
      if (event.key !== 'Tab') return

      // Mantém o Tab dentro do diálogo
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button, a[href]')
      if (!focusable || focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose, go])

  // Pré-carrega as fotos vizinhas para a troca não "piscar"
  useEffect(() => {
    if (index === null || total < 2) return
    for (const step of [1, -1]) {
      const neighbour = images[(index + step + total) % total]
      const preload = new Image()
      if (neighbour.srcSet) {
        preload.srcset = neighbour.srcSet
        preload.sizes = '100vw'
      }
      preload.src = neighbour.src
    }
  }, [index, images, total])

  return createPortal(
    <AnimatePresence>
      {current && index !== null && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={t('lightbox.label', { title, current: index + 1, total })}
          className="fixed inset-0 z-70 flex flex-col bg-ink-950"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: easeCinematic }}
        >
          <div className="flex items-center justify-between px-(--gutter) pt-6 lg:pt-8">
            <p
              aria-live="polite"
              className="font-detail text-[0.6875rem] uppercase tracking-[0.2em] tabular-nums text-ash-400"
            >
              {pad(index + 1)} / {pad(total)}
            </p>
            <button ref={closeRef} type="button" onClick={onClose} className={textButton}>
              {t('lightbox.close')}
            </button>
          </div>

          {/* Palco: as fotos se sobrepõem e trocam com fade + deslocamento lateral */}
          <div className="relative min-h-0 flex-1">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: easeCinematic }}
                drag={total > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) go(1)
                  else if (info.offset.x > 80) go(-1)
                }}
                className="absolute inset-0 flex items-center justify-center px-(--gutter) py-4"
              >
                <Photo
                  src={current.src}
                  srcSet={current.srcSet}
                  sizes="100vw"
                  alt={current.alt}
                  draggable={false}
                  className="max-h-full max-w-full select-none object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-end justify-between gap-8 px-(--gutter) pb-6 lg:pb-8">
            <div className="min-w-0">
              <p className="text-[0.8125rem] text-ash-300">{current.alt}</p>
              {current.credit && (
                <a
                  href={current.credit.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block font-detail text-[0.625rem] uppercase tracking-[0.2em] text-ash-500 transition-colors duration-500 hover:text-bone-50"
                >
                  {t('common.photoCredit', { author: current.credit.author, source: current.credit.source })}
                </a>
              )}
            </div>

            {total > 1 && (
              <div className="flex shrink-0 gap-8">
                <button type="button" onClick={() => go(-1)} className={textButton}>
                  {t('lightbox.previous')}
                </button>
                <button type="button" onClick={() => go(1)} className={textButton}>
                  {t('lightbox.next')}
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
