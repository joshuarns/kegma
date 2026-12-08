import { Link } from 'react-router'
import { contact, nav, certifications, HELLIOS_URL } from '@/data/site'
import Icon from '@/components/ui/Icon'
import Logo from '@/components/ui/Logo'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="surface-ink relative overflow-hidden">
      <div className="wrap pt-24 pb-10">
        <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo className="h-11" />
            <p className="mt-6 text-16 leading-relaxed text-white/60">
              Ingeniería, diseño y fabricación de maquinaria y soluciones industriales para la industria alimentaria. México y Estados Unidos.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {certifications.map((c) => (
                <span key={c.code} className="rounded-full border border-white/15 px-3 py-1 font-mono text-12 tracking-wider text-white/60">
                  {c.code}
                </span>
              ))}
            </div>
          </div>

          {nav.filter((n) => n.children).map((group) => (
            <div key={group.to}>
              <h3 className="eyebrow mb-6 text-white/40">{group.label}</h3>
              <ul className="space-y-3">
                {group.children.map((c) => (
                  <li key={c.to}>
                    <Link to={c.to} viewTransition className="text-14 text-white/75 transition-colors hover:text-white">
                      {c.label}
                    </Link>
                  </li>
                ))}
                {group.to === '/hellios/' && (
                  <li>
                    <a href={HELLIOS_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-14 text-unit-hellios">
                      Sitio web Hellios <Icon name="arrowUpRight" className="size-4" />
                    </a>
                  </li>
                )}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="eyebrow mb-6 text-white/40">Contacto</h3>
            <ul className="space-y-4 text-14 text-white/75">
              {contact.offices.map((o) => (
                <li key={o.city}>
                  <span className="block font-mono text-12 tracking-wider text-white/40 uppercase">{o.country}</span>
                  {o.city}
                </li>
              ))}
              <li>
                <a href={`mailto:${contact.email}`} className="hover:text-white">{contact.email}</a>
              </li>
              <li>
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="hover:text-white">{contact.phone}</a>
              </li>
            </ul>
          </div>
        </div>

        <p aria-hidden="true" className="pointer-events-none mt-20 select-none text-center leading-none font-[850] text-white/[0.04] text-[19vw]" style={{ fontStretch: '125%' }}>
          KEGMA
        </p>

        <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-8 text-12 text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {YEAR} Grupo Kegma. Diseñado y fabricado en México.</p>
          <ul className="flex gap-6">
            {contact.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener" className="hover:text-white">{s.label}</a>
              </li>
            ))}
            <li><Link to="/nosotros/" className="hover:text-white">Nosotros</Link></li>
            <li><Link to="/sectores/" className="hover:text-white">Sectores</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
