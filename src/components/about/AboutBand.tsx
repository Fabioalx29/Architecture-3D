import { useTranslation } from 'react-i18next'
import { aboutImages } from '@/data/site'
import { ImageReveal } from '@/components/ui/ImageReveal'
import { Photo } from '@/components/ui/Photo'

/** Faixa de fotografia em largura total entre os valores e a abordagem criativa. */
export function AboutBand() {
  const { t } = useTranslation()
  const { band } = aboutImages

  return (
    <figure className="relative bg-ink-950">
      <ImageReveal className="h-[62svh] min-h-96 lg:h-[78svh]" parallax={140}>
        <Photo
          src={band.src}
          srcSet={band.srcSet}
          sizes="100vw"
          alt={t('about.images.band')}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
      </ImageReveal>
      <figcaption className="absolute right-(--gutter) bottom-5 font-detail text-[0.625rem] uppercase tracking-[0.2em] text-bone-100/80">
        <a
          href={band.credit.url}
          target="_blank"
          rel="noreferrer"
          className="transition-colors duration-500 hover:text-bone-50"
        >
          {t('common.photoCredit', { author: band.credit.author, source: band.credit.source })}
        </a>
      </figcaption>
    </figure>
  )
}
