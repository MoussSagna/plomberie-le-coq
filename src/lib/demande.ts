import { ENTREPRISE, LIEN_EMAIL, LIEN_WHATSAPP } from '../config/entreprise'

export const MAX_PHOTOS = 5
export const TAILLE_MAX_PHOTO = 8 * 1024 * 1024

export type Champs = Record<string, string>
export type Erreurs = Record<string, string>

const NUMERO = /^(?:0|(?:\+|00)33(?:\(0\))?0?)[1-9]\d{8}$/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function telephoneValide(valeur: string): boolean {
  return NUMERO.test(valeur.replace(/[\s.-]/g, ''))
}

function verifierIdentite(champs: Champs): Erreurs {
  const erreurs: Erreurs = {}
  if (!champs.nom?.trim()) erreurs.nom = 'Indiquez votre nom.'
  if (!telephoneValide(champs.telephone ?? ''))
    erreurs.telephone = 'Indiquez un numéro français à 10 chiffres.'
  return erreurs
}

export function verifierDevis(champs: Champs): Erreurs {
  const erreurs = verifierIdentite(champs)
  if (!EMAIL.test(champs.email?.trim() ?? '')) erreurs.email = 'Indiquez une adresse e-mail valide.'
  if (!champs.commune?.trim()) erreurs.commune = 'Indiquez votre commune.'
  if (!champs.description?.trim()) erreurs.description = 'Décrivez votre besoin en quelques mots.'
  return erreurs
}

export function verifierRappel(champs: Champs): Erreurs {
  const erreurs = verifierIdentite(champs)
  if (!champs.motif?.trim()) erreurs.motif = 'Indiquez le motif de votre demande.'
  return erreurs
}

export function verifierPhotos(photos: File[]): string | undefined {
  if (photos.length > MAX_PHOTOS) return `${MAX_PHOTOS} photos au maximum.`
  if (photos.some((photo) => !photo.type.startsWith('image/')))
    return 'Seules les images sont acceptées.'
  if (photos.some((photo) => photo.size > TAILLE_MAX_PHOTO)) return '8 Mo au maximum par photo.'
}

const LIBELLES: [cle: string, libelle: string][] = [
  ['nom', 'Nom'],
  ['telephone', 'Téléphone'],
  ['email', 'E-mail'],
  ['commune', 'Commune'],
  ['prestation', 'Prestation'],
  ['description', 'Demande'],
  ['motif', 'Motif'],
]

/** Reprend la demande dans un message WhatsApp et un e-mail prêts à envoyer. */
export function liensMessage(objet: string, champs: Champs) {
  const lignes = LIBELLES.filter(([cle]) => champs[cle]?.trim()).map(
    ([cle, libelle]) => `${libelle} : ${champs[cle].trim()}`,
  )
  const texte = encodeURIComponent([`Bonjour ${ENTREPRISE.nom},`, objet, '', ...lignes].join('\r\n'))
  return {
    whatsapp: `${LIEN_WHATSAPP}?text=${texte}`,
    email: `${LIEN_EMAIL}?subject=${encodeURIComponent(objet)}&body=${texte}`,
  }
}

export type Resultat = 'envoye' | 'erreur' | 'non-configure'

export async function envoyerDemande(
  donnees: FormData,
  adresse: string | undefined = import.meta.env.VITE_FORM_ENDPOINT,
): Promise<Resultat> {
  if (!adresse) return 'non-configure'
  try {
    const reponse = await fetch(adresse, {
      method: 'POST',
      body: donnees,
      headers: { Accept: 'application/json' },
    })
    return reponse.ok ? 'envoye' : 'erreur'
  } catch {
    return 'erreur'
  }
}
