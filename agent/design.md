# Design

Référence : la [maquette](https://claude.ai/artifact/3ZcmRGvYEVLbMphdGGqLYx) (accès privé).
Image voulue : sérieuse, moderne, rassurante, simple. Le site reste léger, sans effet inutile.

## Couleurs (définies dans `src/index.css`)

| Usage | Valeur |
| --- | --- |
| Fond du logo, en-tête, accueil | `#0F1E3B` |
| Noir OLED : dépannage, « Qui suis-je ? », pied de page | `#050608` |
| Boutons d'appel | `#E2231A` |
| Bleu des titres de section | `#1A5FD0` |
| Traits des cases : bleu, blanc, rouge | `#000091`, `#FFFFFF`, `#E1000F` |

- Le rouge vif est réservé aux appels et au drapeau.
- Cases des prestations : fond blanc, un seul trait en haut, dans l'ordre bleu, blanc, rouge sur
  chaque rangée. Le trait blanc a un fin liseré gris pour rester visible.
- Titres en Montserrat, texte en Inter. Les polices sont hébergées avec le site.

## Téléphone

- Menu repliable, et barre fixe en bas avec « Appeler » et « WhatsApp ».
- Zones tactiles d'au moins 44 px pour les boutons.

## Animations

Courtes et discrètes : glissement à l'arrivée d'un bloc, menu mobile, traits du drapeau. Le texte
n'est jamais caché en attendant une animation, et le réglage « réduire les animations » est respecté.
