import * as m from 'motion/react-m'
import logo from '../assets/logo.webp'
import { LIEN_TEL } from '../config/entreprise'
import { IconeTelephone } from './Icones'

const REPERES = [
  { valeur: '16 ans', texte: "d'expérience en plomberie" },
  { valeur: '7j/7', texte: 'sur rendez-vous' },
  { valeur: 'Prix', texte: 'annoncé avant travaux' },
]

export function Hero() {
  return (
    <section id="accueil" className="overflow-hidden bg-nuit px-6 pt-10 pb-14 text-white md:py-16">
      <div className="conteneur grid items-center gap-10 lg:grid-cols-[1.45fr_1fr]">
        <div className="flex flex-col gap-6">
          <div aria-hidden="true" className="flex gap-1.5">
            {['bg-bleu-vif', 'bg-white', 'bg-rouge'].map((couleur, i) => (
              <m.span
                key={couleur}
                className={`h-[5px] w-10 origin-left rounded-xs ${couleur}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, delay: 0.15 * i }}
              />
            ))}
          </div>
          <h1 className="text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.08] font-black">
            Votre plombier basé à Wissous et en déplacement dans toute{' '}
            <span className="whitespace-nowrap">l'Île-de-France.</span>
          </h1>
          <p className="text-lg leading-normal text-[#d5deee] md:text-xl">
            Intervention à domicile sur rendez-vous. Dépannage, chauffe-eau, débouchage, sanitaire
            et chauffage pour les particuliers et les professionnels.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={LIEN_TEL}
              className="flex items-center gap-3 rounded-[10px] bg-rouge px-6 py-4 font-titre text-[17px] font-extrabold hover:bg-rouge-fonce md:px-7 md:text-lg"
            >
              <IconeTelephone className="size-[22px] shrink-0" />
              Besoin d'un dépannage ? Appelez-nous
            </a>
            <a
              href="#contact"
              className="flex items-center rounded-[10px] border-2 border-[#6d86b5] px-6 py-4 text-[17px] font-semibold hover:bg-nuit-clair"
            >
              Demander un devis gratuit
            </a>
          </div>
          <dl className="grid max-w-[620px] grid-cols-3 gap-2 pt-2 md:gap-3">
            {REPERES.map(({ valeur, texte }) => (
              <div key={valeur} className="rounded-[10px] bg-nuit-clair p-3 md:px-4">
                <dt className="font-titre text-xl font-black md:text-[26px]">{valeur}</dt>
                <dd className="text-[13px] leading-snug text-[#c3cfe6] md:text-sm">{texte}</dd>
              </div>
            ))}
          </dl>
        </div>
        <m.img
          src={logo}
          alt="Logo Plomberie Le Coq : un coq bleu, blanc, rouge tenant une clé"
          width="510"
          height="466"
          fetchPriority="high"
          className="mx-auto w-full  max-lg:hidden lg:max-w-[460px]"
          initial={{ y: 16, scale: 0.96 }}
          animate={{ y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
    </section>
  )
}
