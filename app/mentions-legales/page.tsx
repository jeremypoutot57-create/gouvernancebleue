import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  robots: { index: false, follow: true },
};

export default function Page() {
  const m = site.legal.mediateur;
  return (
    <section className="sec--top sec">
      <div className="wrap">
        <Eyebrow piece="LÉGAL">Mentions légales</Eyebrow>
        <h1 style={{ fontSize: "clamp(32px,4vw,52px)", marginBottom: "var(--s6)" }}>Mentions légales</h1>

        <div className="col prose-legal">
          <h2>Éditeur du site</h2>
          <p>
            {site.name}, {site.legal.forme}
            {!site.legal.capital.startsWith("[LOCK") && ` au capital de ${site.legal.capital}`}.
            <br />
            Siège social : {site.legal.adresse}.
            <br />
            SIREN {site.legal.siren} · {site.legal.rcs}.
            <br />
            Directeur de la publication : {site.legal.directeur}.
            <br />
            Téléphone : {site.contact.tel} · Courriel : {site.contact.email}.
          </p>

          <h2>Activité et registre</h2>
          <p>
            {site.name} est immatriculée à l&apos;ORIAS sous le numéro {site.legal.orias} au titre de ses activités
            réglementées d&apos;intermédiation. Le registre est consultable sur www.orias.fr.
          </p>
          <p>
            Les mandats de gouvernance, la Radiographie Stratégique et les interventions de Cellule présentés sur ce
            site sont des <strong>prestations de conseil en stratégie</strong>. Elles ne constituent ni une consultation
            juridique, ni un acte de représentation, ni une prestation d&apos;expertise comptable. Aucune garantie de
            résultat n&apos;est donnée ni suggérée.
          </p>

          <h2>Assurance de responsabilité civile professionnelle</h2>
          <p>{site.legal.assureur}</p>

          <h2>Hébergement</h2>
          <p>{site.legal.hebergeur}</p>

          <h2>Médiation de la consommation</h2>
          <p>
            Conformément aux articles L.611-1 et suivants du Code de la consommation, le client consommateur peut
            recourir gratuitement au médiateur de la consommation dont relève {site.name}, après avoir tenté de
            résoudre le litige directement auprès du cabinet par une réclamation écrite.
          </p>
          <p>
            {m.nom}
            <br />
            {m.adresse}
            <br />
            <a href={m.site} target="_blank" rel="noopener" style={{ color: "var(--seal)" }}>
              {m.site}
            </a>{" "}
            · {m.email}
          </p>

          <h2>Propriété intellectuelle</h2>
          <p>
            L&apos;ensemble des contenus de ce site, textes, méthodes, grilles d&apos;analyse et extraits de dossiers,
            est la propriété exclusive de {site.name}. Toute reproduction sans autorisation écrite est interdite.
          </p>

          <h2>Extraits de dossiers</h2>
          <p>
            Les six extraits publiés sur ce site sont des <strong>trames réelles de livrables comportant des données
            d&apos;illustration</strong>. Tout élément nominatif ou chiffré permettant d&apos;identifier une personne ou
            une entreprise a été caviardé ou remplacé. Aucun client n&apos;est identifiable.
          </p>
        </div>
      </div>
    </section>
  );
}
