import { useLocation } from 'react-router'
import { SITE_NAME, SITE_URL } from '@/data/site'

/** Metadatos por página con React 19 (se elevan al <head> y se prerenderizan). */
export default function Seo({ title, description, image = '/og.jpg' }) {
  const { pathname } = useLocation()
  const fullTitle = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} · Ingeniería y maquinaria para la industria alimentaria`
  const url = SITE_URL + pathname
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={SITE_URL + image} />
      <meta property="og:locale" content="es_MX" />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  )
}
