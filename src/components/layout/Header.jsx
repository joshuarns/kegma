import { useRef } from 'react'
import { Link, NavLink } from 'react-router'
import { nav } from '@/data/site'
import Icon from '@/components/ui/Icon'
import Logo from '@/components/ui/Logo'

/**
 * Encabezado fijo. Se vuelve sólido con scroll mediante CSS (animation-timeline: scroll()).
 * Escritorio: submenús con :hover/:focus-within. Móvil: Popover API, sin estado de React.
 */
export default function Header() {
  const menu = useRef(null)
  const close = () => menu.current?.hidePopover?.()

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-transparent text-white">
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <Link to="/" viewTransition aria-label="Grupo Kegma, inicio" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.to} className="group relative">
                <NavLink
                  to={item.to}
                  viewTransition
                  className={({ isActive }) =>
                    `flex items-center gap-1.5 rounded-full px-4 py-2 text-14 font-medium tracking-wide transition-colors hover:bg-white/10 ${isActive ? 'text-white' : 'text-white/75'}`
                  }
                >
                  {item.label}
                  {item.children && <Icon name="chevron" className="size-3.5 transition-transform group-hover:rotate-180" strokeWidth={2} />}
                </NavLink>
                {item.children && (
                  <div className="invisible absolute left-1/2 top-full w-[22rem] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-300 ease-out-expo group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <ul className="overflow-hidden rounded-2xl border border-white/10 bg-ink/95 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl">
                      {item.children.map((child, i) => (
                        <li key={child.to}>
                          <NavLink
                            to={child.to}
                            viewTransition
                            className="flex items-center gap-4 rounded-xl px-4 py-3 text-14 text-white/80 transition-colors hover:bg-white/8 hover:text-white"
                          >
                            <span className="font-mono text-12 text-signal-soft">0{i + 1}</span>
                            <span className="flex-1">{child.label}</span>
                            <Icon name="arrow" className="size-4 opacity-40" />
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/contacto/" viewTransition className="btn btn-primary hidden sm:inline-flex !py-2.5">
            Contacto <Icon name="arrow" />
          </Link>
          <button
            type="button"
            popoverTarget="mobile-menu"
            className="grid size-11 place-items-center rounded-full ring-1 ring-white/20 lg:hidden"
            aria-label="Abrir menú"
          >
            <Icon name="menu" />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={menu}
        popover="auto"
        className="mobile-menu fixed inset-x-3 top-3 m-0 hidden max-h-[calc(100dvh-1.5rem)] w-auto flex-col overflow-y-auto rounded-3xl bg-ink p-6 text-white shadow-2xl"
      >
        <div className="mb-6 flex items-center justify-between">
          <Logo />
          <button type="button" popoverTarget="mobile-menu" popoverTargetAction="hide" className="grid size-11 place-items-center rounded-full ring-1 ring-white/20" aria-label="Cerrar menú">
            <Icon name="close" />
          </button>
        </div>
        <ul className="divide-y divide-white/10">
          {nav.map((item) => (
            <li key={item.to} className="py-3">
              <Link to={item.to} onClick={close} className="display-sm block py-1">
                {item.label}
              </Link>
              {item.children && (
                <ul className="mt-2 space-y-1">
                  {item.children.map((child) => (
                    <li key={child.to}>
                      <Link to={child.to} onClick={close} className="block py-1.5 text-16 text-white/65">
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <Link to="/contacto/" onClick={close} className="btn btn-primary mt-6 justify-center">
          Contacto <Icon name="arrow" />
        </Link>
      </div>
    </header>
  )
}
