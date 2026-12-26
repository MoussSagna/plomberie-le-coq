/** Blocs « à compléter » : visibles en développement, masqués sur le site publié. */
export const AFFICHER_PROVISOIRE =
  import.meta.env.DEV && import.meta.env.MODE !== 'test'
    ? true
    : import.meta.env.VITE_AFFICHER_PROVISOIRE === 'true'
