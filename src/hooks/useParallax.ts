import { useRef, type RefObject } from 'react'
import { useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'

/**
 * Deslocamento vertical suave de um elemento enquanto ele atravessa a tela.
 * `distance` é o total em px (de -distance/2 a +distance/2). Sem movimento
 * quando o sistema pede redução de movimento.
 */
export function useParallax<T extends HTMLElement>(
  distance = 60,
): { ref: RefObject<T | null>; y: MotionValue<number> } {
  const ref = useRef<T>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-distance / 2, distance / 2])
  return { ref, y }
}
