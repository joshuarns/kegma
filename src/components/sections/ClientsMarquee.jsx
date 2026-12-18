import { allClients, logoSrc } from '@/data/sectors'
import { publicPath } from '@/lib/publicPath'

/** Carrusel infinito de logos de clientes (sin logo se muestra el nombre). */
export default function ClientsMarquee({ title = 'Empresas que confían en nosotros' }) {
  const row = [...allClients, ...allClients]
  return (
    <section className="overflow-hidden border-y border-steel-200 bg-white py-14" aria-label={title}>
      <p className="eyebrow wrap mb-10 text-steel-500">{title}</p>
      <div className="relative [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="marquee-track flex w-max items-center gap-16 hover:[animation-play-state:paused]" style={{ animation: 'marquee 60s linear infinite' }}>
          {row.map((c, i) => (
            <li key={c + i} aria-hidden={i >= allClients.length || undefined} className="flex h-16 shrink-0 items-center">
              {logoSrc(c) ? (
                <img src={publicPath(logoSrc(c))} alt={c} loading="lazy" className="max-h-full w-auto max-w-40 object-contain opacity-70 grayscale transition duration-500 hover:opacity-100 hover:grayscale-0" />
              ) : (
                <span className="text-24 font-[750] whitespace-nowrap text-steel-400" style={{ fontStretch: '115%' }}>{c}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
