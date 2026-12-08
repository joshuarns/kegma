import { Link } from 'react-router'
import { autoclaves } from '@/data/hellios'
import Icon from '@/components/ui/Icon'
import Photo from '@/components/ui/Photo'

/** Producto insignia en inicio: autoclave multiproceso HELLIOS. */
export default function AutoclaveSpotlight() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="grid lg:grid-cols-2">
        <Photo src="/img/fotos/autoclave-modelo-nuevo.webp" alt="Autoclave HELLIOS de nueva generación" ratio="aspect-[4/3] lg:aspect-auto" className="lg:min-h-[44rem]">
          <span className="absolute left-6 top-6 rounded-full bg-unit-hellios px-4 py-1.5 font-mono text-12 font-semibold tracking-wider text-ink uppercase">Producto insignia</span>
        </Photo>
        <div className="relative flex flex-col justify-center px-5 py-20 md:px-12 lg:px-20">
          <div className="pointer-events-none absolute -right-40 -top-40 size-[32rem] rounded-full bg-unit-hellios/20 blur-3xl" />
          <p className="eyebrow reveal text-unit-hellios">
            <span className="opacity-60">05 /</span>HELLIOS
          </p>
          <h2 className="display-lg reveal mt-6">{autoclaves.hero.title}</h2>
          <p className="body reveal mt-6 text-white/65">{autoclaves.hero.text}</p>
          <ul className="reveal mt-10 grid gap-2 sm:grid-cols-2">
            {autoclaves.processes.map((p) => (
              <li key={p} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-14">
                <Icon name="thermo" className="size-5 shrink-0 text-unit-hellios" />
                {p}
              </li>
            ))}
          </ul>
          <div className="reveal mt-10 flex flex-wrap gap-3">
            <Link to="/hellios/autoclaves/" viewTransition className="btn btn-light">
              Ver modelos <Icon name="arrow" />
            </Link>
            <Link to="/hellios/" viewTransition className="btn btn-ghost">
              Línea HELLIOS <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
