import Seo from '@/components/ui/Seo'
import HomeHero from '@/components/sections/HomeHero'
import GroupStructure from '@/components/sections/GroupStructure'
import Capacity from '@/components/sections/Capacity'
import Highlights from '@/components/sections/Highlights'
import SectorsGrid from '@/components/sections/SectorsGrid'
import AutoclaveSpotlight from '@/components/sections/AutoclaveSpotlight'
import ClientMap from '@/components/sections/ClientMap'
import ClientsMarquee from '@/components/sections/ClientsMarquee'
import CtaBand from '@/components/sections/CtaBand'

export default function HomePage() {
  return (
    <>
      <Seo description="Grupo Kegma: ingeniería, diseño y fabricación de maquinaria y plantas para la industria alimentaria. +25 años, +1000 proyectos en México y Estados Unidos." />
      <HomeHero />
      <GroupStructure />
      <Capacity />
      <Highlights />
      <SectorsGrid />
      <AutoclaveSpotlight />
      <ClientMap />
      <ClientsMarquee />
      <CtaBand />
    </>
  )
}
