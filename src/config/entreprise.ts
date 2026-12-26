/** Informations de l'entreprise. `null` : information pas encore fournie. */
export const ENTREPRISE = {
  nom: 'PLOMBERIE LE COQ',
  activite: 'Plomberie, sanitaire et chauffage',
  telephone: '07 44 93 16 12',
  telephoneInternational: '+33744931612',
  email: 'contact.plomberielecoq@gmail.com',
  siret: '852 170 844 00025',
  statut: 'Entreprise individuelle (EI)',
} as const

interface InformationsLegales {
  /** Nom et prénom de l'entrepreneur, à faire suivre de « EI ». */
  exploitant: string | null
  adresseAdministrative: string | null
  hebergeur: string | null
  assuranceDecennale: string | null
  mediateur: string | null
  /** Durée de conservation des demandes reçues, ex. « 12 mois ». */
  conservationDonnees: string | null
}

export const LEGAL: InformationsLegales = {
  exploitant: null,
  adresseAdministrative: null,
  hebergeur: 'Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis, vercel.com',
  assuranceDecennale: null,
  mediateur: null,
  conservationDonnees: null,
}

/** Lien « laisser un avis » de la fiche Google Business Profile. */
export const LIEN_AVIS_GOOGLE: string | null = null

export const AFFICHER_PROVISOIRE =
  import.meta.env.DEV && import.meta.env.MODE !== 'test'
    ? true
    : import.meta.env.VITE_AFFICHER_PROVISOIRE === 'true'

export const LIEN_TEL = `tel:${ENTREPRISE.telephoneInternational}`
export const LIEN_EMAIL = `mailto:${ENTREPRISE.email}`
export const LIEN_WHATSAPP = `https://wa.me/${ENTREPRISE.telephoneInternational.slice(1)}`
