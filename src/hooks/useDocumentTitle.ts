import { useEffect } from 'react'

const SITE_NAME = 'Architecture 3D'

/** Atualiza o título da aba: "Título — Architecture 3D", ou só o nome do site. */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE_NAME}` : SITE_NAME
  }, [title])
}
