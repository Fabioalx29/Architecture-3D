import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import type { Project } from '@/types/project'
import { cn } from '@/lib/cn'
import { duration, easeCinematic, revealViewport } from '@/lib/motion'
import { Photo } from '@/components/ui/Photo'

/** Posição e proporção de um item na grade (definidas em ProjectGrid). */
export interface TileLayout {
  /** Classes de coluna: largura no mobile e posição na grade de 12 colunas */
  column: string
  /** Proporção da fotografia */
  ratio: string
  /** Deslocamento vertical que quebra o alinhamento entre colunas */
  offset: string
  /** Atributo `sizes` da imagem (largura aproximada que ela ocupa) */
  sizes: string
  /** Escala tipográfica do título: fotos maiores ganham títulos maiores */
  size: 'sm' | 'md' | 'lg'
}

const titleSize = {
  sm: 'text-[length:clamp(1.25rem,1.6vw,1.5rem)]',
  md: 'text-[length:clamp(1.5rem,2vw,1.875rem)] leading-[1.08]',
  lg: 'text-[length:clamp(1.625rem,2.4vw,2.25rem)]',
} as const

interface ProjectTileProps {
  project: Project
  index: number
  layout: TileLayout
}

/**
 * Item da galeria. Hover (apenas com mouse): zoom lento e revelação da frase de
 * abertura + área construída. Só transform e opacity, para a grade continuar
 * fluida mesmo com muitos projetos.
 * Toque: sem hover, então tudo o que importa (nome, local, categoria, ano) fica
 * sempre visível na legenda, e o item "afunda" ao ser pressionado.
 */
export function ProjectTile({ project, index, layout }: ProjectTileProps) {
  const { t, i18n } = useTranslation()
  const { cover } = project

  return (
    <motion.article
      className={cn(layout.column, layout.offset)}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={revealViewport}
      transition={{ duration: duration.slow, ease: easeCinematic }}
    >
      <Link
        to={`/projects/${project.slug}`}
        className="group block focus-visible:outline-offset-8"
        style={{ WebkitTapHighlightColor: 'transparent' }}
      >
        {/* Fotografia */}
        <div
          className={cn(
            'relative overflow-hidden bg-graphite-800 transition-transform duration-500 ease-cinematic group-active:scale-[0.985]',
            layout.ratio,
          )}
        >
          <Photo
            src={cover.src}
            srcSet={cover.srcSet}
            sizes={layout.sizes}
            alt={cover.alt}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-[1400ms] ease-cinematic group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
          />

          {/* Revelação no hover/foco: só complementa o que a legenda já mostra */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 hidden bg-linear-to-t from-ink-950/90 via-ink-950/45 to-transparent px-5 pt-24 pb-5 opacity-0 transition-opacity duration-700 ease-cinematic group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:hover)]:block"
          >
            <p className="line-clamp-2 max-w-md translate-y-3 text-[0.9375rem] leading-snug text-bone-100 transition-transform duration-700 ease-cinematic group-hover:translate-y-0 group-focus-visible:translate-y-0">
              {project.summary}
            </p>
            <p className="mt-4 flex translate-y-3 items-center justify-between font-detail text-[0.625rem] uppercase tracking-[0.2em] text-bone-50 transition-transform delay-75 duration-700 ease-cinematic group-hover:translate-y-0 group-focus-visible:translate-y-0">
              <span>{t('projects.viewProject')}</span>
              <span className="tabular-nums text-ash-300">
                {project.area.toLocaleString(i18n.language)} m²
              </span>
            </p>
          </div>
        </div>

        {/* Legenda editorial: sempre visível, em qualquer dispositivo */}
        <div className="mt-4 flex items-start justify-between gap-5">
          <div className="flex min-w-0 items-baseline gap-4">
            <span className="font-detail text-[0.6875rem] tabular-nums text-ash-500 transition-colors duration-500 group-hover:text-brass-400">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0">
              <h3
                className={cn(
                  'font-display tracking-[-0.01em] text-bone-50 transition-transform duration-700 ease-cinematic group-hover:translate-x-1.5',
                  titleSize[layout.size],
                )}
              >
                {project.title}
              </h3>
              <p className="mt-2 font-detail text-[0.6875rem] uppercase tracking-[0.18em] text-ash-400 transition-colors duration-500 group-hover:text-bone-100">
                {project.location}
              </p>
            </div>
          </div>

          <div className="shrink-0 text-right font-detail text-[0.6875rem] uppercase tracking-[0.18em]">
            <p className="text-bone-100">{t(`categories.${project.category}`)}</p>
            <p className="mt-2 flex items-center justify-end gap-3 text-ash-500">
              {project.year}
              <span
                aria-hidden="true"
                className="inline-block text-ash-400 transition-[transform,color] duration-500 ease-cinematic group-hover:translate-x-1 group-hover:text-bone-50"
              >
                →
              </span>
            </p>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
