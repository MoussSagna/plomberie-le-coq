# Technique

React, Vite, TypeScript, Tailwind CSS 4, Motion (nouveau nom de Framer Motion), Vitest et Testing
Library. TypeScript reste en 6.0 tant que typescript-eslint n'accepte pas la version 7.

## Organisation

| Dossier | Rôle |
| --- | --- |
| `src/config` | Informations de l'entreprise, `null` quand elles manquent |
| `src/data` | Prestations, réalisations, avis, carte |
| `src/components` | Sections et éléments de la page |
| `src/pages` | Accueil, mentions légales, confidentialité |
| `src/lib` | Vérification et envoi des formulaires, données pour Google |
| `api` | Envoi des demandes par e-mail |
| `scripts/prerender.mjs` | Écrit le contenu dans le HTML construit |

## Choix

- Trois pages HTML et des liens simples, sans routeur : plus léger et meilleur pour Google.
- Ni cookie, ni carte Google, ni police distante : pas de bandeau de consentement. Tout ajout de ce
  type oblige à revoir la page Confidentialité.
- `api/demande.ts` (fonction Vercel) reçoit les formulaires et envoie un e-mail à l'entreprise avec
  Resend. Le client peut être joint en répondant à l'e-mail.
- `RESEND_API_KEY` vit seulement dans Vercel. Aucune clé secrète dans une variable `VITE_` ni dans le
  dépôt, qui est public.
- Sans nom de domaine, l'expéditeur est l'adresse de test de Resend : elle n'écrit qu'à l'adresse du
  compte Resend, qui doit donc être celle de l'entreprise.
- Vercel limite une demande à 4,5 Mo : `src/lib/photos.ts` réduit les photos avant l'envoi.
- `src/lib/validation.ts` sert au site et à la fonction. Les imports depuis `api/` finissent en `.js`.
- Motion s'utilise avec `m.` (`motion/react-m`), pas `motion.`, pour garder un fichier plus petit.

## Avant chaque commit

`npm run lint`, `npm test` et `npm run build` doivent passer.
