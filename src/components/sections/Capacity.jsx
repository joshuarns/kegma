import { about, stages } from '@/data/group'
import Photo from '@/components/ui/Photo'
import SectionHead from '@/components/ui/SectionHead'

/** Capacidad e infraestructura: mosaico de fotos + etapas del proyecto. */
export default function Capacity() {
  return (
    <section className="surface-ink relative overflow-hidden py-24 md:py-36">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
          <SectionHead light index="02" eyebrow="Capacidad e infraestructura" title={<>De la idea <span className="thin">a la</span> puesta en marcha.</>} />
          <div className="reveal space-y-5 body text-white/65">
            <p>{about.approach}</p>
            <p>{about.stages}</p>
          </div>
        </div>

        {/* Mosaico: fábrica, brazos robóticos, corte CNC, equipo trabajando */}
        <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2 md:gap-4">
          <Photo src="/img/fotos/fabrica-interior.webp" alt="Interior de la fábrica" ratio="aspect-square md:aspect-auto" className="reveal rounded-3xl md:col-span-2 md:row-span-2" />
          <Photo src="/img/fotos/fabrica-robot.webp" alt="Maquinaria automatizada" ratio="aspect-square" className="reveal rounded-3xl" />
          <Photo src="/img/fotos/corte-laser.webp" alt="Corte láser CNC" ratio="aspect-square" className="reveal rounded-3xl" />
          <Photo src="/img/fotos/fabrica-nave.webp" alt="Equipo trabajando en planta" ratio="aspect-[2/1]" className="reveal col-span-2 rounded-3xl" />
        </div>

        <ol className="mt-20 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
          {stages.map((s) => (
            <li key={s.n} className="reveal bg-ink p-7">
              <span className="font-mono text-12 text-signal-soft">{s.n}</span>
              <h3 className="mt-8 text-18 font-semibold" style={{ fontStretch: '110%' }}>{s.title}</h3>
              <p className="mt-2 text-14 leading-relaxed text-white/55">{s.text}</p>
            </li>
          ))}
        </ol>

        <blockquote className="reveal mx-auto mt-24 max-w-4xl text-center">
          <p className="display-md">
            <span className="thin">«Más que proveedores de maquinaria, somos</span> aliados en el desarrollo y crecimiento <span className="thin">de nuestros clientes.»</span>
          </p>
        </blockquote>
      </div>
    </section>
  )
}
