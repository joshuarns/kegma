import { Link } from 'react-router'
import { stats } from '@/data/site'
import { stages } from '@/data/group'
import Icon from '@/components/ui/Icon'
import Photo from '@/components/ui/Photo'
import Counter from '@/components/ui/Counter'

/** Hero de inicio: titular expandido, línea de proceso animada y cifras clave. */
export default function HomeHero() {
  return (
    <section className="surface-ink relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-20">
      {/* Fondo: foto de planta */}
      <Photo src="/img/fotos/inicio-hero.webp" alt="Tanques de acero inoxidable fabricados por Grupo Kegma" ratio="" className="!absolute inset-0 -z-10 opacity-45" priority />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />

      <div className="wrap grid flex-1 items-center gap-12 py-16 lg:grid-cols-[1.5fr_1fr]">
      <div className="intro">
        <p className="eyebrow text-signal-soft">Culiacán, Sinaloa · México · EE.UU.</p>
        <h1 className="display-xl mt-8 max-w-[14ch]">
          Ingeniería que <span className="thin">mueve a la</span> industria alimentaria.
        </h1>
        <p className="lead mt-8 max-w-2xl text-white/70">
          Diseñamos, fabricamos y automatizamos maquinaria, equipos y plantas completas de procesamiento de alimentos.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/contacto/" viewTransition className="btn btn-primary">
            Cotiza tu proyecto <Icon name="arrow" />
          </Link>
          <Link to="/hellios/autoclaves/" viewTransition className="btn btn-ghost">
            Autoclaves HELLIOS <Icon name="arrow" />
          </Link>
        </div>
      </div>

      {/* Tarjeta flotante: producto insignia */}
      <Link
        to="/hellios/autoclaves/"
        viewTransition
        className="group hidden rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-3 backdrop-blur-xl transition-colors hover:bg-white/[0.08] lg:block"
        style={{ animation: 'rise 1.2s 0.4s var(--ease-out-expo) both' }}
      >
        <Photo src="/img/fotos/autoclave-1.webp" alt="Autoclave HELLIOS" ratio="aspect-[4/3]" className="rounded-2xl">
          <span className="absolute left-4 top-4 rounded-full bg-unit-hellios px-3 py-1 font-mono text-12 font-semibold tracking-wider text-ink uppercase">Insignia</span>
        </Photo>
        <div className="flex items-end justify-between gap-4 p-4">
          <div>
            <p className="font-mono text-12 tracking-wider text-unit-hellios uppercase">HELLIOS · SSAH</p>
            <p className="mt-1 text-18 font-semibold" style={{ fontStretch: '112%' }}>Autoclave multiproceso</p>
            <p className="text-14 text-white/55">TASH50C → TASH600C</p>
          </div>
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform duration-500 ease-out-expo group-hover:-rotate-45">
            <Icon name="arrow" className="size-4" />
          </span>
        </div>
      </Link>
      </div>

      {/* Línea de proceso: del diseño a la puesta en marcha */}
      <div className="wrap relative hidden md:block" aria-hidden="true">
        <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="h-10 w-full overflow-visible">
          <path d="M0 20 H1000" stroke="rgb(255 255 255 / .15)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path d="M0 20 H1000" stroke="var(--color-signal)" strokeWidth="1.5" className="flow-dash" vectorEffect="non-scaling-stroke" />
        </svg>
        <ol className="absolute inset-x-5 top-0 grid grid-cols-5 md:inset-x-8 lg:inset-x-12">
          {stages.map((s) => (
            <li key={s.n} className="relative pt-12">
              <span className="absolute left-0 top-[13px] size-3.5 rounded-full border-2 border-signal bg-ink" />
              <span className="font-mono text-12 text-signal-soft">{s.n}</span>
              <span className="mt-1 block text-14 font-medium text-white/85">{s.title}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="wrap mt-10 md:mt-24">
        <dl className="grid grid-cols-2 border-t border-white/10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col border-white/10 py-8 pr-6 not-first:md:border-l not-first:md:pl-8 [&:nth-child(3)]:border-l-0 md:[&:nth-child(3)]:border-l">
              <dt className="order-2 mt-2 text-14 text-white/55">{s.label}</dt>
              <dd className="display text-48 md:text-56">
                <Counter value={s.value} prefix={s.prefix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
