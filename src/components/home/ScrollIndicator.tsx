import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { easeCinematic } from '@/lib/motion'

interface ScrollIndicatorProps {
  href?: string
}

export function ScrollIndicator({ href = '#projects' }: ScrollIndicatorProps) {
  const { t } = useTranslation()
  return (
    <motion.a
      href={href}
      aria-label={t('hero.scrollLabel')}
      className="group flex flex-col items-center gap-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 1.7 }}
    >
      <span className="font-detail text-[0.6875rem] uppercase tracking-[0.22em] text-ash-400 transition-colors duration-500 [writing-mode:vertical-rl] group-hover:text-bone-50">
        {t('common.scroll')}
      </span>
      {/* A linha se desenha uma única vez: sem movimento contínuo */}
      <motion.span
        aria-hidden="true"
        className="block h-16 w-px origin-top bg-bone-50/40 transition-colors duration-500 group-hover:bg-bone-50"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.4, delay: 1.9, ease: easeCinematic }}
      />
    </motion.a>
  )
}
