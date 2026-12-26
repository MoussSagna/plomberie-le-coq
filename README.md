# Site Plomberie Le Coq

React, Vite, TypeScript, Tailwind CSS, Motion (nouveau nom de Framer Motion) et Vitest. Node 22.12 ou plus.

```sh
npm install
npm run dev        # développement
npm test           # tests
npm run lint
npm run build      # site prêt à publier dans dist/
npm run preview    # voir la version construite
```

Les spécifications du projet sont dans [`agent/`](agent/README.md).

## Où modifier quoi

| Contenu | Fichier |
| --- | --- |
| Téléphone, e-mail, SIRET, informations légales, lien d'avis Google | `src/config/entreprise.ts` |
| Prestations | `src/data/prestations.ts` |
| Photos de chantier | `src/data/realisations.ts` |
| Avis clients | `src/data/avis.ts` |
| Couleurs et polices | `src/index.css` |

Les réalisations et les avis restent masqués sur le site publié tant que leurs listes sont vides.

## Avant la mise en ligne

- Compléter les valeurs `null` de `src/config/entreprise.ts` (elles s'affichent « à compléter »).
- Renseigner les variables de `.env.example`, surtout `VITE_FORM_ENDPOINT`. Sans elle, le formulaire
  propose d'envoyer la demande par WhatsApp ou par e-mail. Ce service traite des données
  personnelles : l'ajouter à la page Confidentialité.
- Le champ piège du formulaire ne suffit pas contre tous les robots : prévoir aussi un filtre et une
  limite de taille côté serveur.

## Fonctionnement

`npm run build` construit trois pages HTML, puis `scripts/prerender.mjs` y écrit leur contenu pour que
Google lise le texte sans exécuter le JavaScript.
