// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { POST } from '../api/demande'

const DEVIS = {
  type: 'devis',
  nom: 'Camille\nTest',
  telephone: '06 12 34 56 78',
  email: 'camille@exemple.fr',
  commune: 'Antony',
  prestation: 'Débouchage',
  description: 'Évier bouché',
}

function requete(champs: Record<string, string>, photos: File[] = [], entetes = {}) {
  const corps = new FormData()
  Object.entries(champs).forEach(([cle, valeur]) => corps.set(cle, valeur))
  photos.forEach((photo) => corps.append('photos', photo))
  return new Request('https://exemple.fr/api/demande', {
    method: 'POST',
    body: corps,
    headers: entetes,
  })
}

const reseau = vi.fn<typeof fetch>()

beforeEach(() => {
  vi.stubGlobal('fetch', reseau)
  vi.stubEnv('RESEND_API_KEY', 're_test')
  vi.spyOn(console, 'log').mockImplementation(() => {})
  vi.spyOn(console, 'error').mockImplementation(() => {})
  reseau.mockReset().mockImplementation(async () => Response.json({ id: 'abc' }))
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

const envoi = (n = 0) => {
  const [adresse, options] = reseau.mock.calls[n]
  return {
    adresse,
    corps: JSON.parse(options!.body as string),
    entetes: new Headers(options!.headers),
  }
}

it('envoie le devis et ses photos à l’entreprise', async () => {
  const photo = new File(['abc'], '../fuite.exe', { type: 'image/jpeg' })
  const reponse = await POST(requete(DEVIS, [photo], { 'sec-fetch-site': 'same-origin' }))
  expect(await reponse.json()).toEqual({ envoye: true })
  const { adresse, corps } = envoi()
  expect(adresse).toBe('https://api.resend.com/emails')
  expect(corps).toMatchObject({
    from: 'Site Plomberie Le Coq <onboarding@resend.dev>',
    to: 'contact.plomberielecoq@gmail.com',
    reply_to: 'camille@exemple.fr',
    subject: 'Demande de devis - Camille Test - Antony',
  })
  expect(corps.text).toContain('Demande : Évier bouché')
  expect(corps.attachments).toEqual([
    expect.objectContaining({ filename: 'photo-1.jpg', content: 'YWJj' }),
  ])
})

it('envoie une demande de rappel sans e-mail', async () => {
  const reponse = await POST(
    requete({ type: 'rappel', nom: 'Test', telephone: '0612345678', motif: 'Fuite' }),
  )
  expect(reponse.status).toBe(200)
  expect(envoi().corps.reply_to).toBeUndefined()
  expect(envoi().corps.text).toContain('Motif : Fuite')
})

it.each([
  ['champs manquants', { type: 'devis' }, []],
  ['texte trop long', { ...DEVIS, description: 'a'.repeat(5001) }, []],
  ['fichier SVG', DEVIS, [new File(['x'], 'a.svg', { type: 'image/svg+xml' })]],
])('refuse : %s', async (_, champs, photos) => {
  expect((await POST(requete(champs, photos))).status).toBe(400)
  expect(reseau).not.toHaveBeenCalled()
})

it('n’envoie rien pour un robot ou un autre site', async () => {
  await POST(requete({ ...DEVIS, site_web: 'spam' }))
  const autre = await POST(requete(DEVIS, [], { 'sec-fetch-site': 'cross-site' }))
  expect(autre.status).toBe(403)
  expect(reseau).not.toHaveBeenCalled()
})

it('signale l’échec quand la clé manque ou que Resend refuse', async () => {
  reseau.mockImplementation(async () =>
    Response.json({ statusCode: 403, name: 'validation_error', message: '' }, { status: 403 }),
  )
  expect((await POST(requete(DEVIS))).status).toBe(502)
  expect(reseau).toHaveBeenCalledTimes(1)
  vi.stubEnv('RESEND_API_KEY', '')
  expect((await POST(requete(DEVIS))).status).toBe(503)
})

it('réessaie une panne passagère avec la même clé d’idempotence', async () => {
  reseau.mockImplementationOnce(async () =>
    Response.json({ statusCode: 500, name: 'internal_server_error', message: '' }, { status: 500 }),
  )
  expect((await POST(requete(DEVIS))).status).toBe(200)
  expect(reseau).toHaveBeenCalledTimes(2)
  const cle = envoi(0).entetes.get('idempotency-key')
  expect(cle).toMatch(/^demande-[0-9a-f]{64}$/)
  expect(envoi(1).entetes.get('idempotency-key')).toBe(cle)
})
