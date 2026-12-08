import { Link } from 'react-router'
import Photo from '@/components/ui/Photo'

/**
 * Hero de páginas internas: migas, titular y foto a sangre.
 * `accent` cambia el color de la marca (p. ej. Hellios).
 */
export default function PageHero({ crumbs = [], eyebrow, title, lead, photo, src, accent = 'var(--color-signal-soft)', children }) {
  return (
    <section className="surface-ink relative isolate overflow-hidden pt-20" style={{ '--accent': accent }}>
      <div className="wrap intro grid gap-12 pb-16 pt-16 md:pt-24 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:pb-24">
        <div>
          <nav aria-label="Migas de pan" className="mb-10">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-12 tracking-wider text-white/45 uppercase">
              <li><Link to="/" className="hover:text-white">Inicio</Link></li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-2">
                  <span>/</span>
                  {c.to ? <Link to={c.to} className="hover:text-white">{c.label}</Link> : <span className="text-white/75">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          {eyebrow && <p className="eyebrow text-(--accent)">{eyebrow}</p>}
          <h1 className="display-xl mt-6">{title}</h1>
        </div>
        <div>
          {lead && <p className="lead text-white/70">{lead}</p>}
          {children}
        </div>
      </div>
      {(photo || src) && (
        <div className="wrap pb-3 md:pb-5">
          <Photo src={src} label={photo} ratio="aspect-[16/9] md:aspect-[21/8]" className="rounded-3xl" priority />
        </div>
      )}
    </section>
  )
}
