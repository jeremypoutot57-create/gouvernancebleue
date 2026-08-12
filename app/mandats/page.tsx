import type { Metadata } from "next";
import { Eyebrow, Rail, Cta, Appel, Refus } from "@/components/ui";
import { prix, site } from "@/content/site";
import { FigFrame, FigMandat } from "@/components/Figures";

export const metadata: Metadata = {
  title: "Les mandats",
  description:
    "Trois intensités du même engagement : une heure par semaine, quatre demi-journées, quatre jours par mois. Clause de revoyure au troisième mois.",
};

const OBJ = [
  { q: "« J'ai déjà un expert-comptable et un avocat. »", a: <>Vous devriez. Et moi aussi. Mais l&apos;un regarde derrière, et l&apos;autre défend un front. <strong>Aucun des deux ne vous contredit avant la décision</strong> : l&apos;un parce que ce n&apos;est pas son mandat, l&apos;autre parce qu&apos;il n&apos;est saisi qu&apos;une fois qu&apos;elle est prise. Le trou n&apos;est pas dans leur compétence. Il est dans l&apos;organigramme.</> },
  { q: "« Douze mois, c'est long. »", a: <>C&apos;est la seule objection que je trouve entièrement légitime, et c&apos;est pourquoi elle a une réponse contractuelle et non commerciale : <strong>clause de revoyure au troisième mois.</strong> Vous sortez ou vous restez. Je ne vais pas vous vendre un engagement irréversible en vous expliquant par ailleurs que les engagements irréversibles vous ruinent.</> },
  { q: "« C'est cher. »", a: <>Rapporté à quoi ? Une seule décision structurante mal prise, un associé mal choisi, une caution mal bornée, une acquisition mal séquencée, coûte plusieurs années de mandat. <strong>Je ne remise pas, et je ne m&apos;en excuse pas.</strong> Un homme qui négocie son propre prix vous a déjà montré ce que vaut son avis.</> },
  { q: "« Je n'ai pas le temps. »", a: <>Le mandat <em>est</em> le temps que vous n&apos;avez pas. Une heure par semaine, ou quatre demi-journées par mois. <strong>Ce qui vous prend du temps aujourd&apos;hui, ce ne sont pas vos décisions, ce sont celles que vous refaites</strong> parce que personne ne les avait testées la première fois.</> },
  { q: "« Un conseil externe ne connaîtra jamais mon métier. »", a: <>Exact. Et ce n&apos;est pas son poste. <strong>Il n&apos;est pas là pour connaître votre métier. Il est là pour connaître vos décisions.</strong> Ce sont deux objets différents, et le second n&apos;a jamais eu de titulaire dans votre entreprise. C&apos;est précisément pour cela que le poste est vacant.</> },
  { q: "« Vous êtes un cabinet de gestion de patrimoine. Pourquoi la gouvernance ? »", a: <>Parce que ce sont la même question à deux horizons. <strong>La gouvernance est ce qui rend une entreprise transmissible.</strong> Une société qui dépend entièrement de vous se vendra avec une décote d&apos;homme-clé. Et cette décote, vous la paierez au moment précis où vous n&apos;aurez plus dix ans devant vous pour la corriger.</> },
];

export default function Page() {
  return (
    <>
      <section className="sec--top sec has-rail">
        <div className="wrap">
          <Rail><b>n.b.</b> le prix est un filtre, pas un argument. Il travaille la nuit, et il n&apos;éconduit jamais le mauvais prospect avec maladresse.</Rail>
          <Eyebrow piece="PIÈCE 07">Les mandats</Eyebrow>
          <h1 style={{ maxWidth: "17ch", marginBottom: "var(--s5)" }}>Trois intensités<br />du même engagement.</h1>
          <p className="lede muted col">
            Ce ne sont pas trois formules à comparer. C&apos;est une seule relation, à trois régimes, choisie selon la
            phase que traverse votre entreprise, pas selon votre budget.
          </p>

          <div className="rows" style={{ marginTop: "var(--s6)" }}>
            {prix.mandats.map((m) => (
              <div key={m.titre} className="row g-mandat" style={{ background: m.reco ? "var(--paper-2)" : undefined, borderLeft: m.reco ? "3px solid var(--seal)" : undefined, paddingLeft: m.reco ? "var(--s3)" : undefined, marginLeft: m.reco ? -27 : undefined }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: ".13em", textTransform: "uppercase", color: "var(--graphite)", lineHeight: 1.7, paddingTop: 8 }}>
                  <b style={{ display: "block", color: m.reco ? "var(--seal)" : "var(--ink)", fontWeight: 700, marginBottom: 7 }}>
                    {m.reco ? "★ Recommandé" : "Phase"}
                  </b>
                  {m.phase}
                </div>
                <div>
                  <h3 style={{ marginBottom: 10 }}>{m.titre}</h3>
                  <p className="muted" style={{ fontSize: 16.5, lineHeight: 1.55 }}>{m.desc}</p>
                </div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11.5, lineHeight: 1.95, color: "var(--graphite)", paddingTop: 8 }}>
                  {m.inclus.map((x) => (<div key={x}>{x}</div>))}
                </div>
                <div style={{ textAlign: "right", paddingTop: 4 }}>
                  <div style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: 29, letterSpacing: "-.02em", fontVariantNumeric: "tabular-nums" }}>{m.prix}</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 9.5, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--graphite)", marginTop: 6 }}>{m.unite}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ border: "1px solid var(--seal)", padding: "var(--s5)", marginTop: "var(--s6)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "var(--s5)", alignItems: "center", background: "var(--paper-2)" }}>
            <div style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: "clamp(20px,2.3vw,27px)", lineHeight: 1.28, letterSpacing: "-.015em", color: "var(--seal)" }}>
              « Un mandat qui vous enferme est un mandat fragile. »
            </div>
            <div className="muted" style={{ fontSize: 16.5, lineHeight: 1.62 }}>
              Au sens exact où ce cabinet emploie le mot. Chaque mandat comporte donc une{" "}
              <strong style={{ color: "var(--ink)" }}>clause de revoyure au troisième mois</strong> : à cette date, vous
              sortez, ou vous continuez. Sans justification, sans pénalité, sans conversation gênante.
            </div>
          </div>

          <div style={{ margin: "var(--s6) 0" }}><FigFrame n="FIG. 3" titre="une année de mandat" sous="le déroulé"><FigMandat /></FigFrame></div>
          <p style={{ fontFamily: "var(--mono)", fontSize: 11.5, lineHeight: 2.05, color: "var(--graphite)", marginTop: "var(--s5)" }}>
            Non inclus, toutes options : honoraires d&apos;experts externes, frais d&apos;actes, déplacements.
            <br />
            Préalable à tout mandat : la <a href="/radiographie" style={{ color: "var(--seal)" }}>Radiographie Stratégique</a>, {prix.radiographie.montant} TTC.
            <br />
            Situation en cours : <a href="/la-cellule" style={{ color: "var(--seal)" }}>la Cellule</a>, cadre et honoraires fixés à l'ouverture de la ligne.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Eyebrow piece="LES OBJECTIONS">Les six que vous êtes en train de vous formuler</Eyebrow>
          <div style={{ borderTop: "1px solid var(--ink)" }}>
            {OBJ.map((o) => (
              <div key={o.q} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "var(--s6)", padding: "var(--s5) 0", borderBottom: "1px solid var(--rule)" }}>
                <div style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: "clamp(19px,2vw,25px)", lineHeight: 1.24, letterSpacing: "-.015em", color: "var(--graphite)" }}>{o.q}</div>
                <div style={{ fontSize: 18, lineHeight: 1.62 }}>{o.a}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "var(--s6)" }}>
            <Cta href={site.contact.cal}>Réserver l&apos;appel découverte</Cta>
          </div>
        </div>
      </section>

      <Refus />
      <Appel />
    </>
  );
}
