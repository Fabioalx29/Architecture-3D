export interface NavItem {
  /** Também é o id da seção/página (usado pelo indicador de página ativa) */
  id: 'projects' | 'experience' | 'about'
  /** Chave de tradução do rótulo */
  labelKey: string
  to: string
}

export interface ImageCredit {
  author: string
  source: string
  url: string
}

/** Fotografia sem texto: o `alt` vem sempre dos arquivos de tradução. */
export interface ImageSource {
  src: string
  /** Várias larguras para o navegador escolher (alta resolução em telas grandes) */
  srcSet: string
  credit: ImageCredit
}
