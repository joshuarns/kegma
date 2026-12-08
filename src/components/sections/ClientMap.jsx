import { useState } from 'react'
import { MAP_VIEWBOX, mexicoPath, pins, usInterior, usPath } from '@/data/map'
import Counter from '@/components/ui/Counter'

const regions = [
  { id: 'all', label: 'Todos' },
  { id: 'mx', label: 'México' },
  { id: 'us', label: 'EE.UU.' },
]

/** Mapa de clientes satisfechos en México y Estados Unidos. */
export default function ClientMap() {
  const [region, setRegion] = useState('all')
  const [active, setActive] = useState(null)
  const visible = (r) => region === 'all' || region === r

  return (
    <section className="relative overflow-hidden bg-steel-100 py-24 md:py-36">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="eyebrow reveal text-signal"><span className="opacity-60">06 /</span>Presencia</p>
          <h2 className="display-lg reveal mt-6">
            Conoce dónde están nuestros <span className="text-navy">clientes satisfechos.</span>
          </h2>
          <p className="lead reveal mt-6 text-steel-600">
            Ayudamos a pequeñas y grandes empresas a crecer con tecnología hecha a la medida. Y también cruzamos fronteras: ya optimizamos procesos en empresas de alimentos en EE.UU.
          </p>
          <dl className="reveal mt-10 grid grid-cols-2 gap-4">
            <div className="flex flex-col rounded-3xl bg-white p-6">
              <dd className="display text-48 text-navy"><Counter value={300} prefix="+" /></dd>
              <dt className="mt-2 text-14 text-steel-600">negocios en México y EE.UU.</dt>
            </div>
            <div className="flex flex-col rounded-3xl bg-white p-6">
              <dd className="display text-48 text-navy"><Counter value={1000} prefix="+" /></dd>
              <dt className="mt-2 text-14 text-steel-600">proyectos ejecutados con éxito</dt>
            </div>
          </dl>
          <div role="tablist" aria-label="Filtrar mapa" className="reveal mt-10 inline-flex rounded-full bg-white p-1">
            {regions.map((r) => (
              <button
                key={r.id}
                role="tab"
                aria-selected={region === r.id}
                onClick={() => setRegion(r.id)}
                className={`rounded-full px-5 py-2 text-14 font-medium transition-colors ${region === r.id ? 'bg-ink text-white' : 'text-steel-600 hover:text-ink'}`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <div className="reveal relative">
          <svg viewBox={MAP_VIEWBOX} className="h-auto w-full" role="img" aria-label="Mapa de clientes en México y Estados Unidos">
            <defs>
              <filter id="map-shadow" x="-5%" y="-5%" width="110%" height="110%">
                <feDropShadow dx="10" dy="14" stdDeviation="0" floodColor="#94a1b0" floodOpacity="0.45" />
              </filter>
            </defs>
            <g filter="url(#map-shadow)">
              <path d={usPath} fill="var(--color-navy)" className="transition-opacity duration-500" opacity={visible('us') ? 1 : 0.25} />
              <path d={mexicoPath} fill="var(--color-navy)" className="transition-opacity duration-500" opacity={visible('mx') ? 1 : 0.25} />
            </g>
            <path d={usInterior} fill="none" stroke="rgb(255 255 255 / .35)" strokeWidth="1" opacity={visible('us') ? 1 : 0.25} />
            {Object.entries(pins).map(([r, list]) =>
              list.map((p, i) => (
                <g
                  key={r + i}
                  transform={`translate(${p.x} ${p.y}) scale(1.35)`}
                  className="cursor-pointer transition-opacity duration-500"
                  opacity={visible(r) ? 1 : 0}
                  onMouseEnter={() => setActive(p)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(p)}
                  onBlur={() => setActive(null)}
                  tabIndex={visible(r) ? 0 : -1}
                  aria-label={p.name}
                >
                  <circle r="8" fill="var(--color-pin)" className="pulse origin-center" style={{ animation: `pulse-ring 2.4s ${(i % 7) * 0.3}s infinite`, transformBox: 'fill-box' }} opacity=".5" />
                  <path d="M0 0c-7-9-11-14-11-19a11 11 0 1 1 22 0c0 5-4 10-11 19Z" fill="var(--color-pin)" stroke="white" strokeWidth="1.5" />
                  <circle cy="-19" r="4" fill="white" />
                </g>
              )),
            )}
          </svg>
          <p aria-live="polite" className={`pointer-events-none absolute right-0 top-0 rounded-full bg-ink px-4 py-2 font-mono text-12 tracking-wider text-white uppercase transition-opacity ${active ? 'opacity-100' : 'opacity-0'}`}>
            {active?.name ?? ''}
          </p>
        </div>
      </div>
    </section>
  )
}
