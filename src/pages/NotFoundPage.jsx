import { Link } from 'react-router'
import Icon from '@/components/ui/Icon'

export default function NotFoundPage() {
  return (
    <section className="surface-ink blueprint grid min-h-[80svh] place-items-center pt-20 text-center">
      <title>Página no encontrada · Grupo Kegma</title>
      <meta name="robots" content="noindex" />
      <div className="wrap">
        <p className="font-mono text-14 text-signal-soft">ERROR 404</p>
        <h1 className="display-xl mt-6">Esta línea no lleva a ningún lado.</h1>
        <Link to="/" className="btn btn-primary mt-10">Volver al inicio <Icon name="arrow" /></Link>
      </div>
    </section>
  )
}
