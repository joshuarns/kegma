import { useRef, useState } from 'react'
import Seo from '@/components/ui/Seo'
import Icon from '@/components/ui/Icon'
import Photo from '@/components/ui/Photo'
import PageHero from '@/components/sections/PageHero'
import SubnavCards from '@/components/sections/SubnavCards'
import CtaBand from '@/components/sections/CtaBand'
import { autoclaves as a, helliosLines } from '@/data/hellios'
import { publicPath } from '@/lib/publicPath'

const MAX = Math.max(...a.models.map((m) => m.capacity ?? 0))

/** Comparador antes/después: la posición se escribe en una variable CSS, sin re-render. */
function Compare() {
  const ref = useRef(null)
  return (
    <div ref={ref} className="relative overflow-hidden rounded-3xl" style={{ '--pos': '50%' }}>
      <Photo src={a.evolution.afterSrc} alt={a.evolution.after} ratio="aspect-[4/3]" />
      <div className="absolute inset-0" style={{ clipPath: 'inset(0 calc(100% - var(--pos)) 0 0)' }}>
        <Photo src={a.evolution.beforeSrc} alt={a.evolution.before} ratio="aspect-[4/3]" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-white" style={{ left: 'var(--pos)' }}>
        <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-xl">
          <Icon name="arrow" className="size-4 rotate-180 -mr-1" />
          <Icon name="arrow" className="size-4 -ml-1" />
        </span>
      </div>
      <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 font-mono text-12 tracking-wider text-ink uppercase">Antes</span>
      <span className="absolute right-5 top-5 rounded-full bg-unit-hellios px-3 py-1 font-mono text-12 font-semibold tracking-wider text-ink uppercase">Modelo nuevo</span>
      <input
        type="range"
        min="0"
        max="100"
        defaultValue="50"
        aria-label="Comparar generación anterior y nueva"
        onInput={(e) => ref.current.style.setProperty('--pos', `${e.target.value}%`)}
        className="absolute inset-0 size-full cursor-ew-resize opacity-0"
      />
    </div>
  )
}

/** Capturas reales del software HELLIOS: la principal grande y miniaturas para cambiar. */
function Screens() {
  const [active, setActive] = useState(0)
  const screens = a.software.screens
  return (
    <div className="rounded-3xl border border-white/10 bg-black/40 p-3 shadow-2xl">
      <div className="flex items-center justify-between px-3 py-2 font-mono text-12 tracking-wider text-white/50 uppercase">
        <span>Software HELLIOS</span>
        <span className="flex items-center gap-2 text-leaf"><span className="pulse size-2 rounded-full bg-leaf" style={{ animation: 'pulse-ring 2s infinite' }} />{screens[active].label}</span>
      </div>
      <Photo key={screens[active].src} src={screens[active].src} alt={screens[active].label} ratio="aspect-[4/3]" fit="contain" className="rounded-2xl [&_img]:bg-ink [&_img]:p-0" />
      <div className="mt-3 grid grid-cols-3 gap-3">
        {screens.map((sc, i) => (
          <button
            key={sc.src}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className={`overflow-hidden rounded-xl ring-2 transition ${i === active ? 'ring-unit-hellios' : 'opacity-60 ring-transparent hover:opacity-100'}`}
          >
            <img src={publicPath(sc.src)} alt={sc.label} loading="lazy" className="aspect-[4/3] w-full bg-ink object-contain" />
          </button>
        ))}
      </div>
    </div>
  )
}

function Models() {
  const [current, setCurrent] = useState(a.models[1].code)
  const m = a.models.find((x) => x.code === current)
  return (
    <div className="mt-14">
      <div role="tablist" aria-label="Modelos de autoclave" className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
        {a.models.map((x) => (
          <button
            key={x.code}
            role="tab"
            aria-selected={x.code === current}
            onClick={() => setCurrent(x.code)}
            className={`shrink-0 rounded-full px-5 py-3 font-mono text-14 font-medium transition-colors ${x.code === current ? 'bg-ink text-white' : 'bg-white text-steel-600 ring-1 ring-steel-200 hover:text-ink'}`}
          >
            {x.code}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="mt-6 grid overflow-hidden rounded-3xl bg-white ring-1 ring-steel-200 lg:grid-cols-[1.2fr_1fr]">
        <Photo key={m.code} src={m.plan} alt={`${m.code}, vista lateral (plano)`} fit="contain" ratio="aspect-[16/10] lg:aspect-auto" className="border-b border-steel-200 lg:min-h-[28rem] lg:border-r lg:border-b-0" />
        <div className="flex flex-col p-8 md:p-12">
          <p className="font-mono text-12 tracking-wider text-unit-hellios uppercase">{m.type}</p>
          <h3 className="mt-3 font-mono text-48 font-semibold tracking-tight md:text-56">{m.code}</h3>
          <p className="mt-4 text-16 leading-relaxed text-steel-600 md:text-18">{m.text}</p>

          <dl className="mt-auto grid grid-cols-2 gap-4 pt-10">
            <div className="rounded-2xl bg-steel-50 p-5">
              <dt className="font-mono text-12 text-steel-500 uppercase">Carros</dt>
              <dd className="mt-3 flex items-end gap-1.5">
                {m.carts ? (
                  Array.from({ length: m.carts }, (_, i) => <span key={i} className="h-8 w-3 rounded-sm bg-ink" />)
                ) : (
                  <span className="text-18 font-semibold">Compacta</span>
                )}
              </dd>
            </div>
            <div className="rounded-2xl bg-steel-50 p-5">
              <dt className="font-mono text-12 text-steel-500 uppercase">Capacidad aprox.</dt>
              <dd className="mt-2 text-24 font-bold" style={{ fontStretch: '115%' }}>
                {m.capacity ? m.capacity.toLocaleString('es-MX') : 'Por confirmar'}
                <span className="ml-1 text-14 font-medium text-steel-500">{m.capacity ? m.unit : ''}</span>
              </dd>
            </div>
          </dl>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-steel-100" aria-hidden="true">
            <div className="h-full rounded-full bg-unit-hellios transition-[width] duration-700 ease-out-expo" style={{ width: `${((m.capacity ?? 0) / MAX) * 100}%` }} />
          </div>
        </div>
      </div>

      {/* Tabla comparativa */}
      <div className="mt-6 overflow-x-auto rounded-3xl bg-white ring-1 ring-steel-200">
        <table className="w-full min-w-[40rem] text-left text-14">
          <caption className="sr-only">Comparativa de modelos de autoclave HELLIOS</caption>
          <thead className="font-mono text-12 tracking-wider text-steel-500 uppercase">
            <tr className="border-b border-steel-200">
              <th className="px-6 py-4 font-medium">Modelo</th>
              <th className="px-6 py-4 font-medium">Carros</th>
              <th className="px-6 py-4 font-medium">Perfil</th>
              <th className="px-6 py-4 font-medium">Capacidad aprox.</th>
            </tr>
          </thead>
          <tbody>
            {a.models.map((x) => (
              <tr key={x.code} onClick={() => setCurrent(x.code)} className={`cursor-pointer border-b border-steel-100 last:border-0 transition-colors hover:bg-steel-50 ${x.code === current ? 'bg-unit-hellios/10' : ''}`}>
                <th className="px-6 py-4 font-mono font-semibold">{x.code}</th>
                <td className="px-6 py-4">{x.carts ?? '—'}</td>
                <td className="px-6 py-4 text-steel-600">{x.type}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <span className="h-1.5 w-24 overflow-hidden rounded-full bg-steel-100">
                      <span className="block h-full bg-unit-hellios" style={{ width: `${((x.capacity ?? 0) / MAX) * 100}%` }} />
                    </span>
                    {x.capacity ? `${x.capacity.toLocaleString('es-MX')} · ${x.unit}` : 'Por confirmar'}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function AutoclavesPage() {
  const left = a.safety.features.slice(0, 3)
  const right = a.safety.features.slice(3)
  const Feature = ({ f }) => (
    <li className="reveal flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-unit-hellios/15 text-unit-hellios">
        <Icon name={f.icon} />
      </span>
      <div>
        <h3 className="text-16 font-semibold" style={{ fontStretch: '110%' }}>{f.title}</h3>
        <p className="mt-1 text-14 leading-relaxed text-white/55">{f.text}</p>
      </div>
    </li>
  )

  return (
    <>
      <Seo title="Autoclaves HELLIOS" description={a.seo} />
      <PageHero
        crumbs={[{ label: 'Hellios', to: '/hellios/' }, { label: 'Autoclaves' }]}
        eyebrow="HELLIOS · Producto insignia"
        title={a.hero.title}
        lead={a.hero.text}
        photo={a.hero.photo}
        src={a.hero.src}
        accent="var(--color-unit-hellios)"
      />

      {/* Procesos */}
      <section className="bg-steel-50 py-24 md:py-32">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <h2 className="display-lg reveal">Un equipo. <span className="thin">Cinco procesos térmicos.</span></h2>
            <p className="lead reveal text-steel-600">{a.versatility}</p>
          </div>
          <ol className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {a.processes.map((p, i) => (
              <li key={p} className="reveal group flex min-h-48 flex-col justify-between rounded-3xl bg-white p-6 ring-1 ring-steel-200 transition-colors duration-500 hover:bg-ink hover:text-white">
                <span className="flex items-center justify-between">
                  <span className="font-mono text-12 text-steel-400 group-hover:text-white/50">P0{i + 1}</span>
                  <Icon name="thermo" className="size-5 text-unit-hellios" />
                </span>
                <span className="text-18 font-semibold leading-snug" style={{ fontStretch: '110%' }}>{p}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Evolución */}
      <section className="bg-white py-24 md:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <p className="eyebrow reveal text-unit-hellios">Mejora año con año</p>
            <h2 className="display-lg reveal mt-6">{a.evolution.title}</h2>
            <p className="lead reveal mt-6 text-steel-600">{a.evolution.text}</p>
            <ul className="reveal mt-8 flex flex-wrap gap-2 font-mono text-12 uppercase">
              {['Diseño mecánico', 'Software', 'Seguridad'].map((t) => (
                <li key={t} className="rounded-full bg-steel-100 px-4 py-2 tracking-wider">{t}</li>
              ))}
            </ul>
          </div>
          <div className="reveal"><Compare /></div>
        </div>
      </section>

      {/* Sistema de Seguridad Activo HELLIOS */}
      <section className="surface-ink relative overflow-hidden py-24 md:py-36">
        <div className="pointer-events-none absolute left-1/2 top-1/3 size-[40rem] -translate-x-1/2 rounded-full bg-unit-hellios/10 blur-3xl" />
        <div className="wrap relative">
          <div className="mx-auto max-w-4xl text-center">
            <span className="reveal inline-flex items-center gap-3 rounded-full border border-unit-hellios/40 bg-unit-hellios/10 px-4 py-2 font-mono text-12 font-semibold tracking-[0.2em] text-unit-hellios">
              <Icon name="shield" className="size-4" /> {a.safety.code} · TECNOLOGÍA PROPIA
            </span>
            <h2 className="display-xl reveal mt-8">
              <span className="thin">Sistema de</span> Seguridad Activo <span className="text-unit-hellios">HELLIOS</span>
            </h2>
            <p className="lead reveal mt-8 text-white/70">{a.safety.intro}</p>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-[1fr_1.15fr_1fr] lg:items-center">
            <ul className="space-y-3">{left.map((f) => <Feature key={f.title} f={f} />)}</ul>
            <Photo src={a.safety.photo} alt="Pantalla del Sistema de Seguridad Activo HELLIOS" ratio="aspect-[4/5]" className="reveal rounded-3xl ring-1 ring-white/15">
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-unit-hellios to-transparent" />
            </Photo>
            <ul className="space-y-3">{right.map((f) => <Feature key={f.title} f={f} />)}</ul>
          </div>
          <p className="body reveal mx-auto mt-14 max-w-3xl text-center text-white/55">{a.safety.text}</p>
        </div>
      </section>

      {/* Software */}
      <section className="bg-ink-2 py-24 text-white md:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow reveal text-unit-simsa">Software propio HELLIOS</p>
            <h2 className="display-lg reveal mt-6">{a.software.title}</h2>
            <p className="lead reveal mt-6 text-white/65">{a.software.text}</p>
            <ul className="reveal mt-10 divide-y divide-white/10 border-y border-white/10">
              {a.software.items.map((it, i) => (
                <li key={it} className="flex items-center gap-5 py-4 text-16">
                  <span className="font-mono text-12 text-white/35">0{i + 1}</span>
                  {it}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal"><Screens /></div>
        </div>
      </section>

      {/* Modelos */}
      <section id="modelos" className="scroll-mt-24 bg-steel-50 py-24 md:py-32">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <h2 className="display-lg reveal">Modelos disponibles.</h2>
            <p className="lead reveal text-steel-600">{a.modelsIntro}</p>
          </div>
          <Models />
        </div>
      </section>

      {/* Cierre */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <Photo src={a.closing.src} alt="Autoclave HELLIOS" ratio="" className="!absolute inset-0 -z-10 opacity-70" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="wrap grid gap-10 py-28 md:py-40 lg:grid-cols-2">
          <h2 className="display-lg reveal">{a.closing.title}</h2>
          <div className="reveal space-y-5 body text-white/75">
            {a.closing.text.map((t) => <p key={t}>{t}</p>)}
          </div>
        </div>
      </section>

      <SubnavCards base="/hellios/" items={helliosLines} accent="var(--color-unit-hellios)" title="Más en Hellios" />
      <CtaBand />
    </>
  )
}
