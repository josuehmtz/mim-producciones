import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

type ChipProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-pressed'> & {
  /** Seleccionado (se anuncia con `aria-pressed`) */
  pressed: boolean
}

/** Botón de filtro con estado activado/desactivado (p. ej. categorías de proyectos). */
export function Chip({ pressed, className, type = 'button', ...rest }: ChipProps) {
  return (
    <button
      {...rest}
      type={type}
      aria-pressed={pressed}
      className={cn(
        'min-h-10 rounded-full border px-4 text-sm transition-colors duration-200',
        pressed
          ? 'border-led bg-led text-ink'
          : 'border-ink-line text-fg-muted hover:border-fg/40 hover:text-fg',
        className,
      )}
    />
  )
}
