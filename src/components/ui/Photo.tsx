import { useState, type ImgHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

interface PhotoProps extends ImgHTMLAttributes<HTMLImageElement> {
  alt: string
}

/**
 * <img> com plano de segurança: se a imagem não carregar (rede, CDN), mostra um
 * bloco grafite no mesmo espaço em vez do ícone de imagem quebrada.
 */
export function Photo({ alt, className, ...props }: PhotoProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return <div role="img" aria-label={alt} className={cn('bg-graphite-800', className)} />
  }

  return <img alt={alt} className={className} onError={() => setFailed(true)} {...props} />
}
