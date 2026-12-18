import Seo from '@/components/ui/Seo'
import Icon from '@/components/ui/Icon'
import Photo from '@/components/ui/Photo'
import PageHero from '@/components/sections/PageHero'
import SubnavCards from '@/components/sections/SubnavCards'
import CtaBand from '@/components/sections/CtaBand'
import { publicPath } from '@/lib/publicPath'

/**
 * Plantilla de sub-página (servicios y líneas HELLIOS). Toda la información viene de
 * src/data/services.js o src/data/hellios.js; cada sección aparece solo si hay datos.
 */
export default function DetailPage({ page, parent, base, siblings, accent = 'var(--color-signal)', blocksEyebrow = 'El servicio abarca' }) {
  const [first, ...rest] = page.intro ?? []
  return (
    <>
      <Seo title={page.title.replace(/\.$/, '')} description={page.seo} />
      <PageHero
        crumbs={[{ label: parent.label, to: parent.to }, { label: page.short }]}
        eyebrow={parent.label}
        title={page.title}
        lead={first ?? page.summary}
        photo={page.hero.photo}
        src={page.hero.src}
        accent={accent}
      />

      {page.pending && (
        <div className="wrap mt-8">
          <p className="rounded-2xl border border-dashed border-unit-hellios bg-unit-hellios/10 px-5 py-4 font-mono text-12 tracking-wider text-ink uppercase">
            Contenido propuesto · el documento no trae textos para esta sección, validar con el cliente
          </p>
        </div>
      )}

      {/* Intro + lista */}
      {(rest.length > 0 || page.list || page.partners) && (
        <section className="bg-steel-50 py-24 md:py-32" style={{ '--accent': accent }}>
          <div className="wrap grid gap-14 lg:grid-cols-[1.2fr_1fr]">
            <div className="reveal space-y-6">
              {rest.map((p) => (
                <p key={p} className="lead text-ink">{p}</p>
              ))}
            </div>
            {page.list && (
              <div className="reveal rounded-3xl bg-white p-8 ring-1 ring-steel-200">
                <p className="eyebrow text-steel-500">{page.list.title}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {page.list.items.map((i) => (
                    <li key={i} className="flex items-center gap-2 rounded-full bg-steel-100 py-2 pl-3 pr-4 text-14 font-medium">
                      <Icon name="check" className="size-4 text-(--accent)" strokeWidth={2} />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {page.partners && (
              <div className="reveal rounded-3xl bg-white p-8 ring-1 ring-steel-200">
                <p className="eyebrow text-steel-500">En alianza con</p>
                <ul className="mt-6 grid gap-3">
                  {page.partners.map((p) => (
                    <li key={p.name} className="flex h-24 items-center justify-center rounded-2xl bg-steel-50 px-6">
                      <img src={publicPath(p.logo)} alt={p.name} loading="lazy" className="max-h-16 w-auto max-w-full object-contain" />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Rasgos (líneas HELLIOS) */}
      {page.features && (
        <section className="bg-white py-24 md:py-32" style={{ '--accent': accent }}>
          <div className="wrap grid gap-4 md:grid-cols-3">
            {page.features.map((f, i) => (
              <article key={f.title} className="reveal flex flex-col rounded-3xl bg-steel-50 p-8">
                <span className="font-mono text-12 text-(--accent)">0{i + 1}</span>
                <h2 className="mt-8 text-24 font-bold leading-tight" style={{ fontStretch: '112%' }}>{f.title}</h2>
                <p className="mt-4 text-16 leading-relaxed text-steel-600">{f.text}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Declaración con flujo (higiene) */}
      {page.statement && (
        <section className="surface-ink py-24 md:py-32">
          <div className="wrap">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
              <h2 className="display-lg reveal">{page.statement.title}</h2>
              <p className="body reveal text-white/65">{page.statement.text}</p>
            </div>
            <ol className="reveal relative mt-16 grid gap-8 md:grid-cols-4">
              <span aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-white/10 via-signal to-white/10 md:block" />
              {page.statement.steps.map((s, i) => (
                <li key={s} className="relative">
                  <span className="relative grid size-14 place-items-center rounded-full border border-white/25 bg-ink font-mono text-14 text-signal-soft">{i + 1}</span>
                  <p className="mt-5 text-18 font-semibold" style={{ fontStretch: '110%' }}>{s}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Bloques */}
      {page.blocks && (
        <section className="bg-steel-50 py-24 md:py-32" style={{ '--accent': accent }}>
          <div className="wrap">
            <p className="eyebrow reveal text-(--accent)">{page.blocksTitle ?? blocksEyebrow}</p>
            <div className="mt-12 space-y-6">
              {page.blocks.map((b, i) => (
                <article key={b.title} className="reveal grid overflow-hidden rounded-3xl bg-white ring-1 ring-steel-200 lg:grid-cols-2">
                  <Photo label={b.photo} src={b.src} ratio="aspect-[4/3] lg:aspect-auto" className={`lg:min-h-[26rem] ${i % 2 ? 'lg:order-2' : ''}`} />
                  <div className="flex flex-col justify-center p-8 md:p-12 lg:p-14">
                    <span className="font-mono text-12 text-steel-400">{String(i + 1).padStart(2, '0')} / {String(page.blocks.length).padStart(2, '0')}</span>
                    <h2 className="display-sm mt-5">{b.title}</h2>
                    {b.text && <p className="mt-5 text-16 leading-relaxed text-steel-600 md:text-18">{b.text}</p>}
                    {b.items && (
                      <ul className="mt-6 space-y-3">
                        {b.items.map((it) => (
                          <li key={it} className="flex gap-3 text-16">
                            <Icon name="check" className="mt-0.5 size-5 shrink-0 text-(--accent)" strokeWidth={2} />
                            {it}
                          </li>
                        ))}
                      </ul>
                    )}
                    {b.groups && (
                      <div className="mt-6 grid gap-6 sm:grid-cols-2">
                        {b.groups.map((g) => (
                          <div key={g.label}>
                            <p className="font-mono text-12 tracking-wider text-(--accent) uppercase">{g.label}</p>
                            <ul className="mt-3 space-y-2 text-14 text-steel-600">
                              {g.items.map((it) => <li key={it} className="border-b border-steel-100 pb-2">{it}</li>)}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                    {b.tags && (
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {b.tags.map((t) => (
                          <li key={t} className="rounded-full bg-ink px-3 py-1 font-mono text-12 tracking-wider text-white">{t}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Franja de cierre con foto */}
      {page.band && (
        <section className="relative isolate overflow-hidden bg-ink text-white">
          <Photo label={page.band.photo} src={page.band.src} ratio="" className="!absolute inset-0 -z-10 opacity-70" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/20" />
          <div className="wrap py-28 md:py-40">
            <h2 className="display-lg reveal max-w-3xl">{page.band.title}</h2>
            <p className="lead reveal mt-6 max-w-2xl text-white/75">{page.band.text}</p>
          </div>
        </section>
      )}

      <SubnavCards base={base} items={siblings} current={page.slug} accent={accent} title={`Más en ${parent.label}`} />
      <CtaBand />
    </>
  )
}
