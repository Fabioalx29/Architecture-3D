import type { ProjectSource } from '@/types/project'
import type { ImageSource } from '@/types/site'
import { unsplashSrcSet, unsplashUrl } from '@/lib/unsplash'

/**
 * Como adicionar um projeto:
 *  1. acrescente um objeto ao array `projects` (a ordem define a ordem na galeria
 *     e a navegação entre anterior/próximo);
 *  2. `slug` vira o endereço da página (/projects/<slug>) e deve ser único;
 *  3. acrescente o texto do projeto em src/locales/*.json, em `projects.items.<slug>`
 *     (location, summary, concept, materials, coverAlt, galleryAlts);
 *  4. se usar uma categoria nova, inclua-a em `ProjectCategory` e em `categories` nos locales.
 *
 * Aqui ficam só os dados que não mudam com o idioma. As fotografias são imagens
 * reais do Unsplash usadas como substitutas dos projetos fictícios.
 */
function photo(id: string, author: string, pageUrl: string): ImageSource {
  return {
    src: unsplashUrl(id, 1600),
    srcSet: unsplashSrcSet(id, [800, 1200, 1600, 2400]),
    credit: { author, source: 'Unsplash', url: pageUrl },
  }
}

export const projects: ProjectSource[] = [
  {
    id: 'casa-horizon',
    slug: 'casa-horizon',
    title: 'Casa Horizon',
    year: 2025,
    category: 'residential',
    area: 380,
    cover: photo('photo-1701031977495-0351a1c8d889', 'Johannes Sejer', 'https://unsplash.com/photos/a-house-on-top-of-a-grassy-hill-Xn3vcIpPi1E'),
    gallery: [
      photo('photo-1748896287220-50025da5e9b6', 'Johannes Sejer', 'https://unsplash.com/photos/a-small-house-sits-atop-a-grassy-hill-78zh23VEYLM'),
      photo('photo-1754421658652-c67fd08d8035', 'Johannes Sejer', 'https://unsplash.com/photos/a-house-stands-near-the-sea-lypeUp0NVwY'),
      photo('photo-1732960345196-6767d721a6de', 'Johannes Sejer', 'https://unsplash.com/photos/a-dark-room-with-a-light-coming-through-a-window-Na5H6vMDp8w'),
    ],
  },
  {
    id: 'the-black-pavilion',
    slug: 'the-black-pavilion',
    title: 'The Black Pavilion',
    year: 2023,
    category: 'brutalist',
    area: 460,
    cover: photo('photo-1772877357487-ca7dc84cc04e', 'Rowan Heuvel', 'https://unsplash.com/photos/modern-brutalist-building-with-ribbed-facade-and-trees-SQfsaXqdXLU'),
    gallery: [
      photo('photo-1763850407750-4671769329c1', 'Ivan Rohovchenko', 'https://unsplash.com/photos/modern-concrete-architecture-with-geometric-shapes-and-angular-forms-l2IVoh04Fco'),
      photo('photo-1744040649527-8138ab8cda3a', 'Martin Rincon', 'https://unsplash.com/photos/concrete-architecture-with-stairs-and-open-spaces-lr4Vcn9plzs'),
      photo('photo-1759661030081-285e363a9135', 'Marc Cordeau', 'https://unsplash.com/photos/concrete-building-facade-with-repetitive-window-patterns-RTZHabQALJo'),
    ],
  },
  {
    id: 'skyline-residence',
    slug: 'skyline-residence',
    title: 'Skyline Residence',
    year: 2025,
    category: 'contemporary',
    area: 14200,
    cover: photo('photo-1780632778329-2b965030cedb', 'Zulfugar Karimov', 'https://unsplash.com/photos/modern-glass-skyscrapers-framed-by-lush-green-trees-AVW4DNOCPgs'),
    gallery: [
      photo('photo-1617761141732-d481912af1a9', 'Parrish Freeman', 'https://unsplash.com/photos/modern-glass-skyscraper-with-stepped-facade-0d-z8cJGIR4'),
      photo('photo-1760286159576-1b1c25836a0e', 'Squids Z', 'https://unsplash.com/photos/tall-modern-skyscraper-against-a-clear-blue-sky-JJMpfuHOlXM'),
      photo('photo-1492554929733-56d94d6b2fc3', 'Takahiro Sakamoto', 'https://unsplash.com/photos/curtain-wall-buildings-qW2F8rZGEWw'),
    ],
  },
  {
    id: 'casa-aurea',
    slug: 'casa-aurea',
    title: 'Casa Aurea',
    year: 2024,
    category: 'residential',
    area: 520,
    cover: photo('photo-1757362141189-8d2f7af341b0', 'Justin Wolff', 'https://unsplash.com/photos/modern-luxury-home-with-stone-accents-at-sunset-CwHayJUMjEU'),
    gallery: [
      photo('photo-1416331108676-a22ccb276e35', 'Vita Vilcina', 'https://unsplash.com/photos/white-concrete-house-surrounded-by-trees-KtOid0FLjqU'),
      photo('photo-1777613359399-d13a513aa571', 'Szobota Zsuzsi', 'https://unsplash.com/photos/modern-interior-with-wooden-slatted-walls-and-seating-areas-Vh-PU2TLZHE'),
      photo('photo-1752942158170-38cd41c574d6', 'Becky Fantham', 'https://unsplash.com/photos/Fku4R8DiSAY'),
    ],
  },
  {
    id: 'urban-museum',
    slug: 'urban-museum',
    title: 'Urban Museum',
    year: 2022,
    category: 'commercial',
    area: 9800,
    cover: photo('photo-1777231734434-d9b759a54d90', 'Leonardo Vargas', 'https://unsplash.com/photos/modern-building-with-a-unique-hexagonal-facade-under-the-sky-1lFIgkExOxw'),
    gallery: [
      photo('photo-1777231793797-95ecc6d5aa31', 'Leonardo Vargas', 'https://unsplash.com/photos/modern-building-with-a-patterned-facade-against-the-sky-W8iiUd81vuI'),
      photo('photo-1777231813227-9f6b3d917577', 'Leonardo Vargas', 'https://unsplash.com/photos/modern-concrete-building-with-glass-roof-and-stairs-bfneH9ENsEI'),
      photo('photo-1777231767460-711399bba821', 'Leonardo Vargas', 'https://unsplash.com/photos/modern-building-with-a-curved-textured-facade-and-stairs-rOvxxb4cxZo'),
    ],
  },
  {
    id: 'solstice-house',
    slug: 'solstice-house',
    title: 'Solstice House',
    year: 2025,
    category: 'sustainable',
    area: 210,
    cover: photo('photo-1774597998353-2b8be5199a01', 'Adrien Olichon', 'https://unsplash.com/photos/modern-wooden-house-with-large-windows-and-deck-_1fVqApO-B8'),
    gallery: [
      photo('photo-1761571740780-d9149a88b759', 'Mario Dominguez', 'https://unsplash.com/photos/a-building-nestled-in-a-lush-green-hillside-DcVnX3vC56o'),
      photo('photo-1761782791727-3994283faa88', 'Clay Banks', 'https://unsplash.com/photos/modern-a-frame-living-room-with-forest-view-oIx5RmkC9Ow'),
      photo('photo-1519115226133-94046df0e272', 'Andrej Lišakov', 'https://unsplash.com/photos/green-wooden-house-roof--vSka6gZTWM'),
    ],
  },
  {
    id: 'the-concrete-house',
    slug: 'the-concrete-house',
    title: 'The Concrete House',
    year: 2023,
    category: 'minimalist',
    area: 290,
    cover: photo('photo-1613490493576-7fde63acd811', 'Avi Werde', 'https://unsplash.com/photos/white-and-brown-concrete-building-hHz4yrvxwlA'),
    gallery: [
      photo('photo-1741524916151-adb68ab64e46', 'Declan Sun', 'https://unsplash.com/photos/concrete-stairs-spiral-down-inside-a-structure-qP__iPpOyno'),
      photo('photo-1586871608370-4adee64d1794', 'Dorsa Masghati', 'https://unsplash.com/photos/white-concrete-wall-during-daytime-NRLnzGXtoE4'),
      photo('photo-1758565811176-ccd94357a844', 'Caroline Badran', 'https://unsplash.com/photos/modern-living-room-with-large-windows-and-scenic-view-12WFO8yWrsw'),
    ],
  },
  {
    id: 'ocean-frame',
    slug: 'ocean-frame',
    title: 'Ocean Frame',
    year: 2022,
    category: 'residential',
    area: 410,
    cover: photo('photo-1775183712114-b6862e0c2edf', 'Branden Ryba', 'https://unsplash.com/photos/two-modern-beach-houses-with-stairs-leading-to-them-oMbgmVeZ2H8'),
    gallery: [
      photo('photo-1785962019598-2c71b10357b9', 'Sebastian Schuster', 'https://unsplash.com/photos/bright-living-room-with-high-ceilings-large-windows-and-balcony-0WLoaBT7-3Q'),
      photo('photo-1695259496167-c05f25f1d793', 'noelle', 'https://unsplash.com/photos/a-chair-and-a-lamp-on-a-balcony-overlooking-the-ocean-rTsEfReVxSo'),
      photo('photo-1666157827458-4d6ad305458e', 'Gene Gallin', 'https://unsplash.com/photos/a-house-on-a-rocky-beach-MN1h7zfOZN0'),
    ],
  },
  {
    id: 'horizon-tower',
    slug: 'horizon-tower',
    title: 'Horizon Tower',
    year: 2026,
    category: 'futuristic',
    area: 48000,
    cover: photo('photo-1761937841713-6b43e3f50efa', 'Mary Borozdina', 'https://unsplash.com/photos/modern-skyscraper-with-glass-windows-against-sky-iDJbHSy6CWc'),
    gallery: [
      photo('photo-1742071276778-ffee25185ed9', 'Bernd Dittrich', 'https://unsplash.com/photos/modern-architecture-a-gleaming-skyscraper-with-reflections-xafuDLG3vYw'),
      photo('photo-1699302302266-53f9893063c5', 'snap wander', 'https://unsplash.com/photos/looking-up-at-a-curved-building-with-a-sky-background-JjJYHe07Rzk'),
      photo('photo-1757688348857-25d9d6972b18', 'Ü Lõ', 'https://unsplash.com/photos/modern-skyscraper-with-curved-glass-facade-at-night-Lz2_rMbch0o'),
    ],
  },
  {
    id: 'villa-serenity',
    slug: 'villa-serenity',
    title: 'Villa Serenity',
    year: 2024,
    category: 'residential',
    area: 640,
    cover: photo('photo-1512917774080-9991f1c4c750', 'Frames For Your Heart', 'https://unsplash.com/photos/white-and-grey-concrete-building-near-swimming-pool-under-clear-sky-during-daytime-2d4lAQAlbDA'),
    gallery: [
      photo('photo-1613977257365-aaae5a9817ff', 'John Fornander', 'https://unsplash.com/photos/white-concrete-building-with-swimming-pool-y3_AHHrxUBY'),
      photo('photo-1613977257592-4871e5fcd7c4', 'John Fornander', 'https://unsplash.com/photos/modern-white-villa-with-swimming-pool-tVzyDSV84w8'),
      photo('photo-1613977257363-707ba9348227', 'John Fornander', 'https://unsplash.com/photos/modern-white-villa-with-swimming-pool-Id7u0EkTjBE'),
    ],
  },
  {
    id: 'atelier-no-08',
    slug: 'atelier-no-08',
    title: 'Atelier No. 08',
    year: 2024,
    category: 'contemporary',
    area: 1850,
    cover: photo('photo-1778961419928-2968ddd57c05', 'Linus Belanger', 'https://unsplash.com/photos/modern-office-building-with-glass-and-brick-facade-z-XlxM2vAPY'),
    gallery: [
      photo('photo-1761199664502-c8e0f37b6572', 'Brother Yoon', 'https://unsplash.com/photos/modern-building-facade-with-brick-details-and-signage-vR0heFOukKE'),
      photo('photo-1718220216044-006f43e3a9b1', 'Bernd Dittrich', 'https://unsplash.com/photos/an-office-with-a-lot-of-desks-and-chairs-pYlBAu3de0w'),
      photo('photo-1760140286260-a9a0438e68c9', 'Sebastian Schuster', 'https://unsplash.com/photos/modern-brick-building-facade-with-vertical-dark-windows-f5wPExoUqM0'),
    ],
  },
  {
    id: 'casa-nativa',
    slug: 'casa-nativa',
    title: 'Casa Nativa',
    year: 2025,
    category: 'sustainable',
    area: 340,
    cover: photo('photo-1646928229117-08e84cde1692', 'Geio Tischler', 'https://unsplash.com/photos/a-house-in-the-jungle-surrounded-by-trees-vgbeZNrr9jI'),
    gallery: [
      photo('photo-1546536042-eb433f4b79aa', 'jcob nasyr', 'https://unsplash.com/photos/brown-bamboo-houses-near-seashore-2hCXUwSKIug'),
      photo('photo-1642781125655-7f10240cad94', 'Daniela Paola Alchapar', 'https://unsplash.com/photos/a-close-up-of-a-roof-made-of-bamboo-dvlHgSe3oYk'),
      photo('photo-1787422170657-ac3d712ab756', 'Rowan Heuvel', 'https://unsplash.com/photos/tiled-roof-in-tropical-bali-YNYAUrpI6To'),
    ],
  },
  {
    id: 'the-vertical-museum',
    slug: 'the-vertical-museum',
    title: 'The Vertical Museum',
    year: 2026,
    category: 'commercial',
    area: 4200,
    cover: photo('photo-1765920774482-00ddfe797342', 'Cristian Pineda', 'https://unsplash.com/photos/modern-building-with-a-dark-facade-and-white-accents-i7uL10DHTbQ'),
    gallery: [
      photo('photo-1741263756012-73b77ca9f21c', 'Berat Bozkurt', 'https://unsplash.com/photos/people-explore-an-art-gallerys-grand-staircase-g5LNJ9QysBg'),
      photo('photo-1451438143976-4e1aa4f7f153', 'Stefan Spassov', 'https://unsplash.com/photos/interior-view-of-white-building-k87dHceae1w'),
      photo('photo-1762880767990-ef73f3e4fea3', 'Norbert Kowalczyk', 'https://unsplash.com/photos/modern-building-facade-with-vertical-lines-8CmNAz7xP5c'),
    ],
  },
  {
    id: 'the-white-pavilion',
    slug: 'the-white-pavilion',
    title: 'The White Pavilion',
    year: 2026,
    category: 'experimental',
    area: 120,
    cover: photo('photo-1745545830366-a5fc70167bbc', 'Squids Z', 'https://unsplash.com/photos/minimalist-white-building-with-a-unique-architectural-design-cMwl6ZhPBfc'),
    gallery: [
      photo('photo-1792386753615-fe9bfb5fb712', 'Squids Z', 'https://unsplash.com/photos/curved-roof-with-white-columns-G0UHJCbgdsQ'),
      photo('photo-1792385841475-095042cd34ae', 'Squids Z', 'https://unsplash.com/photos/narrow-corridor-with-wooden-walls-I7093lBl5C0'),
      photo('photo-1792385841432-78a6ce290eca', 'Squids Z', 'https://unsplash.com/photos/concrete-corner-with-sharp-shadows-VIsA46fysFE'),
    ],
  },
]
