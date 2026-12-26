import { ENTREPRISE, LIEN_EMAIL, LIEN_WHATSAPP } from '../config/entreprise'
import { lignesDemande, type Champs } from './validation'

/** Reprend la demande dans un message WhatsApp et un e-mail prêts à envoyer. */
export function liensMessage(objet: string, champs: Champs) {
  const texte = encodeURIComponent([`Bonjour ${ENTREPRISE.nom},`, objet, '', ...lignesDemande(champs)].join('\r\n'))
  return {
    whatsapp: `${LIEN_WHATSAPP}?text=${texte}`,
    email: `${LIEN_EMAIL}?subject=${encodeURIComponent(objet)}&body=${texte}`,
  }
}

/** Vrai seulement si le serveur confirme que l'e-mail est parti. */
export async function envoyerDemande(donnees: FormData): Promise<boolean> {
  try {
    const reponse = await fetch('/api/demande', { method: 'POST', body: donnees })
    return reponse.ok && (await reponse.json()).envoye === true
  } catch {
    return false
  }
}
