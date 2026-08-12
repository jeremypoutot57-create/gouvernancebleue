import Link from "next/link";
import { Eyebrow, Rail, Cta, Appel, Refus } from "@/components/ui";
import { site, prix, equipeIntervention } from "@/content/site";
import { dossiers } from "@/content/dossiers";
import { FigFrame, FigCarte, FigDoctrine } from "@/components/Figures";

const MIROIR = [
  { t: "22:40", l: "Vous relisez pour la quatrième fois le même prévisionnel. Il ne dit rien de nouveau." },
  { t: "LUNDI", l: "Votre comité de direction a validé. Il valide toujours." },
  { t: "JEUDI", l: "Votre meilleur cadre vous a annoncé son départ. Vous ne l'aviez pas vu venir. Personne autour de vous ne l'avait vu non plus." },
  { t: "2019", l: "Vous avez signé une caution personnelle. Vous ne savez plus exactement ce qu'elle couvre, ni jusqu'à quand." },
  { t: "ET", l: "Il n'existe personne, dans votre vie professionnelle, dont le métier soit de tenir l'ensemble." },
];

const TAXO = [
  { c: "st-f", n: "Fragile", d: "Elle vous coûte plus si elle est mauvaise qu'elle ne vous rapporte si elle est bonne. Elle est irréversible. Et vous l'avez prise seul, un soir, sans personne pour tenir la carte.", f: "perte illimitée · gain borné" },
  { c: "st-r", n: "Robuste", d: "Elle tient dans les deux cas. Vous ne gagnez pas beaucoup. Vous ne perdez pas. C'est confortable, c'est nécessaire, et cela ne construit rien.", f: "perte bornée · gain borné" },
  { c: "st-a", n: "Asymétrique", d: "Votre perte est plafonnée. Votre gain ne l'est pas. La seule catégorie qui bâtit, et la plus rare, parce qu'elle demande d'accepter d'avoir tort souvent, à faible coût.", f: "perte bornée · gain illimité" },
];

const PERIMS = [
  { r: "L'avocat", d: "Défend un front. Le sien. Et il le défend bien.", w: "ne voit pas votre foyer" },
  { r: "L'expert-comptable", d: "Regarde derrière. Les chiffres sont exacts. Ils sont d'hier.", w: "ne décide pas" },
  { r: "Le banquier", d: "Protège l'encours. C'est son métier, et ce n'est pas le vôtre.", w: "n'est pas de votre côté" },
  { r: "Le notaire", d: "Sécurise l'acte. Il ne vous dira pas s'il fallait le signer.", w: "instrumente, n'arbitre pas" },
  { r: "Le mandataire", d: "Sert la procédure. Elle a sa logique, et elle n'est pas la vôtre.", w: "ne vous appartient pas" },
];

export default function Home() {
  return (
    <>
      {/* ─────────── HERO ─────────── */}
      <section className="sec--top" style={{ paddingBottom: "var(--s7)", borderBottom: "1px solid var(--rule)" }}>
        <div className="wrap">
          <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: ".22em", textTransform: "uppercase", color: "var(--graphite)", marginBottom: "var(--s5)" }}>
            <b style={{ color: "var(--seal)" }}>PIÈCE 00</b> &nbsp; Note liminaire · Arras Patrimoine, pôle Gouvernance
          </div>

          <h1 style={{ maxWidth: "15ch", marginBottom: "var(--s5)" }}>
            Personne, autour de vous,<br />n&apos;a intérêt à{" "}
            <span style={{ boxShadow: "inset 0 -0.14em 0 rgba(139,46,35,.28)" }}>vous contredire.</span>
          </h1>

          <p className="lede muted" style={{ maxWidth: "56ch" }}>
            Votre comité vous suit. Votre expert-comptable regarde derrière. Votre banquier vend. Et le jour où tout se
            tend, chacun défend son périmètre. <strong style={{ color: "var(--ink)" }}>Aucun ne répond de l&apos;ensemble.</strong>
          </p>

          {/* La fourche */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", border: "1px solid var(--ink)", background: "var(--rule)", gap: 1, marginTop: "var(--s7)" }}>
            <div className="cell">
              <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--graphite)" }}>01 · Vous préparez</div>
              <h3 style={{ maxWidth: "14ch" }}>Le mandat</h3>
              <p className="muted" style={{ fontSize: 16.5, flex: 1 }}>
                Quelqu&apos;un dont le seul travail est de tenir la carte entière : vos décisions ouvertes, votre
                exposition personnelle, ce qui est encore réversible, et ce qui court. Il ne décide pas. Il vous montre
                l&apos;ensemble avant que vous décidiez.
              </p>
              <div><Cta variant="ghost" href="/instruments/exposition">Mesurer mon exposition</Cta></div>
            </div>
            <div className="cell">
              <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--seal)" }}>02 · Vous êtes dedans</div>
              <h3 style={{ maxWidth: "14ch", color: "var(--seal)" }}>La Cellule</h3>
              <p className="muted" style={{ fontSize: 16.5, flex: 1 }}>
                Conflit d&apos;associés. Divorce. Contrôle en cours. Cession qui dérape. L&apos;entreprise va bien, et
                c&apos;est vous qui êtes en train de tout perdre. On prend la ligne, et on sépare l&apos;irréversible du reste.
              </p>
              <div><Cta variant="seal" href={site.contact.telHref}>{site.contact.tel}</Cta></div>
            </div>
          </div>

          <div style={{ marginTop: "var(--s5)", display: "flex", gap: "var(--s2) var(--s4)", alignItems: "baseline", flexWrap: "wrap", fontFamily: "var(--mono)", fontSize: 12, lineHeight: 1.7, border: "1px solid var(--rule)", borderLeft: "3px solid var(--seal)", padding: "var(--s3) var(--s4)", background: "var(--paper-2)" }}>
            <span style={{ color: "var(--graphite)", textTransform: "uppercase", fontSize: 10, letterSpacing: ".16em" }}>Ce cabinet travaille avec</span>
            <span style={{ fontWeight: 500 }}>des dirigeants propriétaires, de 1 à 30 M€ de chiffre d&apos;affaires, qui détiennent le pouvoir de décider.</span>
            <span style={{ color: "var(--seal)", marginLeft: "auto" }}>Si ce n&apos;est pas vous, ce site vous fera perdre dix minutes.</span>
          </div>
        </div>
      </section>

      {/* ─────────── 01 · LE MIROIR ─────────── */}
      <section className="sec has-rail">
        <div className="wrap">
          <Rail><b>n.b.</b> si trois de ces cinq lignes vous décrivent, la suite de ce document vous concerne.</Rail>
          <Eyebrow piece="PIÈCE 01">Le miroir</Eyebrow>
          <ul style={{ maxWidth: "76ch", listStyle: "none" }}>
            {MIROIR.map((m, i) => (
              <li key={i} className="g-miroir" style={{ fontSize: "clamp(21px,2.4vw,29px)", lineHeight: 1.38, padding: "var(--s4) 0", borderBottom: "1px solid var(--rule-soft)", borderTop: i === 0 ? "1px solid var(--rule-soft)" : undefined }}>
                <span style={{ fontFamily: "var(--mono)", fontSize: 11.5, color: "var(--seal)", letterSpacing: ".12em", fontWeight: 500 }}>{m.t}</span>
                <span>{m.l}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─────────── 02 · LE RECADRAGE ─────────── */}
      <section className="sec sec--tight has-rail">
        <div className="wrap">
          <Rail><b>n.b.</b> une décision non contredite n&apos;est pas une décision validée. Elle n&apos;a simplement pas encore été testée.</Rail>
          <Eyebrow piece="PIÈCE 02">Le recadrage</Eyebrow>
          <div className="claim" style={{ marginBottom: "var(--s6)" }}>
            La solitude décisionnelle n&apos;est pas un état d&apos;âme. C&apos;est un <em>risque de bilan.</em>
          </div>
          <div className="col">
            <p>On la traite comme une fatigue de dirigeant. Une affaire de tempérament, qu&apos;un week-end ou un séminaire suffirait à corriger. C&apos;est une erreur de catégorie, et elle coûte cher.</p>
            <p>La solitude n&apos;est pas un sentiment : c&apos;est une <strong>propriété structurelle</strong> de votre organisation. Elle produit un type de décision précis : prise vite, prise seule, jamais contredite, souvent irréversible. Ces décisions ne se voient pas dans un compte de résultat. Elles se voient trois ans plus tard, dans une valorisation, dans un contentieux, dans un pacte qu&apos;on n&apos;a pas écrit.</p>
            <p className="muted">Le travail commence donc là : non pas sur vous, mais sur <em>l&apos;architecture de vos décisions.</em></p>
          </div>
        </div>
      </section>

      {/* ─────────── 02bis · LE POSTE ─────────── */}
      <section className="sec sec--tight has-rail">
        <div className="wrap">
          <Rail><b>n.b.</b> le poste est vacant depuis le premier jour. Personne ne vous l&apos;a jamais dit, parce que personne n&apos;y avait intérêt.</Rail>
          <Eyebrow piece="PIÈCE 02 bis">Le poste</Eyebrow>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: "var(--s6)", alignItems: "center" }}>
            <div>
          <div className="col">
            <p className="lede">Vous avez cinq spécialistes. Chacun tient un fragment. <strong>Personne ne tient la carte.</strong></p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 1, background: "var(--rule)", border: "1px solid var(--rule)", marginTop: "var(--s6)" }}>
            {PERIMS.map((p) => (
              <div key={p.r} style={{ background: "var(--paper)", padding: "var(--s4) var(--s3)", display: "flex", flexDirection: "column", gap: "var(--s2)", minHeight: 190 }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: ".14em", textTransform: "uppercase", fontWeight: 700 }}>{p.r}</div>
                <div className="muted" style={{ fontSize: 15, lineHeight: 1.5, flex: 1 }}>{p.d}</div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: "var(--seal)", borderTop: "1px solid var(--rule-soft)", paddingTop: 12 }}>{p.w}</div>
              </div>
            ))}
          </div>

          <div className="col" style={{ marginTop: "var(--s6)" }}>
            <p>Chacun a raison, à l&apos;intérieur de son cadre. Chacun facture, à l&apos;intérieur de son cadre. Et le seul qui devrait tenir l&apos;ensemble, c&apos;est vous, entre deux réunions, à vingt-deux heures quarante, sans avoir jamais fait ça de votre vie.</p>
            <p className="muted">Mon travail est le poste vacant. Je ne plaide pas, je ne rédige pas vos actes, je ne vous représente pas. <strong>Je tiens la carte.</strong> Je la relis avec vous, je la mets à jour, et je vous la mets sous les yeux avant que vous décidiez.</p>
          </div>

          <div className="claim" style={{ marginTop: "var(--s6)" }}>
            Vous décidez. <em>Je tiens la carte.</em>
          </div>
          <div style={{ marginTop: "var(--s5)" }}>
            <Cta variant="ghost" href="/la-carte">Voir la carte</Cta>
          </div>
        </div>
            <FigFrame n="FIG. 1" titre="le poste vacant" sous="vue d'ensemble"><FigCarte /></FigFrame>
          </div>
        </div>
      </section>

      {/* ─────────── 03 · LA DOCTRINE ─────────── */}
      <section className="sec has-rail">
        <div className="wrap">
          <Rail><b>cf.</b> la radiographie applique cette grille à votre propre système de décision.</Rail>
          <Eyebrow piece="PIÈCE 03">La doctrine</Eyebrow>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: "var(--s6)", alignItems: "center" }}>
            <div>
          <h2 style={{ maxWidth: "20ch", marginBottom: "var(--s4)" }}>Chacune de vos décisions appartient à l&apos;une de ces trois catégories.</h2>
          <p className="lede muted col">La plupart des dirigeants n&apos;en ont jamais classé une seule. C&apos;est précisément pour cela qu&apos;ils ne voient pas venir celle qui les emportera.</p>
            </div>
            <FigFrame n="FIG. 2" titre="trois profils de conséquences" sous="la grille"><FigDoctrine /></FigFrame>
          </div>
          <div className="grid3" style={{ marginTop: "var(--s6)" }}>
            {TAXO.map((t) => (
              <div key={t.n} className="cell" style={{ minHeight: 300 }}>
                <span className={`stamp ${t.c}`} style={{ alignSelf: "flex-start" }}>{t.n}</span>
                <p style={{ fontSize: 16.5, lineHeight: 1.56, flex: 1 }}>{t.d}</p>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: "var(--graphite)", borderTop: "1px solid var(--rule-soft)", paddingTop: "var(--s2)", letterSpacing: ".04em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t.f}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "var(--s6)", display: "flex", gap: "var(--s3)", flexWrap: "wrap" }}>
            <Cta href="/instruments">Tester mes décisions · les instruments</Cta>
            <Link href="/dossiers" className="tlink" style={{ alignSelf: "center" }}>Six dossiers où personne ne tenait la carte</Link>
          </div>

          {/* Le pont : les offres, lues à travers la grille */}
          <div style={{ marginTop: "var(--s8)", borderTop: "1px solid var(--rule)", paddingTop: "var(--s6)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "var(--s5)" }}>
            <div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--seal)", marginBottom: 10 }}>Vous êtes fragile</div>
              <p className="muted small" style={{ marginBottom: 14 }}>Un mandat vous ramène vers le robuste, et vous y tient. C&apos;est la gouvernance.</p>
              <Link href="/mandats" className="tlink">Les mandats</Link>
            </div>
            <div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--graphite)", marginBottom: 10 }}>Vous êtes robuste</div>
              <p className="muted small" style={{ marginBottom: 14 }}>Vous ne perdez pas, mais vous ne construisez pas. La Croissance est le pari asymétrique.</p>
              <Link href="/croissance" className="tlink">La Croissance</Link>
            </div>
            <div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--seal)", marginBottom: 10 }}>C&apos;est déjà en cours</div>
              <p className="muted small" style={{ marginBottom: 14 }}>Conflit, contrôle, divorce, cession qui dérape. On prend la ligne.</p>
              <Link href="/la-cellule" className="tlink">La Cellule</Link>
            </div>
          </div>
        
        </div>
      </section>

      {/* ─────────── LES DEUX TEMPÉRATURES ─────────── */}
      
      {/* ═══ LES INTERVENTIONS — le mur des dossiers, façon études de cas ═══ */}
      <section className="sec sec--alt" id="interventions">
        <div className="wrap">
          <Eyebrow piece="LES INTERVENTIONS">Six dossiers où personne ne tenait la carte</Eyebrow>
          <h2 style={{ maxWidth: "24ch" }}>Des situations réelles. Des chiffres caviardés. Des leçons intactes.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 1, background: "var(--rule)", border: "1px solid var(--rule)", marginTop: "var(--s6)" }}>
            {dossiers.map((d) => (
              <Link key={d.slug} href={`/dossiers/${d.slug}`} style={{ background: "var(--paper)", padding: "var(--s4)", display: "flex", flexDirection: "column", gap: 12, minHeight: 250, textDecoration: "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="mono" style={{ color: "var(--seal)", fontWeight: 700 }}>{d.ref}</span>
                  <span className="mono" style={{ fontSize: 9.5, border: "1.5px solid var(--seal)", color: "var(--seal)", padding: "4px 9px", transform: "rotate(-2deg)" }}>{d.classification}</span>
                </div>
                <h3 style={{ fontSize: 19 }}>{d.titre}</h3>
                <p className="muted" style={{ fontSize: 15, flex: 1 }}>{d.cygne}</p>
                <p className="mono" style={{ fontSize: 10.5, color: "var(--graphite)", borderTop: "1px solid var(--rule-soft)", paddingTop: 12, textTransform: "none", letterSpacing: ".02em", lineHeight: 1.7 }}>{d.cout}</p>
                <span className="mono" style={{ color: "var(--seal)", fontWeight: 700 }}>Lire l&apos;extrait →</span>
              </Link>
            ))}
          </div>
          <p className="muted small" style={{ marginTop: "var(--s4)", maxWidth: "70ch" }}>
            Trames réelles, données d&apos;illustration, éléments identifiants caviardés. Ces pièces montrent la méthode, pas des dossiers clients authentiques.
          </p>
        </div>
      </section>

      {/* ═══ L'ÉQUIPE D'INTERVENTION ═══ */}
      <section className="sec" id="equipe">
        <div className="wrap">
          <Eyebrow piece="L'ÉQUIPE D'INTERVENTION">Un noyau, un banc de spécialistes</Eyebrow>
          <h2 style={{ maxWidth: "22ch" }}>La carte est tenue par des visages, pas par un logo.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "var(--s4)", marginTop: "var(--s6)" }}>
            {equipeIntervention.noyau.map((m) => (
              <div key={m.nom} style={{ borderTop: "2px solid var(--ink)", paddingTop: "var(--s3)" }}>
                <div className="mono" style={{ color: "var(--seal)", marginBottom: 8, fontWeight: 700 }}>{m.role}</div>
                <h3>{m.nom}</h3>
                <p className="muted" style={{ fontSize: 15.5, marginTop: 8 }}>{m.spec}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "var(--s6)", borderTop: "1px solid var(--rule)", paddingTop: "var(--s5)" }}>
            <span className="mono" style={{ color: "var(--graphite-lt)" }}>MOBILISABLES SELON LE DOSSIER</span>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "var(--s3)", marginTop: "var(--s3)" }}>
              {equipeIntervention.banc.map((b) => (
                <div key={b.spec} style={{ background: "var(--paper-2)", border: "1px solid var(--rule)", padding: "18px 20px" }}>
                  <b style={{ fontSize: 15.5 }}>{b.spec}</b>
                  <div className="mono" style={{ fontSize: 10, color: "var(--graphite-lt)", marginTop: 6 }}>{b.quand}</div>
                </div>
              ))}
            </div>
            <p className="muted small" style={{ marginTop: "var(--s4)", maxWidth: "64ch" }}>{equipeIntervention.note}</p>
          </div>
        </div>
      </section>

<section className="sec dark">
        <div className="wrap">
          <Eyebrow piece="PIÈCE 04">Les deux températures</Eyebrow>
          <div className="claim" style={{ marginBottom: "var(--s6)" }}>
            Ce qui vous ruinera a été signé <em>bien avant la crise.</em>
          </div>
          <div className="col">
            <p className="muted">La caution paraphée en 2019 sans la lire. Le régime matrimonial jamais retouché. La holding jamais montée. Le pacte jamais signé parce que « entre nous, ça se passait bien ».</p>
            <p className="muted">Quand vous décrochez le téléphone, <strong style={{ color: "var(--paper)" }}>l&apos;essentiel de votre marge de manœuvre est déjà consommé.</strong> La crise n&apos;a pas créé votre exposition. Elle l&apos;a révélée.</p>
            <p className="muted">C&apos;est pour cela que ce cabinet vend une radiographie à des dirigeants qui vont très bien. Et c&apos;est pour cela qu&apos;il faut la faire maintenant, pendant que les décisions vous appartiennent encore.</p>
          </div>
          <div style={{ marginTop: "var(--s6)", display: "flex", gap: "var(--s3)", flexWrap: "wrap" }}>
            <Cta variant="inv" href="/mandats">Les mandats · sur candidature</Cta>
            <Cta variant="seal" href="/la-cellule">La Cellule · situation en cours</Cta>
          </div>
        </div>
      </section>

      <Refus />
      <Appel />
    </>
  );
}