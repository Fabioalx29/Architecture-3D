import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from '@/locales/en.json'
import ja from '@/locales/ja.json'
import ptBR from '@/locales/pt-BR.json'
import { DEFAULT_LANGUAGE, STORAGE_KEY, isLanguage, languages, type LanguageCode } from './languages'

/** Escolha salva > idioma do navegador > inglês. */
function detectLanguage(): LanguageCode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (isLanguage(saved)) return saved
  } catch {
    /* localStorage bloqueado: segue para o idioma do navegador */
  }

  const browser = (navigator.language || '').toLowerCase()
  if (browser.startsWith('pt')) return 'pt-BR'
  if (browser.startsWith('ja')) return 'ja'
  return DEFAULT_LANGUAGE
}

/** Reflete o idioma no documento: atributo lang (usado pelo CSS do japonês) e meta description. */
function applyLanguage(code: string) {
  document.documentElement.lang = code
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', i18n.t('meta.description'))
}

void i18n.use(initReactI18next).init({
  resources: {
    'pt-BR': { translation: ptBR },
    en: { translation: en },
    ja: { translation: ja },
  },
  lng: detectLanguage(),
  fallbackLng: DEFAULT_LANGUAGE,
  supportedLngs: languages.map((language) => language.code),
  load: 'currentOnly',
  interpolation: { escapeValue: false },
  // Recursos já vêm no bundle: inicialização síncrona, sem Suspense nem recarga
  initAsync: false,
  react: { useSuspense: false },
})

i18n.on('languageChanged', applyLanguage)
applyLanguage(i18n.language)

/** Troca o idioma sem recarregar a página e guarda a escolha. */
export function setLanguage(code: LanguageCode) {
  try {
    window.localStorage.setItem(STORAGE_KEY, code)
  } catch {
    /* sem persistência: a troca continua valendo na sessão */
  }
  return i18n.changeLanguage(code)
}

export default i18n
