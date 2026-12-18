import { publicPath } from '@/lib/publicPath'

/**
 * Imagen del sitio. Mientras no exista la foto real (carpeta Drive del cliente) muestra un
 * marcador técnico con la descripción `label`. Para usar la foto basta con pasar `src`.
 */

export default function Photo({ src, label, alt, className = '', ratio = 'aspect-[4/3]', tone = 'dark', fit = 'cover', priority = false, children }) {
  const dark = tone === 'dark'
  return (
    <figure className={`relative overflow-hidden ${ratio} ${className}`}>
      {src ? (
        <img
          src={publicPath(src)}
          alt={alt ?? label ?? ''}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          className={`absolute inset-0 size-full ${fit === 'contain' ? 'bg-white object-contain p-6' : 'object-cover'}`}
        />
      ) : (
        <div
          className={`absolute inset-0 ${dark ? 'bg-ink-2 blueprint text-white/50' : 'blueprint-light bg-steel-100 text-steel-500'}`}
          role="img"
          aria-label={alt ?? label ?? 'Imagen'}
        >
          {/* Brillo diagonal tipo acero inoxidable */}
          <div
            className="absolute inset-0"
            style={{
              background: dark
                ? 'linear-gradient(125deg, transparent 20%, rgb(139 184 255 / 0.10) 45%, transparent 60%), radial-gradient(circle at 70% 30%, rgb(45 127 249 / 0.18), transparent 55%)'
                : 'linear-gradient(125deg, transparent 20%, rgb(255 255 255 / 0.9) 45%, transparent 60%)',
            }}
          />
          {/* Marcas de corte en las esquinas */}
          {['left-3 top-3 border-l border-t', 'right-3 top-3 border-r border-t', 'left-3 bottom-3 border-l border-b', 'right-3 bottom-3 border-r border-b'].map((c) => (
            <span key={c} className={`absolute size-4 border-current ${c}`} />
          ))}
          {label && (
            <figcaption className="absolute bottom-5 left-6 right-6 font-mono text-12 tracking-wider uppercase">
              <span className="opacity-60">Foto · </span>
              {label}
            </figcaption>
          )}
        </div>
      )}
      {children}
    </figure>
  )
}
