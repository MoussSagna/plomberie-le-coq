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
| `scripts/prerender.mjs` | Écrit le contenu dans le HTML construit |

## Choix

- Trois pages HTML et des liens simples, sans routeur : plus léger et meilleur pour Google.
- Ni cookie, ni carte Google, ni police distante : pas de bandeau de consentement. Tout ajout de ce
  type oblige à revoir la page Confidentialité.
- `VITE_FORM_ENDPOINT` reçoit les formulaires en `multipart/form-data`. Aucune clé secrète dans une
  variable `VITE_` : elle serait visible par tous.
- Motion s'utilise avec `m.` (`motion/react-m`), pas `motion.`, pour garder un fichier plus petit.

## Avant chaque commit

`npm run lint`, `npm test` et `npm run build` doivent passer.
