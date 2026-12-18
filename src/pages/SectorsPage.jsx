import { Link } from 'react-router'
import Seo from '@/components/ui/Seo'
import Icon from '@/components/ui/Icon'
import Photo from '@/components/ui/Photo'
import PageHero from '@/components/sections/PageHero'
import ClientsMarquee from '@/components/sections/ClientsMarquee'
import CtaBand from '@/components/sections/CtaBand'
import { logoSrc, sectors, sectorsIntro } from '@/data/sectors'
import { publicPath } from '@/lib/publicPath'

export default function SectorsPage() {
  return (
    <>
      <Seo title="Sectores" description={sectorsIntro.text} />
      <PageHero crumbs={[{ label: 'Sectores' }]} eyebrow="Sectores" title={sectorsIntro.title} lead={sectorsIntro.text} photo="Plantas y proyectos" src="/img/fotos/sectores-planta.webp" />

      <section className="bg-steel-50 py-24 md:py-32">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow reveal text-signal">Industrias destacadas</p>
              <p className="lead reveal mt-6 max-w-2xl text-steel-600">{sectorsIntro.trust}</p>
            </div>
          </div>

          <div className="mt-14 space-y-4">
            {sectors.map((s, i) => (
              <article id={s.id} key={s.id} className="reveal grid scroll-mt-28 overflow-hidden rounded-3xl bg-white ring-1 ring-steel-200 md:grid-cols-[0.9fr_1.1fr]">
                <div className={`relative isolate flex min-h-[18rem] items-end p-8 ${s.light ? 'text-ink' : 'text-white'}`} style={{ backgroundColor: s.tone }}>
                  {s.image ? <img src={publicPath(s.image)} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover" /> : <div className="absolute inset-0 -z-10 opacity-40 blueprint" />}
                  <div className={`absolute inset-0 -z-10 ${s.light ? 'bg-gradient-to-t from-white/80 to-transparent' : 'bg-gradient-to-t from-black/70 to-transparent'}`} />
                  <span className="absolute left-8 top-8 font-mono text-12 opacity-70">{String(i + 1).padStart(2, '0')}</span>
                  <h2 className="display-md">{s.name}</h2>
                </div>
                <div className="flex flex-col justify-between gap-10 p-8 md:p-12">
                  <p className="lead text-ink">{s.text}</p>
                  <div>
                    <p className="eyebrow text-steel-500">Clientes</p>
                    <ul className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-4">
                      {s.clients.map((c) => (
                        <li key={c} className="grid h-20 place-items-center rounded-2xl border border-steel-200 bg-white p-3" title={c}>
                          {logoSrc(c) ? (
                            <img src={publicPath(logoSrc(c))} alt={c} loading="lazy" className="max-h-12 w-auto max-w-full object-contain" />
                          ) : (
                            <span className="text-center text-14 font-semibold" style={{ fontStretch: '110%' }}>{c}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}

            <Link to="/contacto/" viewTransition className="reveal group flex flex-col items-start justify-between gap-6 rounded-3xl border-2 border-dashed border-steel-300 p-8 transition-colors hover:border-signal hover:bg-white md:flex-row md:items-center md:p-12">
              <p className="display-sm max-w-2xl">{sectorsIntro.notListed}</p>
              <span className="btn btn-dark shrink-0">Contáctanos <Icon name="arrow" /></span>
            </Link>
          </div>
        </div>
      </section>

      <ClientsMarquee />

      <section className="relative isolate overflow-hidden bg-ink text-white">
        <Photo src="/img/fotos/equipo-ingenieria.webp" alt="Personal de Grupo Kegma" ratio="" className="!absolute inset-0 -z-10 opacity-70" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-transparent" />
        <div className="wrap py-28 md:py-40">
          <h2 className="display-lg reveal max-w-3xl">{sectorsIntro.closingTitle}</h2>
          <p className="lead reveal mt-6 max-w-2xl text-white/75">{sectorsIntro.closingText}</p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
