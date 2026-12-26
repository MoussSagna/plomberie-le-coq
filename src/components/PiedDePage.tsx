import { ENTREPRISE, LIEN_EMAIL, LIEN_TEL } from '../config/entreprise'

export function PiedDePage() {
  return (
    <footer className="bg-oled px-6 pt-12 pb-8 text-sm text-[#aeb7c8]">
      <div className="conteneur flex flex-col gap-7">
        <div className="flex flex-wrap justify-between gap-x-12 gap-y-6">
          <div className="flex flex-col gap-1.5">
            <span className="font-titre text-lg font-black text-white">{ENTREPRISE.nom}</span>
            <span>{ENTREPRISE.activite}</span>
            <span>Basé à Wissous · Toute l'Île-de-France · Sur rendez-vous</span>
            <span>
              SIRET : {ENTREPRISE.siret} · {ENTREPRISE.statut}
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            <a href={LIEN_TEL} className="text-lg font-bold text-white">
              {ENTREPRISE.telephone}
            </a>
            <a href={LIEN_EMAIL} className="underline">
              {ENTREPRISE.email}
            </a>
            <span>Appel · SMS · WhatsApp</span>
            <span>7j/7 sur rendez-vous</span>
          </div>
        </div>
        <div aria-hidden="true" className="grid h-1 grid-cols-3">
          <span className="bg-bleu-vif" />
          <span className="bg-white" />
          <span className="bg-rouge" />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <span>© {ENTREPRISE.nom}</span>
          <span className="flex flex-wrap gap-x-5">
            <a href="/mentions-legales/" className="py-2 underline">
              Mentions légales
            </a>
            <a href="/confidentialite/" className="py-2 underline">
              Confidentialité et cookies
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
