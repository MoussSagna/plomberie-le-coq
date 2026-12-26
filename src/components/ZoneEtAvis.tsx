import { AFFICHER_PROVISOIRE } from '../config/affichage'
import { LIEN_AVIS_GOOGLE } from '../config/entreprise'
import { AVIS } from '../data/avis'
import { CarteIdf } from './CarteIdf'
import { Provisoire } from './Provisoire'
import { Reveal } from './Reveal'

function AvisClients() {
  return (
    <Reveal className="flex flex-col gap-4">
      <p className="surtitre text-ciel">Avis clients</p>
      <h2 className="text-3xl leading-tight font-extrabold md:text-[34px]">
        Ils nous ont fait confiance
      </h2>
      {AVIS.length === 0 && AFFICHER_PROVISOIRE && (
        <Provisoire>
          Les avis de la fiche Google apparaîtront ici. Cette partie reste masquée sur le site
          publié tant que la fiche n'est pas reliée.
        </Provisoire>
      )}
      {AVIS.map(({ auteur, texte, note }) => (
        <figure key={auteur + texte} className="rounded-[14px] bg-white p-6 text-encre">
          <div role="img" aria-label={`${note} sur 5`} className="text-lg tracking-widest text-amber-600">
            {'★'.repeat(note)}
          </div>
          <blockquote className="py-2 text-[15px] leading-relaxed text-texte">{texte}</blockquote>
          <figcaption className="text-sm font-semibold">{auteur}</figcaption>
        </figure>
      ))}
      {LIEN_AVIS_GOOGLE && (
        <a
          href={LIEN_AVIS_GOOGLE}
          className="self-start rounded-lg bg-white px-6 py-3.5 font-bold text-nuit"
        >
          Laisser un avis sur Google
        </a>
      )}
    </Reveal>
  )
}

export function ZoneEtAvis() {
  const avecAvis = AVIS.length > 0 || LIEN_AVIS_GOOGLE !== null || AFFICHER_PROVISOIRE

  return (
    <section id="zone" className="bg-nuit px-6 py-16 text-white md:py-20">
      <div className="conteneur flex flex-col gap-16">
        <Reveal className="grid items-center gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <p className="surtitre text-ciel">Zone d'intervention</p>
            <h2 className="text-3xl leading-tight font-extrabold md:text-[34px]">
              Basé à Wissous, en déplacement dans toute l'Île-de-France
            </h2>
            <p className="text-[17px] leading-relaxed text-[#c3cfe6]">
              Intervention à domicile sur rendez-vous, pour les particuliers et les professionnels.
            </p>
          </div>
          <div className="flex justify-center">
            <CarteIdf />
          </div>
        </Reveal>
        {avecAvis && <AvisClients />}
      </div>
    </section>
  )
}
