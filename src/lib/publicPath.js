/** Ruta de `public/` respetando `APP_BASE` (raíz `/` o una subcarpeta). */
export function publicPath(src) {
  if (!src || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(src)) return src
  const base = import.meta.env.BASE_URL || '/'
  if (src.startsWith(base)) return src
  return `${base}${String(src).replace(/^\//, '')}`
}
