/**
 * Posições de rolagem por entrada do histórico (location.key), para voltar
 * exatamente ao ponto onde o visitante estava ao usar "voltar" do navegador.
 */
const positions = new Map<string, number>()

export const savePosition = (key: string, y: number) => positions.set(key, y)
export const readPosition = (key: string) => positions.get(key)

/** Evento disparado quando uma página termina de montar (depois da transição). */
export const PAGE_MOUNTED_EVENT = 'architecture3d:page-mounted'

/** Posiciona a página recém-montada: posição salva (voltar/avançar), âncora ou topo. */
export function placeNewPage(opts: { key: string; hash: string; navigationType: string }) {
  if (opts.navigationType === 'POP') {
    const saved = readPosition(opts.key)
    if (saved !== undefined) {
      window.scrollTo({ top: saved, behavior: 'instant' })
      return
    }
  }
  const target = opts.hash ? document.getElementById(decodeURIComponent(opts.hash.slice(1))) : null
  if (target) {
    target.scrollIntoView({ behavior: 'instant' })
    return
  }
  window.scrollTo({ top: 0, behavior: 'instant' })
}

/* ───── Recarregar a página: lembra a posição da entrada atual do histórico ───── */
const RELOAD_KEY = 'architecture3d.scroll'

export function persistPosition(key: string, y: number) {
  try {
    sessionStorage.setItem(RELOAD_KEY, JSON.stringify({ key, y }))
  } catch {
    /* sem sessionStorage: a página recarrega no topo */
  }
}

try {
  const stored = JSON.parse(sessionStorage.getItem(RELOAD_KEY) ?? 'null') as {
    key: string
    y: number
  } | null
  if (stored) positions.set(stored.key, stored.y)
} catch {
  /* ignora */
}
