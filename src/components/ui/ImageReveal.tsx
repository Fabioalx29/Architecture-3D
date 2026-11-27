import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useParallax } from '@/hooks/useParallax'
import { cn } from '@/lib/cn'
import { easeCinematic, revealViewport } from '@/lib/motion'

interface ImageRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  /**
   * Deslocamento de parallax em px (0 = sem parallax). Use só em fotografias
   * grandes: o conteúdo ganha esse excesso de altura para não deixar bordas.
   */
  parallax?: number
}

/**
 * Revelação de fotografia na rolagem: a moldura surge em fade e a imagem assenta
 * de uma escala levemente maior (só opacity e transform, que a GPU anima sem
 * repintar). Acontece uma vez, quando a foto entra na tela. Com redução de
 * movimento, a foto aparece sem animação.
 */
export function ImageReveal({ children, className, delay = 0, parallax = 0 }: ImageRevealProps) {
  const reduce = useReducedMotion()
  const { ref, y } = useParallax<HTMLDivElement>(parallax)
  const usesParallax = parallax > 0 && !reduce

  return (
    <motion.div
      ref={ref}
      className={cn('relative overflow-hidden', className)}
      initial={reduce ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={revealViewport}
      transition={{ duration: 1.1, delay, ease: easeCinematic }}
    >
      <motion.div
        className="size-full"
        initial={reduce ? false : { scale: 1.06 }}
        whileInView={{ scale: 1 }}
        viewport={revealViewport}
        transition={{ duration: 1.6, delay, ease: easeCinematic }}
      >
        <motion.div
          className="size-full"
          style={
            usesParallax
              ? { y, height: `calc(100% + ${parallax}px)`, marginTop: -parallax / 2 }
              : undefined
          }
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
