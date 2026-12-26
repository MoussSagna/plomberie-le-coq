import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { BarreMobile } from './components/BarreMobile'
import { EnTete } from './components/EnTete'
import { PiedDePage } from './components/PiedDePage'
import { Accueil } from './pages/Accueil'
import { Confidentialite } from './pages/Confidentialite'
import { MentionsLegales } from './pages/MentionsLegales'

const PAGES = {
  accueil: Accueil,
  mentions: MentionsLegales,
  confidentialite: Confidentialite,
}

export type Page = keyof typeof PAGES

export function App({ page }: { page: Page }) {
  const Contenu = PAGES[page]
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-encre"
        >
          Aller au contenu
        </a>
        <EnTete />
        <main id="contenu">
          <Contenu />
        </main>
        <PiedDePage />
        <BarreMobile />
      </MotionConfig>
    </LazyMotion>
  )
}
