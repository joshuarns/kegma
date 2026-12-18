import { publicPath } from '@/lib/publicPath'

/** Logotipo oficial de Grupo Kegma. `variant="light"` = versión blanca para fondos oscuros. */
export default function Logo({ className = 'h-9', variant = 'light' }) {
  return (
    <img
      src={publicPath(`/img/logos/grupo-kegma${variant === 'light' ? '-blanco' : ''}.webp`)}
      alt="Grupo Kegma"
      width="492"
      height="105"
      className={`w-auto ${className}`}
    />
  )
}
