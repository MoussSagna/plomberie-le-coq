import { ACompleter, PageTexte } from '../components/PageTexte'
import { ENTREPRISE, LEGAL, LIEN_EMAIL, LIEN_TEL } from '../config/entreprise'

export function MentionsLegales() {
  return (
    <PageTexte titre="Mentions légales">
      <h2>Éditeur du site</h2>
      <p>
        {ENTREPRISE.nom}, {ENTREPRISE.statut.toLowerCase().replace('(ei)', '(EI)')}
        <br />
        Entrepreneur et responsable de la publication : <ACompleter valeur={LEGAL.exploitant} />
        <br />
        SIRET : {ENTREPRISE.siret}
        <br />
        Adresse administrative : <ACompleter valeur={LEGAL.adresseAdministrative} />
        <br />
        Téléphone : <a href={LIEN_TEL}>{ENTREPRISE.telephone}</a>
        <br />
        E-mail : <a href={LIEN_EMAIL}>{ENTREPRISE.email}</a>
      </p>
      <h2>Hébergeur</h2>
      <p>
        <ACompleter valeur={LEGAL.hebergeur} />
      </p>
      <h2>Assurance professionnelle</h2>
      <p>
        Assureur, coordonnées et zone couverte : <ACompleter valeur={LEGAL.assuranceDecennale} />
      </p>
      <h2>Médiateur de la consommation</h2>
      <p>
        En cas de litige non résolu avec l'entreprise, un client particulier peut saisir
        gratuitement le médiateur de la consommation : <ACompleter valeur={LEGAL.mediateur} />
      </p>
      <h2>Crédits</h2>
      <p>Carte : données IGN et INSEE, via le projet France GeoJSON.</p>
    </PageTexte>
  )
}
