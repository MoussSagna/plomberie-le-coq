import { useId, useRef, useState, type ReactNode, type SubmitEvent } from 'react'
import { ENTREPRISE, LIEN_TEL } from '../config/entreprise'
import { PRESTATIONS } from '../data/prestations'
import { envoyerDemande, liensMessage } from '../lib/demande'
import { reduirePhotos } from '../lib/photos'
import {
  TAILLE_MAX_ENVOI,
  verifierDevis,
  verifierPhotos,
  verifierRappel,
  type Champs,
  type Erreurs,
} from '../lib/validation'
import { IconePhoto } from './Icones'

export type TypeDemande = 'devis' | 'rappel'

const TEXTES = {
  devis: { objet: 'Demande de devis', bouton: 'Envoyer ma demande' },
  rappel: { objet: 'Demande de rappel', bouton: 'Demander à être rappelé' },
}

interface AttributsChamp {
  id: string
  name: string
  className: string
  'aria-invalid': boolean
  'aria-describedby': string | undefined
}

interface PropsChamp {
  nom: string
  libelle: string
  erreur?: string
  large?: boolean
  children: (attributs: AttributsChamp) => ReactNode
}

function Champ({ nom, libelle, erreur, large, children }: PropsChamp) {
  const id = useId()
  return (
    <div className={`flex flex-col gap-1.5 text-sm font-semibold ${large ? 'sm:col-span-2' : ''}`}>
      <label htmlFor={id}>{libelle}</label>
      {children({
        id,
        name: nom,
        className: 'champ',
        'aria-invalid': Boolean(erreur),
        'aria-describedby': erreur && `${id}-erreur`,
      })}
      {erreur && (
        <p id={`${id}-erreur`} className="font-medium text-rouge-fonce">
          {erreur}
        </p>
      )}
    </div>
  )
}

function lireChamps(donnees: FormData): Champs {
  return Object.fromEntries(
    [...donnees].filter((entree): entree is [string, string] => typeof entree[1] === 'string'),
  )
}

/** Le formulaire disparaît après l'envoi : sur téléphone, la confirmation serait hors de vue. */
function ramenerALEcran(element: HTMLElement | null) {
  element?.scrollIntoView?.({ block: 'center' })
}

export function Formulaire({ type }: { type: TypeDemande }) {
  const [erreurs, setErreurs] = useState<Erreurs>({})
  const [photos, setPhotos] = useState<File[]>([])
  const [envoiEnCours, setEnvoiEnCours] = useState(false)
  const [resultat, setResultat] = useState<'envoye' | 'erreur'>()
  const [champs, setChamps] = useState<Champs>({})
  const formulaire = useRef<HTMLFormElement>(null)
  const { objet, bouton } = TEXTES[type]

  async function soumettre(evenement: SubmitEvent<HTMLFormElement>) {
    evenement.preventDefault()
    setResultat(undefined)
    const donnees = new FormData(evenement.currentTarget)
    // Champ piège, invisible pour les visiteurs : seuls les robots le remplissent.
    const piege = donnees.get('site_web')
    donnees.delete('site_web')

    const valeurs = lireChamps(donnees)
    const trouvees = type === 'devis' ? verifierDevis(valeurs) : verifierRappel(valeurs)
    const erreurPhotos = verifierPhotos(photos)
    if (erreurPhotos) trouvees.photos = erreurPhotos
    setErreurs(trouvees)
    const premiere = Object.keys(trouvees)[0]
    if (premiere) {
      formulaire.current?.querySelector<HTMLElement>(`[name="${premiere}"]`)?.focus()
      return
    }
    if (piege) return

    setChamps(valeurs)
    setEnvoiEnCours(true)
    const reduites = await reduirePhotos(photos)
    if (reduites.reduce((total, photo) => total + photo.size, 0) > TAILLE_MAX_ENVOI) {
      setErreurs({ photos: 'Ces photos sont trop lourdes ensemble. Retirez-en une ou deux.' })
      setEnvoiEnCours(false)
      return
    }
    donnees.set('type', type)
    donnees.delete('photos')
    reduites.forEach((photo) => donnees.append('photos', photo))
    setResultat((await envoyerDemande(donnees)) ? 'envoye' : 'erreur')
    setEnvoiEnCours(false)
  }

  if (resultat === 'envoye') {
    return (
      <div role="status" ref={ramenerALEcran} className="flex flex-col gap-3 py-8 text-center">
        <p className="font-titre text-2xl font-extrabold">Votre demande est envoyée</p>
        <p className="text-texte">
          Merci. {ENTREPRISE.nom} vous recontactera dès que possible, selon ses disponibilités.
        </p>
      </div>
    )
  }

  const liens = liensMessage(objet, champs)

  return (
    <form ref={formulaire} onSubmit={soumettre} noValidate className="grid gap-4 sm:grid-cols-2">
      <Champ nom="nom" libelle="Nom et prénom" erreur={erreurs.nom}>
        {(attributs) => <input {...attributs} required autoComplete="name" />}
      </Champ>
      <Champ nom="telephone" libelle="Téléphone" erreur={erreurs.telephone}>
        {(attributs) => <input {...attributs} type="tel" required autoComplete="tel" />}
      </Champ>

      {type === 'rappel' ? (
        <Champ nom="motif" libelle="Motif de votre demande" erreur={erreurs.motif} large>
          {(attributs) => <textarea {...attributs} required rows={3} />}
        </Champ>
      ) : (
        <>
          <Champ nom="email" libelle="E-mail" erreur={erreurs.email}>
            {(attributs) => <input {...attributs} type="email" required autoComplete="email" />}
          </Champ>
          <Champ nom="commune" libelle="Commune" erreur={erreurs.commune}>
            {(attributs) => <input {...attributs} required autoComplete="address-level2" />}
          </Champ>
          <Champ nom="prestation" libelle="Type de prestation" large>
            {(attributs) => (
              <select {...attributs}>
                {PRESTATIONS.map(({ titre }) => (
                  <option key={titre}>{titre}</option>
                ))}
                <option>Autre demande</option>
              </select>
            )}
          </Champ>
          <Champ
            nom="description"
            libelle="Description du problème ou de la demande"
            erreur={erreurs.description}
            large
          >
            {(attributs) => <textarea {...attributs} required rows={4} />}
          </Champ>
          <Champ
            nom="photos"
            libelle="Photos (facultatif, 5 au maximum)"
            erreur={erreurs.photos}
            large
          >
            {(attributs) => (
              <div className="flex items-center gap-3 rounded-[10px] border-2 border-dashed border-[#c9d1de] p-4 font-normal">
                <IconePhoto className="size-6 shrink-0 text-bleu" />
                <input
                  {...attributs}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => {
                    const choisies = [...(e.target.files ?? [])]
                    const erreur = verifierPhotos(choisies)
                    setPhotos(choisies)
                    setErreurs((actuelles) => {
                      const { photos: ancienne, ...autres } = actuelles
                      if (erreur) return { ...autres, photos: erreur }
                      return ancienne ? autres : actuelles
                    })
                  }}
                  className="w-full min-w-0 text-sm file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-brume file:px-4 file:py-2.5 file:font-semibold"
                />
              </div>
            )}
          </Champ>
          <p className="text-[13px] leading-normal text-discret sm:col-span-2">
            Les estimations réalisées à distance, notamment à partir de photos ou d'une description,
            restent indicatives et sont données sous réserve de vérification sur place. Si la
            situation réelle ou la configuration de l'installation est différente de celle présentée
            initialement, le devis pourra être réévalué et devra être validé par le client avant le
            début des travaux.
          </p>
        </>
      )}

      <div aria-hidden="true" className="hidden">
        <input name="site_web" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={envoiEnCours}
        className="cursor-pointer rounded-[10px] bg-nuit p-4 font-titre text-[17px] font-extrabold text-white hover:bg-nuit-clair disabled:opacity-60 sm:col-span-2"
      >
        {envoiEnCours ? 'Envoi en cours…' : bouton}
      </button>

      {resultat === 'erreur' && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-xl border border-bleu bg-[#eef4ff] p-5 sm:col-span-2"
        >
          <p>
            <strong>Votre demande n'est pas encore partie.</strong> L'envoi n'a pas fonctionné.
            Envoyez-la en un geste par WhatsApp ou par e-mail : le message est déjà rédigé.
            {photos.length > 0 && ' Pensez à y joindre vos photos.'}
          </p>
          <div className="flex flex-wrap gap-2 font-bold">
            <a href={liens.whatsapp} className="rounded-lg bg-[#0f7a40] px-5 py-3 text-white">
              Envoyer par WhatsApp
            </a>
            <a href={liens.email} className="rounded-lg bg-nuit px-5 py-3 text-white">
              Envoyer par e-mail
            </a>
            <a href={LIEN_TEL} className="px-3 py-3 underline">
              Appeler le {ENTREPRISE.telephone}
            </a>
          </div>
        </div>
      )}

      <p className="text-[13px] text-discret sm:col-span-2">
        Vos informations servent uniquement à répondre à votre demande.{' '}
        <a href="/confidentialite/" className="underline">
          En savoir plus
        </a>
      </p>
    </form>
  )
}
