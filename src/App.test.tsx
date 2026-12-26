import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'
import { App } from './App'
import { Realisations } from './components/Realisations'

afterEach(() => {
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

async function remplirDevis() {
  await userEvent.type(screen.getByLabelText('Nom et prénom'), 'Camille Test')
  await userEvent.type(screen.getByLabelText('Téléphone'), '06 12 34 56 78')
  await userEvent.type(screen.getByLabelText('E-mail'), 'camille@exemple.fr')
  await userEvent.type(screen.getByLabelText('Commune'), 'Antony')
  await userEvent.type(screen.getByLabelText(/Description/), 'Fuite sous évier')
}

it('respecte le cahier des charges sur la page d’accueil', () => {
  const { container } = render(<App page="accueil" />)
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    "Votre plombier basé à Wissous et en déplacement dans toute l'Île-de-France.",
  )
  expect(screen.getByRole('link', { name: /Besoin d'un dépannage/ })).toHaveAttribute(
    'href',
    'tel:+33744931612',
  )
  expect(within(container.querySelector('#prestations')!).getAllByRole('article')).toHaveLength(6)
  expect(container).toHaveTextContent('16 ans')
  expect(container).toHaveTextContent('852 170 844 00025')
  expect(container.textContent).not.toMatch(/urgence|24 ?h|dépannage rapide|entretien|10 ans/i)
})

it('masque les réalisations et les avis tant qu’ils sont vides', () => {
  const { container } = render(<App page="accueil" />)
  expect(container.querySelector('#realisations')).toBeNull()
  expect(screen.queryByText('Nos réalisations')).toBeNull()
  expect(screen.queryByText('Avis clients')).toBeNull()
})

it('affiche avant / après seulement quand les deux photos existent', () => {
  render(
    <Realisations
      chantiers={[
        { titre: 'Radiateur', avant: 'a.webp', apres: 'b.webp' },
        { titre: 'WC suspendu', apres: 'c.webp' },
      ]}
    />,
  )
  expect(screen.getAllByRole('img').map((img) => img.getAttribute('alt'))).toEqual([
    'Radiateur, avant les travaux',
    'Radiateur, après les travaux',
    'WC suspendu',
  ])
})

it('ouvre puis ferme le menu mobile', async () => {
  render(<App page="accueil" />)
  await userEvent.click(screen.getByRole('button', { name: 'Ouvrir le menu' }))
  expect(screen.getByRole('navigation', { name: 'Menu mobile' })).toBeInTheDocument()
  await userEvent.keyboard('{Escape}')
  expect(screen.getByRole('button', { name: 'Ouvrir le menu' })).toHaveAttribute(
    'aria-expanded',
    'false',
  )
})

it('signale les erreurs et place le curseur sur la première', async () => {
  render(<App page="accueil" />)
  await userEvent.click(screen.getByRole('button', { name: 'Envoyer ma demande' }))
  expect(screen.getByLabelText('Nom et prénom')).toHaveFocus()
  expect(screen.getByLabelText('Nom et prénom')).toHaveAccessibleDescription('Indiquez votre nom.')
})

it('propose WhatsApp et l’e-mail quand l’envoi en ligne n’est pas configuré', async () => {
  render(<App page="accueil" />)
  await remplirDevis()
  await userEvent.click(screen.getByRole('button', { name: 'Envoyer ma demande' }))
  expect(await screen.findByRole('alert')).toHaveTextContent("n'est pas encore partie")
  const lien = screen.getByRole('link', { name: 'Envoyer par WhatsApp' })
  expect(new URL(lien.getAttribute('href')!).searchParams.get('text')).toContain('Commune : Antony')
  expect(screen.getByLabelText('Commune')).toHaveValue('Antony')
})

it('envoie la demande avec les photos', async () => {
  vi.stubEnv('VITE_FORM_ENDPOINT', 'https://exemple.fr/demandes')
  const appel = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 200 }))
  render(<App page="accueil" />)
  await remplirDevis()
  await userEvent.upload(
    screen.getByLabelText(/Photos/),
    new File(['x'], 'fuite.jpg', { type: 'image/jpeg' }),
  )
  await userEvent.click(screen.getByRole('button', { name: 'Envoyer ma demande' }))
  expect(await screen.findByText('Votre demande est envoyée')).toBeInTheDocument()
  const donnees = appel.mock.calls[0][1]!.body as FormData
  expect(donnees.get('objet')).toBe('Demande de devis')
  expect(donnees.get('photos')).toHaveProperty('name', 'fuite.jpg')
  expect(donnees.has('site_web')).toBe(false)
})

it('passe au formulaire de rappel', async () => {
  render(<App page="accueil" />)
  await userEvent.click(screen.getByRole('button', { name: /Être rappelé/ }))
  expect(screen.getByLabelText('Motif de votre demande')).toBeInTheDocument()
  expect(screen.queryByLabelText('E-mail')).toBeNull()
  expect(screen.getByLabelText('Nom et prénom')).toHaveFocus()
})

it('signale les informations légales manquantes', () => {
  render(<App page="mentions" />)
  expect(screen.getAllByText('à compléter')).toHaveLength(4)
})
