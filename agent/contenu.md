# Contenu

## Page d'accueil, dans l'ordre

1. **En-tête** : logo, menu, numéro 07 44 93 16 12.
2. **Accueil** : accroche, bouton « Besoin d'un dépannage ? Appelez-nous », bouton de devis, trois
   repères (16 ans, 7j/7 sur rendez-vous, prix annoncé avant travaux).
3. **Dépannage** : fuites, robinetterie, tuyauteries, installations sanitaires.
4. **Prestations** : six cases (dépannage, chauffe-eau électrique, débouchage, plomberie et
   sanitaire, chauffage, demande de devis). Textes dans `src/data/prestations.ts`.
5. **Tarifs transparents**.
6. **Qui suis-je ?**
7. **Réalisations** : photos avant / après. Sans photo « avant », la réalisation est montrée seule.
8. **Zone d'intervention** : carte de l'Île-de-France, puis avis Google.
9. **Contact et devis** : appel, WhatsApp, demande de rappel, formulaire.
10. **Pied de page** : coordonnées, SIRET, mentions légales, confidentialité et cookies.

Pages séparées : `/mentions-legales/` et `/confidentialite/`.

## Formulaires

| Formulaire | Champs obligatoires | Champs facultatifs |
| --- | --- | --- |
| Devis | nom, téléphone, e-mail, commune, prestation, description | 5 photos, 8 Mo chacune |
| Rappel | nom, téléphone, motif | aucun |

- Le site n'annonce « envoyée » que si le serveur a accepté la demande.
- Si l'envoi échoue ou n'est pas configuré, le visiteur garde sa saisie et peut envoyer le message,
  déjà rédigé, par WhatsApp ou par e-mail.

## Photos de chantier

Retouches légères seulement (cadrage, luminosité, couleurs, floutage d'un détail personnel), sans
modifier le travail réalisé. Accord du client nécessaire si le logement est identifiable.
Les paires avant / après sont à faire valider.
