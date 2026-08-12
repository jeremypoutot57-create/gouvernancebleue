import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow, Rail, Stamp, Appel } from "@/components/ui";
import { dossiers } from "@/content/dossiers";

export const metadata: Metadata = {
  title: "Six dossiers",
  description:
    "Conflit d'associés, caution non bornée, contrôle URSSAF, départ d'un homme-clé, divorce, disparition. Six extraits de dossiers caviardés, et ce qu'ils avaient en commun.",
};

export default function Page() {
  return (
    <>
      <section className="sec--top sec has-rail">
        <div className="wrap">
          <Rail><b>n.b.</b> aucun de ces six dirigeants n&apos;avait vu venir sa situation. Tous les six auraient pu.</Rail>
          <Eyebrow piece="LA PREUVE">Six dossiers</Eyebrow>
          <h1 style={{ maxWidth: "16ch", marginBottom: "var(--s5)" }}>Six façons de tout perdre.<br />Une seule cause.</h1>
          <div className="col">
            <p className="lede muted">
              Un conflit d&apos;associés. Une caution que personne n&apos;avait relue. Un contrôle. Un homme-clé qui
              part. Un divorce. Une disparition. Six entreprises en bonne santé, et six dirigeants qui étaient en train
              de tout perdre sans le savoir.
            </p>
            <p>
              Dans les six dossiers, la cause immédiate est différente. <strong>La cause structurelle est la même :</strong> un
              engagement signé des années plus tôt, jamais relu, dont plus personne n&apos;avait la charge. Aucun des cinq
              professionnels qui entouraient ces dirigeants n&apos;avait pour mission de le relire, parce que cela
              n&apos;appartenait au périmètre d&apos;aucun d&apos;eux.
            </p>
            <p className="muted">
              Ce qui suit sont des trames réelles de livrables, caviardées. Lisez-les comme votre banquier lirait votre
              bilan : en cherchant la ligne qui vous ressemble.
            </p>
          </div>

          <div className="rows" style={{ marginTop: "var(--s7)" }}>
            {dossiers.map((d) => (
              <Link key={d.slug} href={`/dossiers/${d.slug}`} className="row g-dossier" style={{ textDecoration: "none" }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--seal)", fontWeight: 700 }}>
                  {d.cygne}
                  <span style={{ display: "block", color: "var(--graphite)", fontWeight: 400, marginTop: 6, letterSpacing: ".06em" }}>Réf. {d.ref}</span>
                </div>
                <div>
                  <h3 style={{ marginBottom: 10 }}>{d.titre}</h3>
                  <p className="muted small" style={{ maxWidth: "56ch" }}>{d.accroche}</p>
                </div>
                <div style={{ textAlign: "right" }}><Stamp c={d.classification} /></div>
              </Link>
            ))}
          </div>

          <p style={{ marginTop: "var(--s6)", fontFamily: "var(--mono)", fontSize: 11.5, lineHeight: 2, color: "var(--graphite)" }}>
            Trames réelles de livrables. Données d&apos;illustration : tout élément nominatif ou chiffré identifiant est
            caviardé ou remplacé. Aucun client n&apos;est identifiable, et aucun ne le sera jamais.
          </p>
        </div>
      </section>
      <Appel />
    </>
  );
}
