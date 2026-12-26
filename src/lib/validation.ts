// Partagé entre le site et la fonction d'envoi (api/demande.ts) : ne rien importer ici.

export const MAX_PHOTOS = 5
/** Taille d'origine : les photos sont réduites dans le navigateur avant l'envoi. */
export const TAILLE_MAX_PHOTO = 20 * 1024 * 1024

/** Vercel refuse une demande de plus de 4,5 Mo ; le texte prend le reste. */
export const TAILLE_MAX_ENVOI = 4 * 1024 * 1024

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
  if (photos.some((photo) => photo.size > TAILLE_MAX_PHOTO)) return '20 Mo au maximum par photo.'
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

/** Une ligne par champ rempli, dans un ordre fixe. */
export function lignesDemande(champs: Champs): string[] {
  return LIBELLES.filter(([cle]) => champs[cle]?.trim()).map(
    ([cle, libelle]) => `${libelle} : ${champs[cle].trim()}`,
  )
}
