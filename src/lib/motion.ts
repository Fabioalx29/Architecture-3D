// Tokens de movimento compartilhados (espelham --ease-cinematic do CSS).
// Toda animação do site parte daqui, para que o ritmo seja o mesmo em todas as páginas.
export const easeCinematic: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const duration = {
  fast: 0.4,
  base: 0.8,
  slow: 1.2,
} as const

/** Entrada padrão de textos ao montar: fade + deslocamento curto, com atraso escalonado. */
export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, delay, ease: easeCinematic },
})

/** Configuração de viewport das revelações por rolagem: uma vez só, um pouco antes do fim da tela. */
export const revealViewport = { once: true, margin: '0px 0px -12% 0px' } as const

/** Transição de página: só opacidade, para não deslocar a posição de rolagem. */
export const pageTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.6, ease: easeCinematic } },
  exit: { opacity: 0, transition: { duration: 0.28, ease: 'easeIn' as const } },
}
