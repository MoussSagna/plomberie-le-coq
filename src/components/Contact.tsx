import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ENTREPRISE, LIEN_EMAIL, LIEN_TEL, LIEN_WHATSAPP } from '../config/entreprise'
import { Formulaire, type TypeDemande } from './Formulaire'
import { IconeMessage, IconeRappel, IconeTelephone } from './Icones'
import { Reveal } from './Reveal'

const STYLE_CARTE =
  'flex w-full cursor-pointer items-center gap-3.5 rounded-xl border border-[#d8dee9] bg-white px-5 py-4 text-left hover:border-bleu'

export function Contact() {
  const [type, setType] = useState<TypeDemande>('devis')
  const zoneFormulaire = useRef<HTMLDivElement>(null)

  function demanderRappel() {
    flushSync(() => setType('rappel'))
    zoneFormulaire.current?.querySelector<HTMLElement>('input[name="nom"]')?.focus()
  }

  return (
    <section id="contact" className="bg-brume px-6 py-16 md:py-20">
      <div className="conteneur grid items-start gap-10 lg:grid-cols-[1fr_1.55fr]">
        <Reveal className="flex flex-col gap-4">
          <p className="surtitre text-bleu">Contact et devis</p>
          <h2 className="text-3xl leading-tight font-extrabold md:text-4xl">
            Organisons votre intervention
          </h2>
          <p className="text-[17px] leading-relaxed text-texte">
            Disponible 7 jours sur 7 sur rendez-vous, selon les disponibilités. Le devis est gratuit.
          </p>
          <a
            href={LIEN_TEL}
            className="flex items-center gap-3.5 rounded-xl bg-rouge px-5 py-4 text-white hover:bg-rouge-fonce"
          >
            <IconeTelephone className="size-[26px] shrink-0" />
            <span className="flex flex-col">
              <span className="text-sm">Appel ou SMS</span>
              <span className="font-titre text-[22px] font-extrabold">{ENTREPRISE.telephone}</span>
            </span>
          </a>
          <a href={LIEN_WHATSAPP} className={STYLE_CARTE}>
            <IconeMessage className="size-6 shrink-0 text-[#128c4a]" />
            <span className="flex flex-col">
              <span className="font-bold">WhatsApp</span>
              <span className="text-sm text-discret">Envoyez un message et des photos</span>
            </span>
          </a>
          <button type="button" onClick={demanderRappel} className={STYLE_CARTE}>
            <IconeRappel className="size-6 shrink-0 text-bleu" />
            <span className="flex flex-col">
              <span className="font-bold">Être rappelé</span>
              <span className="text-sm text-discret">Laissez votre nom, numéro et motif</span>
            </span>
          </button>
          <a href={LIEN_EMAIL} className="py-2 text-[15px] break-words text-texte underline">
            {ENTREPRISE.email}
          </a>
        </Reveal>
        <div ref={zoneFormulaire} className="rounded-2xl bg-white p-5 shadow-xs md:p-8">
          <fieldset className="mb-6 grid grid-cols-2 gap-1 rounded-xl bg-brume p-1">
            <legend className="sr-only">Votre demande</legend>
            {(
              [
                ['devis', 'Demander un devis'],
                ['rappel', 'Être rappelé'],
              ] as const
            ).map(([valeur, texte]) => (
              <label
                key={valeur}
                className="flex min-h-12 cursor-pointer items-center justify-center rounded-lg px-2 text-center font-semibold text-discret has-checked:bg-nuit has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-ciel"
              >
                <input
                  type="radio"
                  name="type-demande"
                  checked={type === valeur}
                  onChange={() => setType(valeur)}
                  className="sr-only"
                />
                {texte}
              </label>
            ))}
          </fieldset>
          <Formulaire key={type} type={type} />
        </div>
      </div>
    </section>
  )
}
