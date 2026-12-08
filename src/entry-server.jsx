import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouterProvider, createStaticHandler, createStaticRouter } from 'react-router'
import { routes } from '@/app/routes'
import { SITE_URL } from '@/data/site'

export { prerenderPaths } from '@/app/routes'

/** Renderiza una ruta a HTML en tiempo de build (scripts/prerender.mjs). */
export async function render(path) {
  const basename = import.meta.env.BASE_URL
  const handler = createStaticHandler(routes, { basename })
  const context = await handler.query(new Request(new URL(basename + path.slice(1), SITE_URL)))
  if (context instanceof Response) throw new Error(`Redirección inesperada en ${path}`)
  const router = createStaticRouter(handler.dataRoutes, context)
  return renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  )
}
