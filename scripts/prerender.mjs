/**
 * Generación estática (SSG) tras `vite build` + `vite build --ssr`:
 *  1. guarda el shell vacío como dist/spa.html (respaldo para rutas no prerenderizadas),
 *  2. renderiza cada ruta de `prerenderPaths` a HTML real (SEO, carga instantánea),
 *  3. sube <title>/<meta>/<link> al <head>,
 *  4. escribe dist/<ruta>/index.html, sitemap.xml y robots.txt.
 * El navegador luego hidrata ese HTML (src/main.jsx).
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const { render, prerenderPaths } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)
const { SITE_URL } = await import(pathToFileURL(join(root, 'src/data/site.js')).href)

const template = await readFile(join(dist, 'index.html'), 'utf8')

const base = process.env.APP_BASE || '/'
if (base !== '/') {
  const htaccess = join(dist, '.htaccess')
  await writeFile(htaccess, (await readFile(htaccess, 'utf8')).replace(/^(\s*RewriteBase )\/$/m, `$1${base}`))
}
await writeFile(join(dist, 'spa.html'), template)

const HOISTABLE = /<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*>/g

for (const path of prerenderPaths) {
  const rendered = await render(path)
  const head = (rendered.match(HOISTABLE) ?? []).map((t) => t.replace(/^<(\w+)/, '<$1 data-seo-default')).join('\n    ')
  const body = rendered.replace(HOISTABLE, '')
  const html = template
    .replace(/\s*<title data-seo-default>[\s\S]*?<\/title>/g, '')
    .replace(/\s*<(meta|link)\s+data-seo-default\b[^>]*>/g, '')
    .replace('</head>', `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
  const file = join(dist, path, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  console.log(`  ✓ ${path} (${(html.length / 1024).toFixed(1)} kB)`)
}

const today = new Date().toISOString().slice(0, 10)
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${prerenderPaths
    .map((p) => `  <url><loc>${SITE_URL}${p}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`,
)
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
await rm(ssrDir, { recursive: true, force: true })
console.log(`  sitemap.xml con ${prerenderPaths.length} URLs`)
