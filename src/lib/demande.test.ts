import { afterEach, expect, it, vi } from 'vitest'
import { envoyerDemande, liensMessage } from './demande'
import {
  TAILLE_MAX_PHOTO,
  telephoneValide,
  verifierDevis,
  verifierPhotos,
  verifierRappel,
} from './validation'

afterEach(() => vi.restoreAllMocks())

it.each(['07 44 93 16 12', '01.23.45.67.89', '+33 7 44 93 16 12', '0033744931612'])(
  'accepte le numéro %s',
  (numero) => expect(telephoneValide(numero)).toBe(true),
)

it.each(['', '07 44 93', '0044931612', '07 44 93 16 12 9', 'abcdefghij'])(
  'refuse le numéro « %s »',
  (numero) => expect(telephoneValide(numero)).toBe(false),
)

it('signale chaque champ manquant', () => {
  expect(Object.keys(verifierDevis({}))).toEqual([
    'nom',
    'telephone',
    'email',
    'commune',
    'description',
  ])
  expect(Object.keys(verifierRappel({}))).toEqual(['nom', 'telephone', 'motif'])
})

it('limite le nombre, le type et le poids des photos', () => {
  const photo = new File(['x'], 'fuite.jpg', { type: 'image/jpeg' })
  const lourde = new File([new Uint8Array(TAILLE_MAX_PHOTO + 1)], 'a.jpg', { type: 'image/jpeg' })
  expect(verifierPhotos([photo])).toBeUndefined()
  expect(verifierPhotos(Array(6).fill(photo))).toMatch('5 photos')
  expect(verifierPhotos([new File(['x'], 'a.pdf', { type: 'application/pdf' })])).toMatch('images')
  expect(verifierPhotos([lourde])).toMatch('20 Mo')
})

it('prépare un message WhatsApp et un e-mail avec la demande', () => {
  const liens = liensMessage('Demande de devis', { nom: 'Test & Co', description: 'Fuite évier' })
  const whatsapp = new URL(liens.whatsapp)
  expect(whatsapp.pathname).toBe('/33744931612')
  expect(whatsapp.searchParams.get('text')).toContain('Nom : Test & Co\r\nDemande : Fuite évier')
  expect(liens.email).toMatch(/^mailto:contact\.plomberielecoq@gmail\.com\?subject=Demande%20de%20devis&body=/)
})

it("n'annonce un envoi que si le serveur le confirme", async () => {
  const appel = vi.spyOn(globalThis, 'fetch')
  appel.mockResolvedValueOnce(Response.json({ envoye: true }))
  expect(await envoyerDemande(new FormData())).toBe(true)
  appel.mockResolvedValueOnce(new Response('<html>', { status: 200 }))
  expect(await envoyerDemande(new FormData())).toBe(false)
  appel.mockResolvedValueOnce(Response.json({ envoye: false }, { status: 502 }))
  expect(await envoyerDemande(new FormData())).toBe(false)
  appel.mockRejectedValueOnce(new TypeError('hors ligne'))
  expect(await envoyerDemande(new FormData())).toBe(false)
})
