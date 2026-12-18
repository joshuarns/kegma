import { Link } from 'react-router'
import { sectors, sectorsIntro } from '@/data/sectors'
import Icon from '@/components/ui/Icon'
import SectionHead from '@/components/ui/SectionHead'
import { publicPath } from '@/lib/publicPath'

/** Tarjetas de industria con textura de producto (cárnicos, lácteos…). */
export function SectorCard({ sector, index, tall = false }) {
  const light = sector.light
  return (
    <article
      className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-3xl p-7 ${tall ? 'min-h-[30rem]' : 'min-h-[22rem]'} ${light ? 'text-ink' : 'text-white'}`}
      style={{ backgroundColor: sector.tone }}
    >
      {sector.image ? (
        <img src={publicPath(sector.image)} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
      ) : (
        <div className="absolute inset-0 -z-10 opacity-40 blueprint" />
      )}
      <div className={`absolute inset-0 -z-10 ${light ? 'bg-gradient-to-t from-white/85 via-white/30 to-transparent' : 'bg-gradient-to-t from-black/75 via-black/25 to-transparent'}`} />
      <span className="absolute left-7 top-7 font-mono text-12 tracking-wider opacity-70">{String(index + 1).padStart(2, '0')}</span>
      <h3 className="display-sm">{sector.name}</h3>
      <p className={`mt-3 max-w-sm text-16 leading-relaxed ${light ? 'text-ink/75' : 'text-white/80'}`}>{sector.text}</p>
    </article>
  )
}

export default function SectorsGrid() {
  return (
    <section className="bg-steel-50 py-24 md:py-36">
      <div className="wrap">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHead index="04" eyebrow="Sectores" title={sectorsIntro.title} />
          <Link to="/sectores/" viewTransition className="btn btn-dark reveal shrink-0 self-start md:self-auto">
            Ver sectores <Icon name="arrow" />
          </Link>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-6">
          {sectors.map((s, i) => (
            <div key={s.id} className={`reveal ${i < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}>
              <SectorCard sector={s} index={i} tall={i < 2} />
            </div>
          ))}
        </div>
        <p className="reveal mt-10 text-center text-16 text-steel-600">
          {sectorsIntro.notListed}{' '}
          <Link to="/contacto/" className="font-semibold text-signal underline-offset-4 hover:underline">Contáctanos</Link>
        </p>
      </div>
    </section>
  )
}
