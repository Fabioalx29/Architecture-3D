import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import type { FilterOption, ProjectFilter } from '@/types/project'
import { cn } from '@/lib/cn'
import { easeCinematic } from '@/lib/motion'

interface ProjectFilterBarProps {
  options: FilterOption[]
  active: ProjectFilter
  onChange: (value: ProjectFilter) => void
}

export function ProjectFilterBar({ options, active, onChange }: ProjectFilterBarProps) {
  const { t } = useTranslation()
  return (
    // Os filtros quebram em linhas em telas estreitas: tudo visível, sem rolagem horizontal
    <div role="group" aria-label={t('projects.filterLabel')} className="min-w-0 py-1.5 lg:py-0">
      <ul className="flex flex-wrap items-center gap-x-6 sm:gap-x-8 lg:gap-x-9 xl:gap-x-11">
        {options.map((option) => {
          const isActive = option.value === active
          return (
            <li key={option.value}>
              <button
                type="button"
                onClick={() => onChange(option.value)}
                aria-pressed={isActive}
                className="group press relative flex items-baseline gap-2 py-3.5 whitespace-nowrap lg:py-5"
              >
                <span
                  className={cn(
                    'text-[0.8125rem] uppercase tracking-[0.18em] transition-colors duration-500',
                    isActive ? 'text-bone-50' : 'text-ash-400 group-hover:text-bone-50',
                  )}
                >
                  {option.label}
                </span>
                <span
                  aria-label={t('projects.countLabel', { count: option.count })}
                  className={cn(
                    'relative -top-1.5 font-detail text-[0.625rem] tabular-nums transition-colors duration-500',
                    isActive ? 'text-brass-400' : 'text-ash-500 group-hover:text-brass-400',
                  )}
                >
                  {String(option.count).padStart(2, '0')}
                </span>

                {/* Indicador do filtro ativo: desliza entre as opções */}
                {isActive && (
                  <motion.span
                    layoutId="filter-indicator"
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px bg-bone-50"
                    transition={{ duration: 0.6, ease: easeCinematic }}
                  />
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
