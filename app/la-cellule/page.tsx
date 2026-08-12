import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow, Cta, Appel } from "@/components/ui";
import { site, prix } from "@/content/site";

export const metadata: Metadata = {
  title: "La Cellule",
  description:
    "Conflit d'associés, divorce, contrôle fiscal, cession qui dérape, disparition. L'entreprise va bien, et c'est le dirigeant qui est en train de tout perdre. Ligne directe.",
};

/** Les crises de propriété. L'entreprise tient. C'est l'homme qui explose. */
const CRISES = [
  { t: "Le conflit d'associés", d: "Le minoritaire bloque. La confiance est morte. Chaque assemblée est un piège, et l'entreprise, elle, continue de tourner." },
  { t: "Le divorce", d: "Les parts sont dans la masse commune. Vingt ans de construction entrent dans un partage, et la fenêtre se referme avant l'assignation." },
  { t: "Le contrôle", d: "Vérification fiscale ou URSSAF. Le montage de rémunération, assemblé par strates sur dix ans, ne tient pas debout d'un seul tenant." },
  { t: "La cession qui dérape", d: "Vous êtes seul face à un acquéreur qui a une équipe, un cabinet, et une garantie d'actif et de passif à vous faire signer." },
  { t: "La disparition", d: "Décès, incapacité, accident. Une seule signature engage la société, et il n'y a ni mandat, ni délégation, ni pacte." },
  { t: "La transmission qui tourne mal", d: "Trois enfants, un outil de travail, et aucune règle écrite. La famille se déchire sur un actif que personne ne peut couper en trois." },
];

const PROTO = [
  { t: "H + 0", h: "La ligne", d: "Un appel. Pas de formulaire, pas de calendrier, pas de qualification. On établit trois choses : ce qui est irréversible, ce qui court, et ce que vous ne devez surtout pas faire dans les 48 heures.", o: "Liste des interdits immédiats · identification du délai le plus court · décision d'ouvrir ou non" },
  { t: "J+1 → J+3", h: "La cartographie d'exposition", d: "On lit tout. Statuts, pactes, actes, cautions, garanties, régime matrimonial, structure de rémunération, promesses signées. On établit où se tient votre foyer par rapport à la ligne de feu, parce que tout le monde autour de vous protège l'entreprise, et personne ne protège votre maison.", o: "Dossier d'exposition · classification EXPOSÉ / CLOISONNÉ / VERROUILLÉ · chiffrage du patrimoine personnel engagé" },
  { t: "J+3 → J+7", h: "La séquence", d: "L'ordre des décisions n'est pas négociable, et c'est presque toujours là que les dossiers se perdent : la bonne décision prise dans le mauvais ordre devient une mauvaise décision. On écrit la séquence, on la date, et on la tient.", o: "Séquence datée · scénarios avec bornes de perte · point de non-retour identifié pour chacun" },
  { t: "J+7 → J+30", h: "Le commandement", d: "On coordonne les pôles. Un seul interlocuteur tient la carte, arbitre les contradictions entre vos conseils, et vous rend un point écrit chaque semaine. Vous redevenez le décideur. Vous cessez d'être le standard téléphonique de votre propre crise.", o: "Point hebdomadaire écrit · coordination avocat / expert-comptable / notaire / banque · un seul fil, une seule carte" },
];

const EXPO = [
  { n: "Exposé", c: "st-f", d: "Votre patrimoine personnel est directement dans la ligne de feu, et le délai court. La question n'est plus l'entreprise. C'est votre foyer." },
  { n: "Cloisonné", c: "st-r", d: "L'entreprise peut être attaquée sans emporter votre foyer. Vous perdrez. Vous ne serez pas défini par cette perte." },
  { n: "Verrouillé", c: "st-a", d: "Vous avez de l'optionalité. La crise vous coûtera. Elle ne vous décidera pas." },
];

export default function Page() {
  return (
    <>
      <section className="dark sec--top sec">
        <div className="wrap">
          <Eyebrow piece="PIÈCE 06">La Cellule</Eyebrow>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: "var(--s3)", borderTop: "1px solid var(--rule-inv)", borderBottom: "1px solid var(--rule-inv)", padding: "var(--s3) 0", marginBottom: "var(--s7)", fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: ".1em", textTransform: "uppercase" }}>
            {[
              ["Objet", "Crise de propriété du dirigeant", false],
              ["Régime", "Conseil en stratégie", false],
              ["Délai d'ouverture", "Immédiat · ligne directe", true],
              ["Hors périmètre", "Insolvabilité, procédures collectives", true],
            ].map(([k, v, al]) => (
              <div key={k as string}>
                <span style={{ color: "var(--graphite-lt)", display: "block", marginBottom: 7, fontSize: 9.5, letterSpacing: ".16em" }}>{k as string}</span>
                <span style={{ color: al ? "var(--seal-lt)" : "var(--paper)", fontWeight: 500 }}>{v as string}</span>
              </div>
            ))}
          </div>

          <h1 style={{ maxWidth: "17ch", marginBottom: "var(--s5)" }}>
            L&apos;entreprise va bien.<br />C&apos;est <span style={{ color: "var(--seal-lt)" }}>vous</span> qui êtes en train de tout perdre.
          </h1>

          <div className="col">
            <p className="lede muted">
              Les salariés sont payés. Les clients sont livrés. Le bilan est bon. Et personne, dans l&apos;entreprise,
              ne sait que son propriétaire est en train de perdre vingt ans de travail.
            </p>
            <p className="muted">
              Ce ne sont pas des crises d&apos;entreprise. Ce sont des <strong style={{ color: "var(--paper)" }}>crises de
              propriété</strong>. Elles ne se voient pas dans un compte de résultat, elles ne déclenchent aucune alerte,
              et aucun de vos conseils n&apos;est mandaté pour les regarder ensemble.
            </p>
          </div>

          <div className="grid3" style={{ marginTop: "var(--s7)" }}>
            {CRISES.map((c) => (
              <div key={c.t} className="cell" style={{ minHeight: 175 }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--seal-lt)", fontWeight: 700 }}>{c.t}</div>
                <p className="muted" style={{ fontSize: 15.5, lineHeight: 1.55 }}>{c.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Le vide */}
        <div className="wrap" style={{ marginTop: "var(--s9)" }}>
          <div className="claim" style={{ marginBottom: "var(--s6)" }}>
            Vous avez cinq professionnels, et <em>aucun commandement.</em>
          </div>
          <div className="col">
            <p className="muted">
              L&apos;avocat défend un front, le sien, et il le défend bien. L&apos;expert-comptable regarde derrière. Le
              banquier protège l&apos;encours. Le notaire sécurise l&apos;acte sans vous dire s&apos;il fallait le signer.
              Chacun a raison, <strong style={{ color: "var(--paper)" }}>à l&apos;intérieur de son cadre.</strong>
            </p>
            <p className="muted">
              Et le seul qui devrait tenir l&apos;ensemble n&apos;a pas dormi depuis trois semaines, parce que
              c&apos;est vous.
            </p>
          </div>

          <h2 style={{ marginTop: "var(--s9)", marginBottom: "var(--s3)", maxWidth: "20ch" }}>Ce qui se passe quand vous appelez.</h2>
          <p className="muted col">Pas un suivi. Une prise de commandement, avec une séquence et des livrables datés.</p>

          <div style={{ borderTop: "1px solid var(--rule-inv)", marginTop: "var(--s6)" }}>
            {PROTO.map((p) => (
              <div key={p.t} className="g-proto" style={{ padding: "var(--s5) 0", borderBottom: "1px solid var(--rule-inv-soft)" }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 14, fontWeight: 700, color: "var(--seal-lt)", paddingTop: 5 }}>{p.t}</div>
                <div>
                  <h3 style={{ fontSize: "clamp(19px,2vw,24px)", marginBottom: "var(--s2)" }}>{p.h}</h3>
                  <p className="muted" style={{ fontSize: 16.5, lineHeight: 1.55 }}>{p.d}</p>
                </div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11.5, lineHeight: 1.85, color: "var(--graphite-lt)", paddingTop: 6 }}>
                  <b style={{ display: "block", color: "var(--paper)", fontSize: 9.5, letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 8 }}>Sortie</b>
                  {p.o}
                </div>
              </div>
            ))}
          </div>

          {/* Périmètre */}
          <div style={{ border: "1px solid var(--paper)", padding: "var(--s6) var(--s5)", marginTop: "var(--s7)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "var(--s6)", alignItems: "center", background: "var(--field-2)" }}>
            <div style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: "clamp(23px,3vw,37px)", lineHeight: 1.22, letterSpacing: "-.02em" }}>
              {site.perimetre.map((l) => (<span key={l} style={{ display: "block" }}>{l}</span>))}
            </div>
            <div className="muted" style={{ fontSize: 16.5, lineHeight: 1.6 }}>
              <p><strong style={{ color: "var(--paper)" }}>C&apos;est le travail de votre avocat, et il le fait mieux que moi.</strong></p>
              <p>Mon poste est celui que personne n&apos;occupe : tenir la carte, arbitrer entre vos conseils quand ils se contredisent, et protéger votre patrimoine personnel pendant que tout le monde protège l&apos;entreprise.</p>
            </div>
          </div>

          {/* La ligne que ce cabinet ne franchit pas */}
          <div style={{ border: "1px solid var(--seal-lt)", padding: "var(--s6) var(--s5)", marginTop: "var(--s6)", background: "var(--field-2)" }}>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--seal-lt)", marginBottom: "var(--s3)" }}>
              La ligne que ce cabinet ne franchit pas
            </div>
            <p style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: "clamp(20px,2.4vw,29px)", lineHeight: 1.24, letterSpacing: "-.02em", maxWidth: "34ch", marginBottom: "var(--s4)" }}>
              La Cellule n&apos;intervient jamais sur une crise de trésorerie.
            </p>
            <div className="muted col" style={{ fontSize: 16.5, lineHeight: 1.62 }}>
              <p>
                Si l&apos;entreprise ne peut plus payer ce qu&apos;elle doit, ce n&apos;est plus mon métier. C&apos;est
                celui des administrateurs et mandataires judiciaires, et des avocats spécialisés en procédures
                collectives. Ils le font mieux que moi, et je vous mets en relation le jour même.
              </p>
              <p>
                Le test est simple, et il est vérifiable en dix minutes :{" "}
                <strong style={{ color: "var(--paper)" }}>
                  votre société peut-elle régler mes honoraires sans que cela change quoi que ce soit à sa trésorerie ?
                </strong>{" "}
                Si la réponse est non, vous n&apos;avez pas un problème de gouvernance. Vous avez un problème de
                solvabilité, et vous devez appeler quelqu&apos;un d&apos;autre. Ce jour-là, je vous le dirai.
              </p>
            </div>
          </div>

          {/* Classifications */}
          <div className="grid3" style={{ marginTop: "var(--s6)" }}>
            {EXPO.map((e) => (
              <div key={e.n} className="cell">
                <span className={`stamp ${e.c}`} style={{ alignSelf: "flex-start" }}>{e.n}</span>
                <p className="muted" style={{ fontSize: 15.5, lineHeight: 1.55 }}>{e.d}</p>
              </div>
            ))}
          </div>

          {/* Tarifs */}
          <div style={{ borderTop: "1px solid var(--paper)", marginTop: "var(--s7)" }}>
            {prix.cellule.map((c) => (
              <div key={c.titre} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "var(--s6)", padding: "var(--s5) 0", borderBottom: "1px solid var(--rule-inv-soft)", alignItems: "start" }}>
                <div>
                  <div style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: "clamp(20px,2.2vw,27px)", letterSpacing: "-.015em", marginBottom: 12 }}>{c.titre}</div>
                  <div className="muted" style={{ fontSize: 16.5, lineHeight: 1.55, maxWidth: "56ch" }}>{c.desc}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "clamp(27px,3.4vw,38px)", letterSpacing: "-.02em", fontVariantNumeric: "tabular-nums" }}>{c.prix}</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 9.5, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--graphite-lt)", marginTop: 8 }}>{c.unite}</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 11, lineHeight: 1.65, color: "alert" in c && c.alert ? "var(--seal-lt)" : "var(--graphite-lt)", marginTop: 14, borderTop: "1px solid var(--rule-inv-soft)", paddingTop: 12 }}>{c.note}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ border: "1px solid var(--seal-lt)", padding: "var(--s5)", marginTop: "var(--s6)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "var(--s5)", alignItems: "center", background: "var(--field-2)" }}>
            <div style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: "clamp(20px,2.3vw,27px)", lineHeight: 1.24, letterSpacing: "-.015em", color: "var(--seal-lt)" }}>
              « Vous venez d&apos;être piégé par un engagement irréversible. Je ne vais pas vous en vendre un autre. »
            </div>
            <div className="muted" style={{ fontSize: 16.5, lineHeight: 1.62 }}>
              La semaine est prépayée et résiliable à sa fin, sans préavis, sans justification. C&apos;est la structure
              commerciale la plus réversible qui existe, et la seule cohérente avec ce que je vous vends.{" "}
              <strong style={{ color: "var(--paper)" }}>Un cabinet qui vous explique que les engagements irréversibles vous ruinent, puis vous fait signer trois mois fermes, vous a déjà tout dit de lui.</strong>
            </div>
          </div>

          <p style={{ fontFamily: "var(--mono)", fontSize: 11.5, lineHeight: 2.05, color: "var(--graphite-lt)", marginTop: "var(--s5)" }}>
            Vos parts, votre couple, votre succession, votre exposition personnelle : la société n&apos;a rien à faire
            dans ces sujets. Les honoraires de Cellule sont donc réglés par le dirigeant, sur ses fonds propres. Ce
            n&apos;est pas une commodité, c&apos;est la seule structure défendable.
            <br />
            Non inclus : honoraires d&apos;avocat, d&apos;expert-comptable et de notaire · frais d&apos;actes · déplacements.
            <br />
            À l&apos;issue de la crise, la Cellule bascule en mandat de gouvernance : c&apos;est là que l&apos;on répare
            l&apos;architecture qui l&apos;a rendue possible.
          </p>

          {/* Ligne directe */}
          <div style={{ marginTop: "var(--s7)", borderTop: "1px solid var(--rule-inv)", paddingTop: "var(--s6)", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "var(--s5)", flexWrap: "wrap" }}>
            <div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--seal-lt)", marginBottom: "var(--s3)", display: "flex", alignItems: "center", gap: 9 }}>
                <span className="dot" /> Situation en cours · ligne directe
              </div>
              <a href={site.contact.telHref} style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "clamp(29px,4.2vw,48px)", letterSpacing: "-.02em", textDecoration: "none" }}>
                {site.contact.tel}
              </a>
            </div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 11.5, color: "var(--graphite-lt)", maxWidth: "40ch", lineHeight: 1.8 }}>
              Un humain répond. La qualification se fait à la voix, pas sur un formulaire.
              <br />
              Si la ligne est occupée, vous êtes rappelé dans la journée.
            </div>
          </div>

          <div style={{ marginTop: "var(--s6)", display: "flex", gap: "var(--s3)", flexWrap: "wrap", alignItems: "center" }}>
            <Cta variant="inv" href="/dossiers">Six dossiers, caviardés</Cta>
            <Link href="/radiographie" className="tlink" style={{ color: "var(--graphite-lt)", borderColor: "var(--rule-inv)" }}>
              Rien n&apos;est en cours ? Commencez par la Radiographie
            </Link>
          </div>
        </div>
      </section>
      <Appel />
    </>
  );
}
