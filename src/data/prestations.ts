export interface Prestation {
  titre: string
  texte: string
  precision?: string
}

export const PRESTATIONS: Prestation[] = [
  {
    titre: 'Dépannage plomberie',
    texte:
      'Fuites, robinetterie, tuyauteries, installations sanitaires et problèmes de plomberie courants.',
  },
  {
    titre: 'Chauffe-eau électrique',
    texte:
      "Installation, remplacement et dépannage de ballons d'eau chaude, intervention sur les composants selon la panne.",
  },
  {
    titre: 'Débouchage',
    texte: "WC, éviers, lavabos, douches, baignoires et canalisations d'évacuation.",
    precision:
      "Selon l'accessibilité et la configuration. Les obstructions importantes nécessitant du matériel de débouchage lourd ne peuvent pas toujours être prises en charge.",
  },
  {
    titre: 'Plomberie et sanitaire',
    texte:
      'Robinetterie, douches, baignoires, WC classiques et suspendus, lavabos et meubles vasques, création et modification de réseaux.',
    // Mention à confirmer (point en suspens du cahier des charges).
    precision: 'Travaux de plomberie uniquement : pas de carrelage, placo, peinture ni maçonnerie.',
  },
  {
    titre: 'Chauffage',
    texte:
      'Installation, remplacement et déplacement de radiateurs, robinets thermostatiques, modification de réseaux, remplacement de chaudières.',
  },
]

export const DEPANNAGES = [
  "Recherche et réparation de fuites d'eau",
  'Réparation de fuites apparentes',
  'Recherche de fuites sur canalisations encastrées*',
  'Dépannage de robinetterie',
  'Réparation et remplacement de tuyauteries',
  'Dépannage des installations sanitaires',
]
