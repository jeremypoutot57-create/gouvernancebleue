import type { Metadata } from "next";
import Link from "next/link";
import Radiographie from "@/components/Radiographie";
import { Eyebrow, Rail, Cta, Appel } from "@/components/ui";
import { prix, site } from "@/content/site";

export const metadata: Metadata = {
  title: "La Radiographie",
  description:
    "Douze questions gratuites pour vous situer, puis un diagnostic écrit qui lit vos actes, chiffre votre exposition personnelle et classe vos décisions.",
};

const FAQ = [
  {
    q: "Pourquoi faut-il payer un diagnostic avant de savoir si l'on travaille ensemble ?",
    a: "Parce qu'un diagnostic gratuit est un argumentaire de vente déguisé, et que vous le savez. Un diagnostic payé est un diagnostic qui peut conclure qu'il ne faut rien faire. Cela arrive, et c'est parfois le livrable le plus utile. La Radiographie se suffit à elle-même : vous pouvez repartir avec, et ne jamais me rappeler.",
  },
  {
    q: "Que contient exactement la Radiographie Stratégique ?",
    a: "Douze à seize pages écrites. La lecture de vos actes, statuts, pactes, cautions, garanties, régime matrimonial et structure de rémunération. La classification de vos décisions structurantes. Le chiffrage de votre exposition personnelle. Et la séquence de renforcement, datée. Une séance de restitution de deux heures, en face à face.",
  },
  {
    q: "Quelle différence avec le test en douze questions ?",
    a: "Le test est gratuit, il vous donne un vocabulaire et une orientation en trois minutes. La Radiographie Stratégique lit vos documents réels et chiffre votre situation. L'un est une esquisse, l'autre est une mesure.",
  },
  {
    q: "Combien de temps cela prend-il ?",
    a: "Trois semaines entre la remise des pièces et la restitution. Moins si la situation l'exige, mais un diagnostic bâclé ne vaut rien et je ne le vendrai pas.",
  },
  {
    q: "Et si le diagnostic conclut que tout va bien ?",
    a: "Alors il conclut que tout va bien, il vous est facturé, et vous repartez avec. C'est exactement pour cela qu'il est payant : un diagnostic dont le prix dépend de la suite n'est plus un diagnostic, c'est une accroche.",
  },
];

export default function Page() {
  return (
    <>
      <section className="sec--top sec has-rail">
        <div className="wrap">
          <Rail><b>n.b.</b> le résultat s&apos;affiche sans e-mail. Ce n&apos;est pas un aimant à contacts, c&apos;est un diagnostic.</Rail>
          <Eyebrow piece="LE DIAGNOSTIC">La Radiographie</Eyebrow>
          <h1 style={{ maxWidth: "15ch", marginBottom: "var(--s5)" }}>Fragile, robuste,<br />ou asymétrique&nbsp;?</h1>
          <p className="lede muted col">
            Commencez par le test : douze questions, trois minutes, sans e-mail. Il porte sur quatre axes, qui vous
            contredit, ce que vous pouvez défaire, ce que votre foyer met sur la table, et ce que vos décisions vous
            laissent comme portes ouvertes.
          </p>

          <Radiographie />
        </div>
      </section>

      {/* Le produit payant */}
      <section className="sec dark">
        <div className="wrap">
          <Eyebrow piece="LE PRODUIT">La Radiographie Stratégique</Eyebrow>
          <div className="claim" style={{ marginBottom: "var(--s6)" }}>
            Aucun mandat n&apos;est proposé avant qu&apos;un <em>diagnostic n&apos;existe.</em>
          </div>
          <div className="col">
            <p className="muted">
              Le test ci-dessus est une esquisse. Il vous donne un vocabulaire, pas une mesure. La Radiographie
              Stratégique, elle, lit vos actes réels : statuts, pactes, cautions, garanties, régime matrimonial, structure
              de rémunération. Elle chiffre ce que vous avez personnellement mis sur la table, et elle vous dit ce qui est
              encore réversible.
            </p>
            <p className="muted">
              Un plan sans diagnostic n&apos;est pas une stratégie : c&apos;est une liste de vœux avec un calendrier.
              Cette règle ne souffre aucune exception, y compris quand le client insiste.
            </p>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "var(--s5)", flexWrap: "wrap", borderTop: "1px solid var(--paper)", marginTop: "var(--s7)", paddingTop: "var(--s5)" }}>
            <div style={{ maxWidth: "44ch" }}>
              <div style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: 26, marginBottom: 12 }}>Radiographie Stratégique</div>
              <p className="muted" style={{ fontSize: 16.5 }}>
                Dossier écrit de 12 à 16 pages · classification de vos décisions · chiffrage de l&apos;exposition
                personnelle · séquence de renforcement datée · restitution de deux heures.
              </p>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "clamp(32px,4vw,44px)", letterSpacing: "-.025em", fontVariantNumeric: "tabular-nums" }}>{prix.radiographie.montant}</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--graphite-lt)", marginTop: 8 }}>{prix.radiographie.unite}</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--graphite-lt)", marginTop: 14, borderTop: "1px solid var(--rule-inv-soft)", paddingTop: 12 }}>{prix.radiographie.note}</div>
            </div>
          </div>

          <div style={{ marginTop: "var(--s6)", display: "flex", gap: "var(--s3)", flexWrap: "wrap" }}>
            <Cta variant="inv" href={site.contact.cal}>Réserver l&apos;appel découverte</Cta>
            <Link href="/dossiers" className="tlink" style={{ alignSelf: "center", color: "var(--graphite-lt)", borderColor: "var(--rule-inv)" }}>
              Voir six extraits de dossiers
            </Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Eyebrow piece="QUESTIONS">La main sur la souris</Eyebrow>
          <div style={{ borderTop: "1px solid var(--ink)" }}>
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <div className="ans"><p>{f.a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Appel />
    </>
  );
}
