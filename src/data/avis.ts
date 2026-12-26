export interface Avis {
  auteur: string
  texte: string
  /** Note sur 5. */
  note: number
}

/** Vrais avis de la fiche Google uniquement. Liste vide : aucun avis n'est affiché. */
export const AVIS: Avis[] = []
