import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/i18n'
import App from '@/App'
import '@/styles/index.css'

// iOS Safari só aplica :active (feedback ao toque) se a página escuta toques
document.addEventListener('touchstart', () => {}, { passive: true })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
