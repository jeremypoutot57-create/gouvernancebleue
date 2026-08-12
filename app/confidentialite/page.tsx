import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Confidentialité",
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <section className="sec--top sec">
      <div className="wrap">
        <Eyebrow piece="LÉGAL">Confidentialité</Eyebrow>
        <h1 style={{ fontSize: "clamp(32px,4vw,52px)", marginBottom: "var(--s5)" }}>Confidentialité</h1>
        <p className="lede muted col" style={{ marginBottom: "var(--s6)" }}>
          Les dossiers traités ici contiennent ce qu&apos;un dirigeant a de plus sensible : ses actes, ses garanties, sa
          situation familiale, ses chiffres réels. La confidentialité n&apos;est pas un argument commercial, c&apos;est
          la condition d&apos;existence du métier.
        </p>

        <div className="col prose-legal">
          <h2>Ce que ce site collecte</h2>
          <p>
            <strong>La Radiographie en douze questions ne collecte rien.</strong> Vos réponses restent dans votre
            navigateur, ne sont transmises à aucun serveur, et disparaissent à la fermeture de l&apos;onglet. Aucune
            adresse n&apos;est demandée pour obtenir le résultat, et aucun compte n&apos;est créé.
          </p>
          <p>
            Ce site ne dépose aucun cookie publicitaire et n&apos;utilise aucun traceur tiers à des fins de ciblage.
          </p>

          <h2>La prise de rendez-vous</h2>
          <p>
            La réservation d&apos;un appel passe par Cal.com. Les informations que vous y saisissez, nom, adresse
            électronique, chiffre d&apos;affaires, et votre réponse à la question ouverte, sont traitées aux seules fins
            d&apos;organiser l&apos;entretien et d&apos;en apprécier la pertinence. Elles ne sont ni revendues, ni cédées,
            ni utilisées à des fins de prospection par un tiers.
          </p>

          <h2>Les pièces que vous nous confiez</h2>
          <p>
            Un engagement de confidentialité écrit est signé <strong>avant tout échange de pièces</strong>. Vos
            documents sont conservés sur des espaces chiffrés hébergés dans l&apos;Union européenne. Ils ne sont
            communiqués à aucun tiers sans votre accord écrit préalable, y compris à vos propres conseils.
          </p>
          <p>
            À l&apos;issue du mandat, le dossier est conservé cinq ans au titre des délais de prescription applicables,
            puis détruit. Vous pouvez en demander la restitution ou la suppression à tout moment.
          </p>

          <h2>Vos droits</h2>
          <p>
            Conformément au Règlement général sur la protection des données, vous disposez d&apos;un droit
            d&apos;accès, de rectification, d&apos;effacement, de limitation, d&apos;opposition et de portabilité sur
            les données vous concernant. Ces droits s&apos;exercent auprès de {site.legal.directeur} à l&apos;adresse{" "}
            <a href={`mailto:${site.contact.email}`} style={{ color: "var(--seal)" }}>
              {site.contact.email}
            </a>
            .
          </p>
          <p>
            Vous pouvez introduire une réclamation auprès de la CNIL, 3 place de Fontenoy, 75007 Paris, www.cnil.fr.
          </p>
        </div>
      </div>
    </section>
  );
}
