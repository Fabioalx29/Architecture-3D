import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Project, ProjectImage } from '@/types/project'
import { cn } from '@/lib/cn'
import { Container } from '@/components/ui/Container'
import { ImageReveal } from '@/components/ui/ImageReveal'
import { Photo } from '@/components/ui/Photo'
import { Lightbox } from './Lightbox'

interface GalleryLayout {
  column: string
  ratio: string
  offset: string
  sizes: string
}

/**
 * Composição da galeria, repetida a cada 5 fotos: larguras e proporções
 * diferentes em grade de 12 colunas. No mobile, tudo em coluna única.
 */
const layouts: GalleryLayout[] = [
  {
    column: 'lg:col-span-8',
    ratio: 'aspect-3/2',
    offset: '',
    sizes: '(min-width: 1024px) 62vw, 100vw',
  },
  {
    column: 'lg:col-span-4 lg:col-start-9',
    ratio: 'aspect-3/4',
    offset: 'lg:mt-40',
    sizes: '(min-width: 1024px) 31vw, 100vw',
  },
  {
    column: 'lg:col-span-12',
    ratio: 'aspect-4/3 lg:aspect-21/9',
    offset: '',
    sizes: '100vw',
  },
  {
    column: 'lg:col-span-5 lg:col-start-2',
    ratio: 'aspect-4/5',
    offset: '',
    sizes: '(min-width: 1024px) 42vw, 100vw',
  },
  {
    column: 'lg:col-span-6 lg:col-start-7',
    ratio: 'aspect-4/3',
    offset: 'lg:mt-28',
    sizes: '(min-width: 1024px) 50vw, 100vw',
  },
]

const pad = (value: number) => String(value).padStart(2, '0')

interface GalleryItemProps {
  image: ProjectImage
  index: number
  total: number
  layout: GalleryLayout
  onOpen: (index: number) => void
}

function GalleryItem({ image, index, total, layout, onOpen }: GalleryItemProps) {
  const { t } = useTranslation()
  return (
    <figure className={cn(layout.column, layout.offset)}>
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={t('project.enlarge', { current: index + 1, total, alt: image.alt })}
        className="group block w-full cursor-zoom-in text-left"
      >
        {/* Revelação: a fotografia se abre de baixo para cima ao entrar na tela */}
        <ImageReveal className={cn('bg-graphite-800', layout.ratio)}>
          <Photo
            src={image.src}
            srcSet={image.srcSet}
            sizes={layout.sizes}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-[1400ms] ease-cinematic group-hover:scale-[1.04]"
          />
        </ImageReveal>
      </button>

      <figcaption className="mt-3 flex justify-between font-detail text-[0.625rem] uppercase tracking-[0.2em] tabular-nums text-ash-500">
        <span>
          {pad(index + 1)} / {pad(total)}
        </span>
        {image.credit && <span>{image.credit.author}</span>}
      </figcaption>
    </figure>
  )
}

export function ProjectGallery({ project }: { project: Project }) {
  const { t } = useTranslation()
  const { gallery } = project
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  if (gallery.length === 0) return null

  return (
    <section
      aria-labelledby="gallery-title"
      className="border-t border-line bg-ink-950 py-32 lg:py-48"
    >
      <Container>
        <div className="mb-16 flex items-end justify-between gap-8 lg:mb-24">
          <h2 id="gallery-title" className="eyebrow">
            {t('project.gallery')}
          </h2>
          <p className="eyebrow text-right">
            {t('project.galleryCount', { count: gallery.length })}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-12 lg:items-start lg:gap-y-24">
          {gallery.map((image, index) => (
            <GalleryItem
              key={image.src}
              image={image}
              index={index}
              total={gallery.length}
              layout={layouts[index % layouts.length]}
              onOpen={setOpenIndex}
            />
          ))}
        </div>
      </Container>

      <Lightbox
        images={gallery}
        index={openIndex}
        title={project.title}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />
    </section>
  )
}
