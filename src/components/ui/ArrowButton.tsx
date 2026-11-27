import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface ArrowButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode
}

function ArrowDown({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('size-5', className)}
    >
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  )
}

/**
 * Link de ação editorial: círculo com seta + rótulo sublinhado.
 * No hover o círculo se preenche e a seta é substituída por outra que entra de cima.
 */
export function ArrowButton({ children, className, ...props }: ArrowButtonProps) {
  return (
    <a className={cn('group press inline-flex items-center gap-5', className)} {...props}>
      <span className="relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-full border border-bone-50/30 transition-[color,border-color,transform] duration-700 ease-cinematic group-hover:border-bone-50 group-focus-visible:border-bone-50 group-active:scale-90">
        <span
          aria-hidden="true"
          className="absolute inset-0 translate-y-full rounded-full bg-bone-50 transition-transform duration-700 ease-cinematic group-hover:translate-y-0 group-focus-visible:translate-y-0"
        />
        <ArrowDown className="relative text-bone-50 transition-transform duration-700 ease-cinematic group-hover:translate-y-10 group-focus-visible:translate-y-10" />
        <ArrowDown className="absolute inset-0 m-auto -translate-y-10 text-ink-950 transition-transform duration-700 ease-cinematic group-hover:translate-y-0 group-focus-visible:translate-y-0" />
      </span>

      <span className="relative pb-1 text-[0.8125rem] font-medium uppercase tracking-[0.22em] text-bone-100 transition-[color,letter-spacing] duration-700 ease-cinematic group-hover:text-bone-50 group-hover:tracking-[0.26em]">
        {children}
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-bone-50/30" />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-bone-50 transition-transform duration-700 ease-cinematic group-hover:scale-x-100"
        />
      </span>
    </a>
  )
}
