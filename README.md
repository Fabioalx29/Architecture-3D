# Architecture 3D

Site editorial de um estúdio de arquitetura. Casas, torres e edifícios públicos apresentados com fotografia em destaque, navegação suave e conteúdo em três idiomas.

**[Ver o site](https://fabioalx29.github.io/Architecture-3D/)**

## Destaques

- **Galeria assimétrica** com filtros por categoria e página individual para cada projeto.
- **Três idiomas** (português do Brasil, inglês e japonês), com troca pelo cabeçalho e preferência salva no navegador.
- **Animações leves**: revelações de imagem e transições de página usando apenas `transform` e `opacity`, com respeito a `prefers-reduced-motion`.
- **Imagens otimizadas**: carregamento sob demanda (`loading="lazy"`), `srcset` com vários tamanhos e proporções fixas para evitar saltos de layout.
- **Layout responsivo** de desktop a smartphone, com menu mobile próprio.
- **Tipografia refinada**: fontes serifadas nos títulos e sans-serif nos textos, com fontes específicas para o japonês.

## Tecnologias

| Área | Ferramentas |
| --- | --- |
| Interface | React 19, TypeScript |
| Build | Vite 7 |
| Estilos | Tailwind CSS 4 |
| Animações | Motion |
| Rotas | React Router 7 |
| Idiomas | i18next, react-i18next |

## Como executar

Requer Node.js 20.19+ ou 22.12+.

```bash
npm install
npm run dev      # servidor local em http://localhost:5173
npm run build    # checa os tipos e gera o build de produção
npm run preview  # serve o build localmente
```

## Estrutura

```
src/
├── components/   about, home, layout, projects e ui (peças reutilizáveis)
├── pages/        Home, About, ProjectPage e NotFound
├── data/         dados dos projetos e do site
├── hooks/        filtro de projetos, cabeçalho, rolagem, parallax
├── i18n/         configuração do i18next e lista de idiomas
├── locales/      traduções: pt-BR.json, en.json, ja.json
├── lib/          utilitários, tokens de movimento e URLs de imagem
├── styles/       CSS global e tokens de design
└── types/        tipos TypeScript
```

O alias `@/` aponta para `src/`.

## Idiomas

Os textos ficam em `src/locales/{pt-BR,en,ja}.json`, com a mesma estrutura de chaves nos três arquivos. Dados que não mudam com o idioma (slug, ano, área, imagens) ficam em `src/data/projects.ts`. Título, local, conceito e materiais de cada projeto ficam nos arquivos de tradução.

Para conferir se as traduções estão consistentes:

```bash
npm run i18n:check
```

O script verifica se os três idiomas têm as mesmas chaves, se todas estão em uso e se não há texto fixo nos componentes.

## Adicionando um projeto

1. Inclua os dados do projeto em `src/data/projects.ts`.
2. Adicione título, local, conceito, materiais e textos alternativos das fotos em `projects.items.<slug>` nos três arquivos de `src/locales`.
3. Rode `npm run i18n:check` e `npm run build`.

## Publicação no GitHub Pages

Como o site fica em um subcaminho (`/Architecture-3D/`), o Vite precisa do `base` correspondente, e o `BrowserRouter` em `src/App.tsx` precisa receber o mesmo valor (`basename`). Use um fallback de `404.html` para que links diretos para páginas internas funcionem.

```ts
// vite.config.ts
export default defineConfig({
  base: '/Architecture-3D/',
  // ...
})
```

## Créditos das fotografias

As fotografias vêm do [Unsplash](https://unsplash.com) e seguem a [Unsplash License](https://unsplash.com/license). O fotógrafo e o link original de cada imagem aparecem na galeria e no lightbox de cada projeto. Os projetos exibidos são fictícios.

## Autor

Projeto individual, do design visual à implementação. GitHub: [@fabioalx29](https://github.com/fabioalx29).
