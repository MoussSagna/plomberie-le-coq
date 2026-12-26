import { ENTREPRISE } from '../config/entreprise'
import { PRESTATIONS } from '../data/prestations'

/** Fiche schema.org lue par Google. Pas d'adresse : il n'y a pas de local à Wissous. */
export function donneesStructurees(siteUrl?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Plumber',
    name: 'Plomberie Le Coq',
    description: "Plombier basé à Wissous, en déplacement dans toute l'Île-de-France.",
    telephone: ENTREPRISE.telephoneInternational,
    email: ENTREPRISE.email,
    foundingDate: '2019',
    areaServed: { '@type': 'AdministrativeArea', name: 'Île-de-France' },
    makesOffer: PRESTATIONS.map(({ titre, texte }) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: titre, description: texte },
    })),
    ...(siteUrl && { url: `${siteUrl}/`, image: `${siteUrl}/partage.jpg` }),
  }
}
