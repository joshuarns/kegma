import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { RouterProvider, createBrowserRouter, matchRoutes } from 'react-router'
import { routes } from '@/app/routes'
import '@/styles/index.css'

const basename = import.meta.env.BASE_URL
const container = document.getElementById('root')

// Las etiquetas <title>/<meta> de respaldo se reemplazan por las que renderiza cada página.
document.head.querySelectorAll('[data-seo-default]').forEach((tag) => tag.remove())

const app = (router) => (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)

// Página prerenderizada: carga primero sus módulos lazy para hidratar sin parpadeo.
if (container.hasChildNodes()) {
  const matches = matchRoutes(routes, window.location, basename) ?? []
  await Promise.all(
    matches
      .filter((m) => m.route.lazy)
      .map(async (m) => {
        const mod = await m.route.lazy()
        Object.assign(m.route, { ...mod, lazy: undefined })
      }),
  )
  hydrateRoot(container, app(createBrowserRouter(routes, { basename })))
} else {
  createRoot(container).render(app(createBrowserRouter(routes, { basename })))
}
