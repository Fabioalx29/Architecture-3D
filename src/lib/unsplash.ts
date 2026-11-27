const CDN = 'https://images.unsplash.com'

/** URL do CDN do Unsplash para uma largura específica (o CDN redimensiona sob demanda). */
export function unsplashUrl(photoId: string, width: number): string {
  return `${CDN}/${photoId}?auto=format&fit=crop&q=80&w=${width}`
}

/** Valor de `srcset` com várias larguras, para o navegador escolher a ideal. */
export function unsplashSrcSet(photoId: string, widths: number[]): string {
  return widths.map((width) => `${unsplashUrl(photoId, width)} ${width}w`).join(', ')
}
