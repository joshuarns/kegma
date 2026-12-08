import { Link } from 'react-router'
import Icon from '@/components/ui/Icon'

/** Tarjetas de navegación a sub-páginas (Servicios, Hellios). */
export default function SubnavCards({ base, items, current, accent = 'var(--color-signal)', title }) {
  return (
    <section className="bg-steel-50 py-20 md:py-28" style={{ '--accent': accent }}>
      <div className="wrap">
        {title && <p className="eyebrow mb-10 text-steel-500">{title}</p>}
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {items
            .filter((s) => s.slug !== current)
            .map((s, i) => (
              <li key={s.slug} className="reveal">
                <Link
                  to={`${base}${s.slug}/`}
                  viewTransition
                  className="group flex h-full flex-col rounded-3xl border border-steel-200 bg-white p-7 transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-2xl hover:shadow-ink/10"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-ink text-white transition-colors duration-500 group-hover:bg-(--accent)">
                      <Icon name={s.icon} />
                    </span>
                    <span className="font-mono text-12 text-steel-400">0{i + 1}</span>
                  </div>
                  <h3 className="mt-10 text-24 font-bold leading-tight" style={{ fontStretch: '112%' }}>{s.short}</h3>
                  <p className="mt-3 flex-1 text-16 text-steel-600">{s.summary}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-14 font-semibold text-(--accent)">
                    Ver más <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </section>
  )
}
