import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { easeCinematic } from '@/lib/motion'

interface LineMaskProps {
  children: ReactNode
  delay?: number
  className?: string
}

/**
 * Revela uma linha de texto subindo de dentro de uma máscara (efeito editorial).
 * Anima ao montar; o atraso permite escalonar várias linhas.
 */
export function LineMask({ children, delay = 0, className }: LineMaskProps) {
  return (
    <span className={cn('-my-[0.08em] block overflow-hidden py-[0.08em]', className)}>
      <motion.span
        className="block"
        initial={{ y: '108%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.3, delay, ease: easeCinematic }}
      >
        {children}
      </motion.span>
    </span>
  )
}
