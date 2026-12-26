import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { useState } from 'react'
import logo from '../assets/logo-petit.webp'
import { AFFICHER_PROVISOIRE } from '../config/affichage'
import { ENTREPRISE, LIEN_TEL } from '../config/entreprise'
import { REALISATIONS } from '../data/realisations'
import { IconeMenu, IconeTelephone } from './Icones'

const LIENS = [
  { ancre: 'prestations', texte: 'Nos prestations' },
  { ancre: 'qui', texte: 'Qui suis-je ?' },
  ...(REALISATIONS.length > 0 || AFFICHER_PROVISOIRE
    ? [{ ancre: 'realisations', texte: 'Nos réalisations' }]
    : []),
  { ancre: 'zone', texte: "Zone d'intervention" },
  { ancre: 'contact', texte: 'Contact' },
]

export function EnTete() {
  const [ouvert, setOuvert] = useState(false)

  return (
    <>
      <p className="hidden bg-oled px-6 py-2.5 text-center text-sm text-[#c9d2e3] md:block">
        Plombier basé à Wissous · Déplacement dans toute l'Île-de-France · Disponible 7 jours sur 7
        sur rendez-vous
      </p>
      <header
        className="sticky top-0 z-40 border-b border-[#22355c] bg-nuit text-white"
        onKeyDown={(e) => e.key === 'Escape' && setOuvert(false)}
      >
        <div className="conteneur flex items-center justify-between gap-4 px-4 py-2.5 md:px-6">
          <a href="/" className="flex min-w-0 items-center gap-3">
            <img src={logo} alt="" width="160" height="146" className="h-12 w-auto" />
            <span className="flex flex-col">
              <span className="font-titre text-base font-black whitespace-nowrap sm:text-lg">
                {ENTREPRISE.nom}
              </span>
              <span className="hidden text-[13px] text-[#afc0dd] sm:block">
                {ENTREPRISE.activite}
              </span>
            </span>
          </a>
          <nav aria-label="Menu principal" className="hidden gap-6 text-[15px] font-medium lg:flex">
            {LIENS.map(({ ancre, texte }) => (
              <a
                key={ancre}
                href={`/#${ancre}`}
                className="py-3 whitespace-nowrap text-[#e6ecf7] hover:text-white hover:underline hover:underline-offset-8"
              >
                {texte}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={LIEN_TEL}
              aria-label={`Appeler le ${ENTREPRISE.telephone}`}
              className="flex min-h-12 min-w-12 items-center justify-center gap-2.5 rounded-lg bg-rouge px-3 font-bold whitespace-nowrap hover:bg-rouge-fonce sm:px-5"
            >
              <IconeTelephone className="size-5" />
              <span className="hidden sm:inline">{ENTREPRISE.telephone}</span>
            </a>
            <button
              type="button"
              aria-expanded={ouvert}
              aria-controls="menu-mobile"
              aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}
              onClick={() => setOuvert(!ouvert)}
              className="flex size-12 cursor-pointer items-center justify-center rounded-lg lg:hidden"
            >
              <IconeMenu ouvert={ouvert} className="size-7" />
            </button>
          </div>
        </div>
        <AnimatePresence>
          {ouvert && (
            <m.nav
              id="menu-mobile"
              aria-label="Menu mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-x-0 top-full border-t border-[#22355c] bg-nuit px-4 pb-4 shadow-xl lg:hidden"
            >
              {LIENS.map(({ ancre, texte }) => (
                <a
                  key={ancre}
                  href={`/#${ancre}`}
                  onClick={() => setOuvert(false)}
                  className="block border-b border-[#22355c] py-4 text-lg font-medium last:border-0"
                >
                  {texte}
                </a>
              ))}
            </m.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
