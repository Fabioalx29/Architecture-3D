import type { ImageSource } from '@/types/site'

export type ProjectCategory =
  | 'residential'
  | 'minimalist'
  | 'contemporary'
  | 'commercial'
  | 'experimental'
  | 'brutalist'
  | 'sustainable'
  | 'futuristic'

/** Valor do filtro da galeria: uma categoria ou todas. */
export type ProjectFilter = 'all' | ProjectCategory

export interface FilterOption {
  value: ProjectFilter
  label: string
  count: number
}

export interface ProjectImage extends ImageSource {
  alt: string
}

export interface ProjectMaterial {
  name: string
  /** Onde e como o material é usado */
  detail: string
}

/** Dados que não dependem do idioma (src/data/projects.ts). */
export interface ProjectSource {
  id: string
  slug: string
  /** Nome próprio: não é traduzido */
  title: string
  year: number
  category: ProjectCategory
  /** Área construída em m² */
  area: number
  cover: ImageSource
  /** Fotografias da galeria (a capa não se repete aqui) */
  gallery: ImageSource[]
}

/** Projeto pronto para exibir: dados + textos do idioma atual (hook useProjects). */
export interface Project extends Omit<ProjectSource, 'cover' | 'gallery'> {
  location: string
  /** Frase de abertura do texto conceitual (recebe destaque tipográfico) */
  summary: string
  concept: string[]
  materials: ProjectMaterial[]
  cover: ProjectImage
  gallery: ProjectImage[]
}
