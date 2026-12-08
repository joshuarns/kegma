import Seo from '@/components/ui/Seo'
import PageHero from '@/components/sections/PageHero'
import SubnavCards from '@/components/sections/SubnavCards'
import Capacity from '@/components/sections/Capacity'
import CtaBand from '@/components/sections/CtaBand'
import { services, servicesIndex } from '@/data/services'

export default function ServicesIndexPage() {
  return (
    <>
      <Seo title="Servicios" description={servicesIndex.lead} />
      <PageHero crumbs={[{ label: 'Servicios' }]} eyebrow="Servicios" title={<>Proyectos <span className="thin">integrales para</span> la industria alimentaria.</>} lead={servicesIndex.lead} photo="Obra y plantas alimentarias" src="/img/fotos/planta-nave.webp" />
      <SubnavCards base="/servicios/" items={services} title="Nuestros servicios" />
      <Capacity />
      <CtaBand />
    </>
  )
}
