import type { ImageSource, NavItem } from '@/types/site'
import { unsplashSrcSet, unsplashUrl } from '@/lib/unsplash'

/* ───────────── Navegação ─────────────
   Os rótulos vêm de `nav.<id>` nos arquivos de tradução.
   Os destinos começam com "/" para funcionarem de qualquer página. */
export const navItems: NavItem[] = [
  { id: 'projects', labelKey: 'nav.projects', to: '/#projects' },
  { id: 'experience', labelKey: 'nav.experience', to: '/#experience' },
  { id: 'about', labelKey: 'nav.about', to: '/about' },
]

/* ───────────── Estúdio (conteúdo de exemplo: edite à vontade) ─────────────
   Dados que não mudam com o idioma. Os textos ficam em src/locales. */
export const studio = {
  name: 'Architecture 3D',
  year: '2026',
  founded: '2012',
  email: 'studio@architecture3d.example',
  phone: '+55 11 0000 0000',
}

/* ───────────── Imagens (fotografias reais, Unsplash) ─────────────
   As URLs vêm do CDN do Unsplash; nenhum arquivo local é necessário.
   Quando tiver suas próprias fotos, coloque-as em src/assets ou public
   e troque apenas estas entradas. */
const PILLARS_ID = 'photo-1742156575269-5316617a30f1'
const FACADE_ID = 'photo-1758846946197-0baa75e354fd'
const LAWN_HOUSE_ID = 'photo-1766603636700-e9d80473f40f'
const FOREST_HOUSE_ID = 'photo-1759182519481-2b1c7797db13'

const pillarsCredit = {
  author: 'Matt Richmond',
  source: 'Unsplash',
  url: 'https://unsplash.com/photos/tall-concrete-pillars-in-a-dark-hallway-fO3lntS0xGU',
}
const facadeCredit = {
  author: 'Sebastian Schuster',
  source: 'Unsplash',
  url: 'https://unsplash.com/photos/modern-concrete-building-with-repeating-window-patterns-c6B2HEGjLHw',
}

export const heroImage: ImageSource = {
  src: unsplashUrl(PILLARS_ID, 2000),
  srcSet: unsplashSrcSet(PILLARS_ID, [1000, 1600, 2400]),
  credit: pillarsCredit,
}

export const heroInsetImage: ImageSource = {
  src: unsplashUrl(FACADE_ID, 800),
  srcSet: unsplashSrcSet(FACADE_ID, [480, 800, 1200]),
  credit: facadeCredit,
}

/* Página About */
export const aboutImages = {
  intro: {
    src: unsplashUrl(LAWN_HOUSE_ID, 1600),
    srcSet: unsplashSrcSet(LAWN_HOUSE_ID, [800, 1200, 1600, 2400]),
    credit: {
      author: 'Alef Morais',
      source: 'Unsplash',
      url: 'https://unsplash.com/photos/modern-house-with-large-windows-and-a-green-lawn-d2hYqpR0YS0',
    },
  },
  studio: {
    src: unsplashUrl(FACADE_ID, 1200),
    srcSet: unsplashSrcSet(FACADE_ID, [600, 900, 1200, 1800]),
    credit: facadeCredit,
  },
  philosophy: {
    src: unsplashUrl(FOREST_HOUSE_ID, 1600),
    srcSet: unsplashSrcSet(FOREST_HOUSE_ID, [800, 1200, 1600, 2400]),
    credit: {
      author: 'Johannes Sejer',
      source: 'Unsplash',
      url: 'https://unsplash.com/photos/modern-house-with-large-windows-overlooking-forest-lHq7CTK3t6U',
    },
  },
  band: {
    src: unsplashUrl(PILLARS_ID, 2400),
    srcSet: unsplashSrcSet(PILLARS_ID, [1200, 1800, 2400]),
    credit: pillarsCredit,
  },
} satisfies Record<string, ImageSource>
