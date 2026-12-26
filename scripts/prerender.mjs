// Écrit le contenu des pages dans le HTML construit : Google et les visiteurs
// voient le texte sans attendre le JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { loadEnv } from 'vite'
import { donneesStructurees, rendre } from '../dist-ssr/entry-server.js'

const env = loadEnv('production', process.cwd(), '')
// Sur Vercel, l'adresse de production est connue pendant la construction.
const adresseVercel =
  env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
const siteUrl = (env.SITE_URL || adresseVercel)?.replace(/\/$/, '')
const pages = [
  { page: 'accueil', chemin: '/' },
  { page: 'mentions', chemin: '/mentions-legales/' },
  { page: 'confidentialite', chemin: '/confidentialite/' },
]

for (const { page, chemin } of pages) {
  const fichier = `dist${chemin}index.html`
  const html = await readFile(fichier, 'utf8')
  const entete = []
  if (page === 'accueil') {
    entete.push(
      `<script type="application/ld+json">${JSON.stringify(donneesStructurees(siteUrl)).replaceAll('<', '\\u003c')}</script>`,
      '<meta property="og:type" content="website" />',
      '<meta property="og:locale" content="fr_FR" />',
      '<meta property="og:title" content="Plomberie Le Coq, plombier en Île-de-France" />',
      '<meta property="og:description" content="Dépannage, chauffe-eau, débouchage, sanitaire et chauffage. 7j/7 sur rendez-vous, devis gratuit." />',
    )
    if (siteUrl) entete.push(`<meta property="og:image" content="${siteUrl}/partage.jpg" />`)
  }
  if (siteUrl) entete.push(`<link rel="canonical" href="${siteUrl}${chemin}" />`)
  await writeFile(
    fichier,
    html.replace('<!--entete-->', () => entete.join('\n    ')).replace('<!--app-->', () => rendre(page)),
  )
}

if (siteUrl) {
  const urls = pages.map(({ chemin }) => `<url><loc>${siteUrl}${chemin}</loc></url>`).join('')
  await writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
  )
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`)
}
await rm('dist-ssr', { recursive: true })
