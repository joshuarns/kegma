import RootLayout from '@/components/layout/RootLayout'
import NotFoundPage from '@/pages/NotFoundPage'
import { services } from '@/data/services'
import { helliosLines } from '@/data/hellios'

/**
 * Rutas compartidas por el navegador (main.jsx) y el prerender (entry-server.jsx).
 * Cada página se carga bajo demanda (`lazy`). Toda ruta listada en `prerenderPaths`
 * se genera como HTML estático en `npm run build`.
 */
const page = (path, load) => ({ path, lazy: async () => ({ Component: (await load()).default }) })

const detail = (base, parent, list, item, accent) => ({
  path: `${base.slice(1)}${item.slug}`,
  lazy: async () => {
    const { default: DetailPage } = await import('@/pages/DetailPage')
    return { Component: () => <DetailPage page={item} parent={parent} base={base} siblings={list} accent={accent} /> }
  },
})

export const routes = [
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, lazy: async () => ({ Component: (await import('@/pages/HomePage')).default }) },
      page('nosotros', () => import('@/pages/AboutPage')),
      page('sectores', () => import('@/pages/SectorsPage')),
      page('servicios', () => import('@/pages/ServicesIndexPage')),
      ...services.map((s) => detail('/servicios/', { label: 'Servicios', to: '/servicios/' }, services, s)),
      page('hellios', () => import('@/pages/HelliosIndexPage')),
      page('hellios/autoclaves', () => import('@/pages/AutoclavesPage')),
      ...helliosLines.map((l) => detail('/hellios/', { label: 'Hellios', to: '/hellios/' }, helliosLines, l, 'var(--color-unit-hellios)')),
      page('contacto', () => import('@/pages/ContactPage')),
      { path: '*', Component: NotFoundPage },
    ],
  },
]

export const prerenderPaths = [
  '/',
  '/nosotros/',
  '/sectores/',
  '/servicios/',
  ...services.map((s) => `/servicios/${s.slug}/`),
  '/hellios/',
  '/hellios/autoclaves/',
  ...helliosLines.map((l) => `/hellios/${l.slug}/`),
  '/contacto/',
]
