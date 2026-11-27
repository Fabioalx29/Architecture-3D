import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { fadeUp } from '@/lib/motion'
import { Container } from '@/components/ui/Container'

interface NotFoundProps {
  /** "project": endereço /projects/<slug> sem projeto correspondente */
  scope?: 'page' | 'project'
}

const backTo = { page: '/', project: '/#projects' } as const

export default function NotFound({ scope = 'page' }: NotFoundProps) {
  const { t } = useTranslation()
  const base = `notFound.${scope}`
  useDocumentTitle(t(`${base}.documentTitle`))

  return (
    <main className="flex min-h-svh items-center bg-ink-950">
      <Container>
        <motion.p className="eyebrow" {...fadeUp(0.1)}>
          {t(`${base}.eyebrow`)}
        </motion.p>
        <motion.h1
          className="mt-8 font-display text-headline tracking-tightest text-bone-50"
          {...fadeUp(0.25)}
        >
          {t(`${base}.line1`)}
          <br />
          <em className="text-ash-400">{t(`${base}.line2`)}</em>
        </motion.h1>
        {scope === 'project' && (
          <motion.p className="mt-8 max-w-sm text-lead text-ash-400" {...fadeUp(0.35)}>
            {t(`${base}.note`)}
          </motion.p>
        )}
        <motion.div {...fadeUp(0.45)}>
          <Link
            to={backTo[scope]}
            className="link-line mt-12 text-[0.8125rem] font-medium uppercase tracking-[0.22em] text-bone-50"
          >
            {t(`${base}.back`)}
          </Link>
        </motion.div>
      </Container>
    </main>
  )
}
