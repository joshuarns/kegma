import { certifications, highlights } from '@/data/site'
import Icon from '@/components/ui/Icon'
import SectionHead from '@/components/ui/SectionHead'

/** Datos a resaltar: normativas y garantías. */
export default function Highlights() {
  return (
    <section className="blueprint-light bg-white py-24 md:py-36">
      <div className="wrap">
        <SectionHead index="03" eyebrow="Respaldo técnico" title={<>Cumplimos <span className="thin">las normas que</span> exige tu mercado.</>} />

        <ul className="reveal mt-14 flex flex-wrap gap-3">
          {certifications.map((c) => (
            <li key={c.code} className="flex items-center gap-4 rounded-full border border-steel-200 bg-white py-2 pl-2 pr-6">
              <span className="grid h-12 min-w-12 place-items-center rounded-full bg-ink px-3 text-14 font-[800] tracking-wider text-white" style={{ fontStretch: '120%' }}>
                {c.code}
              </span>
              <span className="text-14 text-steel-600">{c.label}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-steel-200 bg-steel-200 md:grid-cols-2 lg:grid-cols-3">
          {highlights.map((h) => (
            <li key={h.title} className="reveal group bg-white p-8 transition-colors duration-500 hover:bg-steel-50">
              <span className="grid size-12 place-items-center rounded-2xl bg-signal/10 text-signal transition-colors duration-500 group-hover:bg-signal group-hover:text-white">
                <Icon name={h.icon} />
              </span>
              <h3 className="mt-6 text-18 font-semibold" style={{ fontStretch: '110%' }}>{h.title}</h3>
              <p className="mt-2 text-16 leading-relaxed text-steel-600">{h.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
