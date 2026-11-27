<<<<<<< HEAD
# Architecture 3D

Site de apresentação de projetos arquitetônicos. Estética premium, moderna e cinematográfica.

**Stack:** React · Vite · TypeScript · Tailwind CSS v4 · Motion · (Three.js nas próximas etapas)

## Requisitos

- Node.js 20.19+ ou 22.12+

## Como executar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # checa tipos e gera o build de produção
npm run preview  # serve o build localmente
```

## Three.js (quando for usar)

```bash
npm install three && npm install -D @types/three
```

## Estrutura

```
src/
├── components/ui/   componentes reutilizáveis (Container, Reveal)
├── pages/           páginas
├── data/            dados dos projetos
├── assets/          imagens e mídia
├── hooks/           hooks customizados
├── types/           tipos TypeScript
├── lib/             utilitários (cn, tokens de movimento)
└── styles/          CSS global e design tokens (@theme)
```

O alias `@/` aponta para `src/`.

## Idiomas (PT-BR · EN · 日本語)

- Tradução com `i18next` + `react-i18next`; os textos ficam em `src/locales/{pt-BR,en,ja}.json`
  (mesma estrutura de chaves nos três). Nada importante fica fixo nos componentes.
- A configuração está em `src/i18n/`. O idioma escolhido no seletor do cabeçalho é salvo no
  `localStorage` (`architecture3d.language`); sem escolha salva, usa o idioma do navegador (EN como padrão).
- O atributo `lang` de `<html>` acompanha o idioma; o CSS usa `html:lang(ja)` para trocar as
  fontes (Noto Serif/Sans JP), a entrelinha e o tracking do japonês.
- Dados de projetos: o que não muda com o idioma fica em `src/data/projects.ts`; título, local,
  conceito, materiais e textos alternativos das fotos ficam em `projects.items.<slug>` nos locales
  (o hook `useProjects` junta os dois).
- Para conferir as traduções: `npm run i18n:check` (mesmas chaves nos 3 idiomas, chaves em uso,
  sem texto fixo nos componentes).

## Animação e navegação

- Tokens de movimento em `src/lib/motion.ts`; revelações reutilizáveis em `components/ui`
  (`Reveal`, `LineMask`, `ImageReveal`).
- Transição entre páginas (`AnimatedRoutes` + `PageTransition`): só opacidade, para não deslocar a rolagem.
  `ScrollManager` e `lib/scroll.ts` cuidam de âncoras, topo e voltar/avançar (a posição é restaurada).
- `MotionConfig reducedMotion="user"` e `useReducedMotion` respeitam a preferência do sistema;
  as revelações por recorte (clip-path) e o parallax também são desligados nesse caso.
=======
# Architecture-3D
>>>>>>> 5430b31081abaf9edcedf3d0f93f6ada6afdb8c1
