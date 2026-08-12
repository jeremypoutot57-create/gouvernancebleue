import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow, Rail, Cta, Appel } from "@/components/ui";
import { prix, site } from "@/content/site";

export const metadata: Metadata = {
  title: "La Croissance",
  description:
    "Hors du package gouvernance. L'engagement offensif : lever, céder au meilleur prix, lancer un vecteur, changer d'échelle. En sprint, à partir de 20 000 €, sur devis.",
};

/** Les quatre terrains. Ancrés sur des opérations réelles, pas des promesses. */
const TERRAINS = [
  {
    t: "Lever",
    d: "Structurer une levée de fonds : la mécanique juridique, la valorisation défendable, le pacte qui protège votre contrôle, et la table de capitalisation que vous ne regretterez pas dans cinq ans.",
  },
  {
    t: "Céder au meilleur prix",
    d: "Préparer une cession deux ans avant qu'elle n'arrive. Lever la décote d'homme-clé, sécuriser les relations commerciales, nettoyer la structure. La différence se chiffre en points de valorisation.",
  },
  {
    t: "Lancer un vecteur",
    d: "Ouvrir une ligne de croissance nouvelle : une marque, un marché, une offre. Le cadrage stratégique, la mise sur le marché, la structure qui la porte. Défini, daté, mesuré.",
  },
  {
    t: "Changer d'échelle",
    d: "Une opération de haut de bilan : build-up, holding, réorganisation. Passer d'une entreprise qui dépend de vous à une entreprise qui vaut sans vous.",
  },
];

export default function Page() {
  return (
    <>
      <section className="sec--top sec has-rail">
        <div className="wrap">
          <Rail><b>n.b.</b> cette offre ne fait pas partie du package gouvernance. C&apos;est un engagement projet, avec son propre régime.</Rail>
          <Eyebrow piece="PIÈCE 08">La Croissance</Eyebrow>
          <h1 style={{ maxWidth: "17ch", marginBottom: "var(--s5)" }}>
            Tenir la carte, c&apos;est ne pas perdre.<br />Parfois, vous voulez gagner.
          </h1>
          <div className="col">
            <p className="lede muted">
              Les mandats vous tiennent robuste : vous ne perdez pas. Mais robuste ne construit rien. Il vient un moment
              où la question n&apos;est plus « comment je ne perds pas », mais « comment je prends un pari dont la perte
              est bornée et le gain ne l&apos;est pas ».
            </p>
            <p>
              C&apos;est le seul quadrant de la doctrine que la gouvernance ne couvre pas. Le quadrant{" "}
              <strong>asymétrique</strong>, celui qui bâtit. Il demande une autre intensité, un autre rythme, et une
              autre façon de compter.
            </p>
          </div>

          <div className="claim" style={{ marginTop: "var(--s6)", marginBottom: "var(--s5)" }}>
            Perte bornée. <em>Gain illimité.</em>
          </div>
        </div>
      </section>

      {/* Les terrains */}
      <section className="sec dark">
        <div className="wrap">
          <Eyebrow piece="LES TERRAINS">Quatre opérations, une logique</Eyebrow>
          <h2 style={{ maxWidth: "20ch", marginBottom: "var(--s3)" }}>Là où la valeur se crée, pas où elle se protège.</h2>
          <p className="muted col">
            La Croissance n&apos;est pas un suivi. C&apos;est une opération, avec un début, une fin, et un résultat qu&apos;on
            peut mesurer.
          </p>

          <div className="grid3" style={{ marginTop: "var(--s6)", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
            {TERRAINS.map((x) => (
              <div key={x.t} className="cell" style={{ minHeight: 210 }}>
                <div style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: "clamp(22px,2.4vw,28px)", letterSpacing: "-.02em", color: "var(--seal-lt)" }}>{x.t}</div>
                <p className="muted" style={{ fontSize: 15.5, lineHeight: 1.55, flex: 1 }}>{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Le format + le prix */}
      <section className="sec has-rail">
        <div className="wrap">
          <Rail><b>règle</b> un seul projet à la fois. On ne mène pas deux offensives de front sans en perdre une.</Rail>
          <Eyebrow piece="LE RÉGIME">Sprint, pas abonnement</Eyebrow>
          <div className="col">
            <p className="lede">
              Un périmètre défini, une durée définie, une intensité forte. Vous ne payez pas un rythme mensuel, vous
              financez un résultat.
            </p>
            <p className="muted">
              C&apos;est pourquoi le prix ne se lit pas comme celui d&apos;un mandat. La valeur d&apos;une levée réussie,
              d&apos;une cession optimisée de quelques points, d&apos;un vecteur de croissance qui prend, n&apos;est pas
              proportionnelle aux heures passées. L&apos;honoraire en est une fraction, et il se fixe au cadrage, une
              fois le périmètre arrêté et l&apos;ambition claire.
            </p>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "var(--s5)", flexWrap: "wrap", borderTop: "1px solid var(--ink)", marginTop: "var(--s7)", paddingTop: "var(--s5)" }}>
            <div style={{ maxWidth: "44ch" }}>
              <div style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: 26, marginBottom: 12 }}>La Croissance</div>
              <p className="muted" style={{ fontSize: 16.5 }}>
                Cadrage, puis sprint à périmètre défini. Le prix évolue selon le profil de l&apos;entreprise, la
                complexité de l&apos;opération et l&apos;ambition visée. Un seul projet mené à la fois.
              </p>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "clamp(28px,3.6vw,40px)", letterSpacing: "-.025em" }}>{prix.croissance.montant}</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--graphite)", marginTop: 8 }}>{prix.croissance.unite}</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--graphite)", marginTop: 14, borderTop: "1px solid var(--rule-soft)", paddingTop: 12, maxWidth: "34ch", marginLeft: "auto" }}>{prix.croissance.note}</div>
            </div>
          </div>

          <div style={{ marginTop: "var(--s6)", display: "flex", gap: "var(--s3)", flexWrap: "wrap", alignItems: "center" }}>
            <Cta href={site.contact.cal}>Cadrer un projet</Cta>
            <Link href="/radiographie" className="tlink" style={{ alignSelf: "center" }}>
              Pas encore prêt ? Commencez par la Radiographie
            </Link>
          </div>
        </div>
      </section>

      <Appel />
    </>
  );
}
