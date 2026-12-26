import { createHash } from 'node:crypto'
import { Resend } from 'resend'
import { ENTREPRISE } from '../src/config/entreprise.js'
import {
  lignesDemande,
  TAILLE_MAX_ENVOI,
  verifierDevis,
  verifierPhotos,
  verifierRappel,
  type Champs,
} from '../src/lib/validation.js'

const EXPEDITEUR_TEST = 'Site Plomberie Le Coq <onboarding@resend.dev>'
const LONGUEUR_MAX = 5000
const EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/heic': 'heic',
  'image/heif': 'heif',
}
const PAUSES_MS = [500, 1500]

const repondre = (envoye: boolean, status: number) => Response.json({ envoye }, { status })

export async function POST(requete: Request): Promise<Response> {
  // Les navigateurs indiquent d'où vient l'appel : on refuse les autres sites.
  const origine = requete.headers.get('sec-fetch-site')
  if (origine && origine !== 'same-origin') return repondre(false, 403)

  let donnees: FormData
  try {
    donnees = await requete.formData()
  } catch {
    return repondre(false, 400)
  }

  // Champ piège rempli : c'est un robot, on ne lui dit rien.
  if (donnees.get('site_web')) return repondre(true, 200)

  const champs: Champs = {}
  const photos: File[] = []
  for (const [cle, valeur] of donnees) {
    if (typeof valeur === 'string') champs[cle] = valeur
    else if (cle === 'photos' && valeur.size > 0) photos.push(valeur)
  }

  const rappel = champs.type === 'rappel'
  const erreurs = rappel ? verifierRappel(champs) : verifierDevis(champs)
  const invalide =
    Object.keys(erreurs).length > 0 ||
    Object.values(champs).some((valeur) => valeur.length > LONGUEUR_MAX) ||
    verifierPhotos(photos) !== undefined ||
    photos.some((photo) => !(photo.type in EXTENSIONS)) ||
    photos.reduce((total, photo) => total + photo.size, 0) > TAILLE_MAX_ENVOI
  if (invalide) return repondre(false, 400)

  const cle = process.env.RESEND_API_KEY
  if (!cle) {
    console.error('RESEND_API_KEY manque dans les variables Vercel.')
    return repondre(false, 503)
  }

  const objet = [rappel ? 'Demande de rappel' : 'Demande de devis', champs.nom, champs.commune]
    .filter(Boolean)
    .join(' - ')
    .replace(/\s+/g, ' ')
    .slice(0, 150)
  const pieces = await Promise.all(
    photos.map(async (photo, i) => ({
      filename: `photo-${i + 1}.${EXTENSIONS[photo.type]}`,
      content: Buffer.from(await photo.arrayBuffer()),
    })),
  )
  const message = {
    from: process.env.RESEND_EXPEDITEUR || EXPEDITEUR_TEST,
    to: ENTREPRISE.email,
    subject: objet,
    text: [...lignesDemande(champs), '', 'Envoyé depuis le formulaire du site.'].join('\n'),
    attachments: pieces,
    ...(!rappel && { replyTo: champs.email.trim() }),
  }

  // Même contenu, même clé : un double clic ou une reprise n'envoie qu'un seul e-mail.
  const empreinte = createHash('sha256').update(objet).update(message.text)
  pieces.forEach(({ content }) => empreinte.update(content))
  const idempotencyKey = `demande-${empreinte.digest('hex')}`

  const resend = new Resend(cle)
  for (let essai = 0; ; essai++) {
    const { data, error } = await resend.emails.send(message, { idempotencyKey })
    if (data) {
      console.log('Demande envoyée', data.id)
      return repondre(true, 200)
    }
    // Sans code HTTP, l'appel n'a pas abouti (réseau).
    const statut = error.statusCode
    const passager = !statut || statut === 429 || statut >= 500
    if (!passager || essai >= PAUSES_MS.length) {
      console.error('Envoi refusé par Resend', statut, error.name)
      return repondre(false, 502)
    }
    await new Promise((suite) => setTimeout(suite, PAUSES_MS[essai]))
  }
}
