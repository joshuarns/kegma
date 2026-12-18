import { Link } from 'react-router'
import { about, units } from '@/data/group'
import Icon from '@/components/ui/Icon'
import Logo from '@/components/ui/Logo'
import SectionHead from '@/components/ui/SectionHead'
import { publicPath } from '@/lib/publicPath'

/** ¿Quiénes somos? + organigrama de las cuatro unidades del grupo. */
export default function GroupStructure({ detailed = false }) {
  return (
    <section className="relative bg-steel-50 py-24 md:py-36">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <SectionHead index="01" eyebrow="¿Quiénes somos?" title={<>100% mexicana. <span className="thin">Más de dos décadas</span> de ingeniería.</>} />
          <div className="reveal space-y-5 body text-steel-600">
            <p>{about.intro}</p>
            <p>{about.integration}</p>
          </div>
        </div>

        {/* Organigrama */}
        <div className="mt-20 md:mt-28">
          <div className="reveal flex flex-col items-center">
            <div className="rounded-2xl bg-ink px-8 py-5 text-white shadow-xl shadow-ink/20">
              <Logo className="h-10" />
            </div>
            <span className="h-12 w-px bg-steel-300" />
          </div>
          <div className="relative">
            {/* Conector horizontal */}
            <span className="absolute inset-x-[12.5%] top-0 hidden h-px bg-steel-300 lg:block" />
            <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {units.map((u) => (
                <li key={u.id} className="reveal relative lg:pt-12">
                  <span className="absolute left-1/2 top-0 hidden h-12 w-px bg-steel-300 lg:block" />
                  <article
                    className="group flex h-full flex-col rounded-3xl border border-steel-200 bg-white p-7 transition-[box-shadow,transform,border-color] duration-500 ease-out-expo hover:-translate-y-1 hover:border-transparent hover:shadow-2xl hover:shadow-ink/10"
                    style={{ '--unit': u.color }}
                  >
                    <span className="h-1 w-10 rounded-full bg-(--unit) transition-[width] duration-500 ease-out-expo group-hover:w-20" />
                    <p className="mt-6 font-mono text-12 tracking-wider text-steel-500 uppercase">{u.tag}</p>
                    <h3 className="mt-5 flex h-16 items-center">
                      <img src={publicPath(u.logo)} alt={`${u.name} ${u.suffix}`} loading="lazy" className="max-h-full max-w-[85%] object-contain object-left" />
                    </h3>
                    <div className="mt-5 flex-1 space-y-3 text-16 leading-relaxed text-steel-600">
                      {detailed ? u.text.map((t) => <p key={t}>{t}</p>) : <p>{u.short}</p>}
                    </div>
                    <Link to={u.cta.to} viewTransition className="mt-8 inline-flex items-center gap-2 self-start rounded-full px-5 py-2.5 text-14 font-semibold ring-1 ring-(--unit) ring-inset transition-colors hover:bg-(--unit) hover:text-white">
                      {u.cta.label} <Icon name="arrow" className="size-4" />
                    </Link>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
