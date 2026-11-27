import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

export function Logo() {
  const { t } = useTranslation()

  return (
    <Link
      to="/"
      aria-label={t('brand.homeLabel')}
      className="group inline-flex items-baseline gap-2.5 text-bone-50"
    >
      <span className="text-[0.8125rem] font-medium uppercase tracking-[0.34em]">
        Architecture
      </span>
      <span className="font-detail text-[0.6875rem] tracking-[0.2em] text-brass-400 transition-transform duration-700 ease-cinematic group-hover:-translate-y-0.5">
        3D
      </span>
    </Link>
  )
}
