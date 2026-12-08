import Seo from '@/components/ui/Seo'
import Photo from '@/components/ui/Photo'
import Counter from '@/components/ui/Counter'
import SectionHead from '@/components/ui/SectionHead'
import PageHero from '@/components/sections/PageHero'
import GroupStructure from '@/components/sections/GroupStructure'
import Capacity from '@/components/sections/Capacity'
import CtaBand from '@/components/sections/CtaBand'
import { about, identity } from '@/data/group'
import { stats } from '@/data/site'

export default function AboutPage() {
  return (
    <>
      <Seo title="Nosotros" description={about.intro} />
      <PageHero
        crumbs={[{ label: 'Nosotros' }]}
        eyebrow="Sobre nosotros"
        title={<>Somos <span className="thin">Grupo</span> Kegma.</>}
        lead={about.intro}
        photo="Equipo Grupo Kegma"
        src="/img/fotos/equipo-cierre.webp"
      />

      {/* Misión · Visión (PROPUESTA, ver src/data/group.js) */}
      <section className="bg-steel-50 py-24 md:py-32">
        <div className="wrap grid gap-4 md:grid-cols-2">
          {[
            ['Misión', identity.mission],
            ['Visión', identity.vision],
          ].map(([t, text]) => (
            <article key={t} className="reveal rounded-3xl bg-white p-10 ring-1 ring-steel-200 md:p-14">
              <p className="eyebrow text-signal">{t}</p>
              <p className="display-sm mt-8 !font-medium text-ink">{text}</p>
            </article>
          ))}
        </div>
        <div className="wrap mt-4">
          <div className="rounded-3xl bg-ink p-10 text-white md:p-14">
            <p className="eyebrow text-signal-soft">Valores</p>
            <ul className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
              {identity.values.map((v, i) => (
                <li key={v.title} className="reveal border-t border-white/15 pt-6">
                  <span className="font-mono text-12 text-white/40">0{i + 1}</span>
                  <h3 className="mt-3 text-24 font-bold" style={{ fontStretch: '112%' }}>{v.title}</h3>
                  <p className="mt-2 text-16 text-white/60">{v.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <GroupStructure detailed />

      {/* Historia (PROPUESTA: fechas pendientes) */}
      <section className="bg-white py-24 md:py-32">
        <div className="wrap grid gap-16 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead eyebrow="Historia" title={<>Una evolución <span className="thin">de</span> más de 20 años.</>} />
            <dl className="mt-10 grid grid-cols-2 gap-6">
              {stats.slice(0, 2).map((s) => (
                <div key={s.label} className="flex flex-col">
                  <dd className="display text-48 text-signal"><Counter value={s.value} prefix={s.prefix} /></dd>
                  <dt className="text-14 text-steel-600">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <ol className="relative border-l border-steel-200">
            {identity.history.map((h) => (
              <li key={h.title} className="reveal relative pb-14 pl-10 last:pb-0">
                <span className="absolute -left-[7px] top-1.5 size-3.5 rounded-full border-2 border-signal bg-white" />
                <span className="font-mono text-12 tracking-wider text-signal uppercase">{h.year}</span>
                <h3 className="mt-2 text-24 font-bold" style={{ fontStretch: '112%' }}>{h.title}</h3>
                <p className="mt-2 text-16 text-steel-600">{h.text}</p>
                <Photo src={h.photo} alt={h.title} label={h.title} tone="light" ratio="aspect-[16/7]" className="mt-6 rounded-2xl" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Capacity />
      <CtaBand />
    </>
  )
}
