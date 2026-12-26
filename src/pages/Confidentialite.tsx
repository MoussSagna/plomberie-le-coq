import { ACompleter, PageTexte } from '../components/PageTexte'
import { ENTREPRISE, LEGAL, LIEN_EMAIL } from '../config/entreprise'

export function Confidentialite() {
  return (
    <PageTexte titre="Confidentialité et cookies">
      <h2>Données recueillies</h2>
      <p>
        Les formulaires demandent les informations utiles pour vous répondre : nom, téléphone,
        e-mail, commune, description de votre besoin et, si vous le souhaitez, des photos.
      </p>
      <h2>Utilisation</h2>
      <p>
        {ENTREPRISE.nom} utilise ces informations uniquement pour répondre à votre demande, établir
        un devis et organiser l'intervention. Elles ne sont pas vendues.
      </p>
      <h2>Transmission</h2>
      <p>
        Votre demande est traitée par Vercel (hébergement du site) et Resend (envoi de l'e-mail),
        puis reçue dans la messagerie Gmail de l'entreprise. Ces prestataires sont américains et
        vos données peuvent être traitées aux États-Unis.
      </p>
      <h2>Durée de conservation</h2>
      <p>
        <ACompleter valeur={LEGAL.conservationDonnees} />
      </p>
      <h2>Vos droits</h2>
      <p>
        Vous pouvez demander à consulter, corriger ou supprimer vos données en écrivant à{' '}
        <a href={LIEN_EMAIL}>{ENTREPRISE.email}</a>. Vous pouvez aussi adresser une réclamation à la{' '}
        <a href="https://www.cnil.fr">CNIL</a>.
      </p>
      <h2>Cookies</h2>
      <p>Ce site ne dépose aucun cookie et n'utilise pas d'outil de mesure d'audience.</p>
      <h2>WhatsApp</h2>
      <p>
        Le bouton WhatsApp ouvre un service externe, qui applique ses propres règles de
        confidentialité.
      </p>
    </PageTexte>
  )
}
