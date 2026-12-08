import { Link } from 'react-router'
import Seo from '@/components/ui/Seo'
import Icon from '@/components/ui/Icon'
import PageHero from '@/components/sections/PageHero'
import SubnavCards from '@/components/sections/SubnavCards'
import AutoclaveSpotlight from '@/components/sections/AutoclaveSpotlight'
import CtaBand from '@/components/sections/CtaBand'
import { helliosIndex, helliosLines } from '@/data/hellios'
import { units } from '@/data/group'
import { HELLIOS_URL } from '@/data/site'

const lines = [
  { slug: 'autoclaves', short: 'Autoclaves', summary: 'Autoclave multiproceso con Sistema de Seguridad Activo.', icon: 'thermo' },
  ...helliosLines,
]

export default function HelliosIndexPage() {
  const hellios = units.find((u) => u.id === 'hellios')
  return (
    <>
      <Seo title="HELLIOS" description={helliosIndex.lead} />
      <PageHero crumbs={[{ label: 'Hellios' }]} eyebrow="HELLIOS · Maquinaria" title={helliosIndex.title} lead={helliosIndex.lead} photo="Maquinaria HELLIOS en planta" src="/img/fotos/equipos-marmitas.webp" accent="var(--color-unit-hellios)">
        <a href={HELLIOS_URL} target="_blank" rel="noopener" className="btn btn-light mt-8">
          Visitar sitio Hellios <Icon name="arrowUpRight" />
        </a>
      </PageHero>
      <section className="bg-white py-24 md:py-32">
        <div className="wrap grid gap-10 lg:grid-cols-3">
          {hellios.text.map((t, i) => (
            <p key={t} className="reveal border-t-2 border-unit-hellios pt-6 text-18 leading-relaxed text-steel-600">
              <span className="mb-4 block font-mono text-12 text-unit-hellios">0{i + 1}</span>
              {t}
            </p>
          ))}
        </div>
      </section>
      <SubnavCards base="/hellios/" items={lines} accent="var(--color-unit-hellios)" title="Líneas de equipo" />
      <AutoclaveSpotlight />
      <div className="bg-steel-50 py-10 text-center">
        <Link to="/contacto/" className="text-14 font-semibold text-steel-600 underline-offset-4 hover:underline">¿Necesitas un equipo a la medida? Escríbenos</Link>
      </div>
      <CtaBand />
    </>
  )
}
