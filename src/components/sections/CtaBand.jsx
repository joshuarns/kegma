import { Link } from 'react-router'
import { contact } from '@/data/site'
import Icon from '@/components/ui/Icon'

/** Cierre de contacto común a todas las páginas. */
export default function CtaBand() {
  return (
    <section className="bg-steel-50 px-3 py-3 md:px-5 md:py-5">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-signal px-6 py-20 text-white md:px-16 md:py-28">
        <svg aria-hidden="true" viewBox="0 0 800 400" className="absolute inset-0 -z-10 size-full opacity-30" preserveAspectRatio="xMidYMid slice">
          <path d="M-20 300 C 200 120, 420 360, 820 80" fill="none" stroke="white" strokeWidth="1.5" className="flow-dash" />
          <path d="M-20 340 C 240 180, 440 400, 820 140" fill="none" stroke="white" strokeWidth="1" opacity=".5" />
        </svg>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow reveal text-white/70">Estamos para servirte</p>
            <h2 className="display-xl reveal mt-6">Impulsa el crecimiento de tu empresa.</h2>
          </div>
          <div className="reveal">
            <p className="lead text-white/85">¿Tienes un proyecto en mente o necesitas una solución para tu industria? Contacta a nuestro equipo de asesores.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contacto/" viewTransition className="btn btn-light">
                Hablar con un asesor <Icon name="arrow" />
              </Link>
              <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener" className="btn btn-ghost">
                WhatsApp <Icon name="chat" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
