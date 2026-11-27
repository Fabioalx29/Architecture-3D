/** Idiomas disponíveis. `label` é sempre escrito na própria língua. */
export const languages = [
  { code: 'pt-BR', short: 'PT-BR', label: 'Português (Brasil)' },
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'ja', short: 'JA', label: '日本語' },
] as const

export type LanguageCode = (typeof languages)[number]['code']

export const DEFAULT_LANGUAGE: LanguageCode = 'en'
export const STORAGE_KEY = 'architecture3d.language'

export function isLanguage(value: unknown): value is LanguageCode {
  return languages.some((language) => language.code === value)
}
