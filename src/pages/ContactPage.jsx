import { useActionState } from 'react'
import Seo from '@/components/ui/Seo'
import Icon from '@/components/ui/Icon'
import PageHero from '@/components/sections/PageHero'
import { contact } from '@/data/site'
import { sectors } from '@/data/sectors'
import { sendContact } from '@/lib/contact'

const field = 'w-full rounded-2xl border border-steel-200 bg-white px-5 py-4 text-16 outline-none transition-[border-color,box-shadow] placeholder:text-steel-400 focus:border-signal focus:ring-4 focus:ring-signal/15'

export default function ContactPage() {
  // React 19: acción de formulario con estado y estado pendiente integrados.
  const [state, action, pending] = useActionState(sendContact, { status: 'idle' })

  return (
    <>
      <Seo title="Contacto" description="Contacta a nuestro equipo de asesores de Grupo Kegma en México y Estados Unidos." />
      <PageHero
        crumbs={[{ label: 'Contacto' }]}
        eyebrow="Estamos para servirte"
        title="Impulsa el crecimiento de tu empresa."
        lead="¿Tienes un proyecto en mente o necesitas una solución para tu industria? Contacta a nuestro equipo de asesores. Estamos para ayudarte a encontrar la mejor solución para tu negocio."
      />

      <section className="bg-steel-50 py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <form action={action} className="rounded-3xl bg-white p-6 ring-1 ring-steel-200 md:p-12">
            <h2 className="display-sm">Cuéntanos de tu proyecto</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-14 font-medium">Nombre *</span>
                <input name="name" required autoComplete="name" className={field} />
              </label>
              <label className="block">
                <span className="mb-2 block text-14 font-medium">Empresa</span>
                <input name="company" autoComplete="organization" className={field} />
              </label>
              <label className="block">
                <span className="mb-2 block text-14 font-medium">Correo *</span>
                <input name="email" type="email" required autoComplete="email" className={field} />
              </label>
              <label className="block">
                <span className="mb-2 block text-14 font-medium">Teléfono</span>
                <input name="phone" type="tel" autoComplete="tel" className={field} />
              </label>
              <label className="block">
                <span className="mb-2 block text-14 font-medium">Industria</span>
                <select name="industry" className={field} defaultValue="">
                  <option value="">Selecciona…</option>
                  {sectors.map((s) => <option key={s.id}>{s.name}</option>)}
                  <option>Otra</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-14 font-medium">País</span>
                <select name="country" className={field} defaultValue="México">
                  <option>México</option>
                  <option>Estados Unidos</option>
                  <option>Otro</option>
                </select>
              </label>
              <label className="block md:col-span-2">
                <span className="mb-2 block text-14 font-medium">Mensaje *</span>
                <textarea name="message" required rows={5} className={field} placeholder="Producto, capacidad, etapa del proyecto…" />
              </label>
              {/* Trampa anti-spam: los humanos no la ven */}
              <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button type="submit" disabled={pending} className="btn btn-dark disabled:opacity-60">
                {pending ? 'Enviando…' : 'Enviar mensaje'} <Icon name="arrow" />
              </button>
              <p aria-live="polite" className={`text-14 ${state.status === 'error' ? 'text-pin' : 'text-leaf'}`}>
                {state.message}
              </p>
            </div>
          </form>

          <aside className="space-y-4">
            {contact.offices.map((o) => (
              <div key={o.city} className="rounded-3xl bg-ink p-8 text-white">
                <p className="eyebrow text-signal-soft">{o.country}</p>
                <h3 className="mt-5 text-24 font-bold" style={{ fontStretch: '112%' }}>{o.name}</h3>
                <p className="mt-2 flex items-center gap-2 text-16 text-white/70"><Icon name="pin" className="size-5" /> {o.city}</p>
                <p className="mt-1 pl-7 text-14 text-white/40">{o.address}</p>
              </div>
            ))}
            <div className="grid gap-3 rounded-3xl bg-white p-8 ring-1 ring-steel-200">
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-16 font-medium hover:text-signal"><Icon name="mail" className="size-5" />{contact.email}</a>
              <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 text-16 font-medium hover:text-signal"><Icon name="phone" className="size-5" />{contact.phone}</a>
              <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener" className="flex items-center gap-3 text-16 font-medium hover:text-signal"><Icon name="chat" className="size-5" />WhatsApp</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
