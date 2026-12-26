export interface Realisation {
  titre: string
  apres: string
  /** Sans photo « avant », la réalisation est présentée seule. */
  avant?: string
}

/**
 * Chantiers à afficher. Importer les photos depuis src/assets, par exemple :
 *   import ballonApres from '../assets/chantiers/ballon-apres.webp'
 * Tant que la liste est vide, la section n'apparaît pas sur le site publié.
 */
export const REALISATIONS: Realisation[] = []
