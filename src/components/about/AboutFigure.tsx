import { useTranslation } from 'react-i18next'
import type { ImageSource } from '@/types/site'
import { cn } from '@/lib/cn'
import { ImageReveal } from '@/components/ui/ImageReveal'
import { Photo } from '@/components/ui/Photo'

interface AboutFigureProps {
  image: ImageSource
  alt: string
  /** Número da figura na legenda (Fig. 01) */
  figure: number
  /** Proporção da fotografia (classe aspect-*) */
  ratio: string
  sizes: string
  className?: string
  parallax?: number
  eager?: boolean
}

/** Fotografia da página About: revelação na rolagem, parallax opcional e legenda discreta. */
export function AboutFigure({
  image,
  alt,
  figure,
  ratio,
  sizes,
  className,
  parallax = 0,
  eager = false,
}: AboutFigureProps) {
  const { t } = useTranslation()

  return (
    <figure className={className}>
      <ImageReveal className={cn('group bg-graphite-800', ratio)} parallax={parallax}>
        <Photo
          src={image.src}
          srcSet={image.srcSet}
          sizes={sizes}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="size-full object-cover transition-transform duration-[1400ms] ease-cinematic group-hover:scale-[1.03]"
        />
      </ImageReveal>
      <figcaption className="mt-3 flex justify-between gap-6 font-detail text-[0.625rem] uppercase tracking-[0.2em] text-ash-500">
        <span>{t('common.figure', { n: String(figure).padStart(2, '0') })}</span>
        <a
          href={image.credit.url}
          target="_blank"
          rel="noreferrer"
          className="transition-colors duration-500 hover:text-bone-50"
        >
          {image.credit.author}
        </a>
      </figcaption>
    </figure>
  )
}
