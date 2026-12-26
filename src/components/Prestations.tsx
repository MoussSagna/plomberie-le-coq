import type { ReactNode } from 'react'
import { PRESTATIONS } from '../data/prestations'
import { Reveal } from './Reveal'

// Le blanc a un fin liseré gris, sinon il disparaît sur la case blanche.
const TRAITS = ['bg-drapeau-bleu', 'border-b border-trait bg-white', 'bg-drapeau-rouge']

function Case({ index, titre, children }: { index: number; titre: string; children: ReactNode }) {
  return (
    <Reveal delai={(index % 3) * 0.08} className="h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-[14px] border border-trait bg-white">
        <div aria-hidden="true" className={`h-1.5 ${TRAITS[index % 3]}`} />
        <div className="flex flex-1 flex-col gap-3 p-7">
          <h3 className="text-[21px] font-extrabold">{titre}</h3>
          {children}
        </div>
      </article>
    </Reveal>
  )
}

export function Prestations() {
  return (
    <section id="prestations" className="bg-brume px-6 py-16 md:py-20">
      <div className="conteneur flex flex-col gap-10">
        <Reveal className="flex max-w-[720px] flex-col gap-3">
          <p className="surtitre text-bleu">Nos prestations</p>
          <h2 className="text-3xl leading-tight font-extrabold md:text-[38px]">
            Plomberie, sanitaire et chauffage
          </h2>
          <p className="text-[17px] leading-relaxed text-texte">
            Des travaux de plomberie soignés, pour les particuliers, commerces, bureaux, agences
            immobilières et syndics.
          </p>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {PRESTATIONS.map(({ titre, texte, precision }, index) => (
            <Case key={titre} index={index} titre={titre}>
              <p className="text-[15px] leading-relaxed text-texte">{texte}</p>
              {precision && <p className="text-[13px] leading-normal text-discret">{precision}</p>}
            </Case>
          ))}
          <Case index={PRESTATIONS.length} titre="Un projet, une question ?">
            <p className="text-[15px] leading-relaxed text-texte">
              Décrivez votre besoin et joignez des photos pour recevoir une estimation.
            </p>
            <a
              href="#contact"
              className="mt-auto self-start rounded-lg bg-drapeau-bleu px-5 py-3 font-bold text-white hover:bg-nuit"
            >
              Demander un devis gratuit
            </a>
          </Case>
        </div>
      </div>
    </section>
  )
}
