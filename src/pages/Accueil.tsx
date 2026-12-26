import { Contact } from '../components/Contact'
import { Depannage } from '../components/Depannage'
import { Hero } from '../components/Hero'
import { Prestations } from '../components/Prestations'
import { QuiSuisJe } from '../components/QuiSuisJe'
import { Realisations } from '../components/Realisations'
import { Tarifs } from '../components/Tarifs'
import { ZoneEtAvis } from '../components/ZoneEtAvis'

export function Accueil() {
  return (
    <>
      <Hero />
      <Depannage />
      <Prestations />
      <Tarifs />
      <QuiSuisJe />
      <Realisations />
      <ZoneEtAvis />
      <Contact />
    </>
  )
}
