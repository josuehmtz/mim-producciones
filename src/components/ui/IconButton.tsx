import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { Icon, type IconName } from './Icon'

type Variant = 'glass' | 'outline'
type Size = 'sm' | 'md' | 'lg'

type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'> & {
  /** Nombre accesible: el botón no tiene texto visible */
  label: string
  /** Ícono del set; o bien `children` para un dibujo propio (p. ej. la hamburguesa animada) */
  icon?: IconName
  children?: ReactNode
  /** `glass`: sobre fotos o video. `outline`: sobre fondos de la marca */
  variant?: Variant
  size?: Size
  ref?: Ref<HTMLButtonElement>
}

const base =
  'grid shrink-0 place-items-center rounded-full border text-fg transition-colors duration-200 hover:border-led hover:text-led disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  glass: 'border-line-strong bg-ink/60 backdrop-blur-md',
  outline: 'border-ink-line',
}

const sizes: Record<Size, string> = {
  sm: 'size-10 [&_svg]:size-4',
  md: 'size-11 [&_svg]:size-5',
  lg: 'size-12 [&_svg]:size-5.5',
}

/** Botón redondo de solo ícono (controles de video, visor, menú). */
export function IconButton({
  label,
  icon,
  children,
  variant = 'glass',
  size = 'md',
  className,
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      aria-label={label}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      {icon ? <Icon name={icon} /> : children}
    </button>
  )
}
