import Link from "next/link";
import { site } from "@/content/site";
import type { Classification } from "@/content/dossiers";

export function Eyebrow({ piece, children }: { piece: string; children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span className="pc">{piece}</span> {children}
    </div>
  );
}

export function Rail({ children }: { children: React.ReactNode }) {
  return <div className="note-m">{children}</div>;
}

export function Stamp({ c }: { c: Classification }) {
  const cls = c === "FRAGILE" ? "st-f" : c === "ROBUSTE" ? "st-r" : "st-a";
  return <span className={`stamp ${cls}`}>{c}</span>;
}

export function Cta({
  variant = "ink",
  children,
  href,
}: {
  variant?: "ink" | "ghost" | "seal" | "inv";
  children: React.ReactNode;
  href: string;
}) {
  const v = variant === "ink" ? "" : `btn--${variant}`;
  const ext = href.startsWith("http") || href.startsWith("tel");
  const cls = `btn ${v}`;
  if (ext)
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener">
        {children} <span className="arw">→</span>
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {children} <span className="arw">→</span>
    </Link>
  );
}

/** Le bloc d'appel. Répété en bas de chaque page, jamais concurrencé. */
export function Appel() {
  return (
    <section className="dark sec">
      <div className="wrap">
        <Eyebrow piece="L'ACTE">Quinze minutes</Eyebrow>
        <h2 style={{ maxWidth: "17ch", marginBottom: "var(--s5)" }}>
          Quinze minutes pour savoir s&apos;il y a un mandat.
        </h2>
        <p className="muted" style={{ maxWidth: "52ch", fontSize: 19, marginBottom: "var(--s6)" }}>
          Un appel. Pas une présentation, pas une plaquette. Vous décrivez la décision qui vous empêche de dormir, et
          l&apos;on détermine ensemble s&apos;il y a quelque chose à faire, ou s&apos;il n&apos;y a rien.
        </p>
        <div style={{ display: "flex", gap: "var(--s3)", flexWrap: "wrap", alignItems: "center" }}>
          <Cta variant="inv" href={site.contact.cal}>
            Réserver l&apos;appel découverte
          </Cta>
          <a href={site.contact.telHref} className="tlink" style={{ color: "var(--seal-lt)", borderColor: "var(--seal-lt)" }}>
            Situation en cours · {site.contact.tel}
          </a>
        </div>
        <p
          className="muted"
          style={{ marginTop: "var(--s6)", fontFamily: "var(--mono)", fontSize: 11.5, lineHeight: 2 }}
        >
          La réservation pose trois questions avant de confirmer le créneau : chiffre d&apos;affaires, pouvoir de
          décision, et une question ouverte obligatoire : «&nbsp;Quelle décision vous empêche de dormir ?&nbsp;»
          <br />
          Sans réponse, pas de créneau. Ou écrivez à{" "}
          <a href={`mailto:${site.contact.email}`} style={{ color: "var(--paper)" }}>
            {site.contact.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}

/** Le refus. Le signal de confiance le plus fort dont dispose ce cabinet. */
export function Refus() {
  const items = [
    "Il ne prend pas de mandat en dessous d'un million d'euros de chiffre d'affaires. Les outils sont surdimensionnés, et le coût ne se justifie pas.",
    "Il ne travaille pas avec quelqu'un qui n'a pas le pouvoir de décider. Tenir la carte devant un exécutant est une dépense inutile pour tout le monde.",
    "Il ne fait pas d'accompagnement subventionné, ni de dispositif financé. Un regard payé par un tiers cesse d'être un regard.",
    "Il ne fournit pas d'exécutant. Si vous cherchez quelqu'un qui applique vos décisions, ce n'est pas ce poste-là. Ce poste-là consiste à les préparer, et à vous dire quand elles sont mauvaises.",
    "Il ne fait ni communication de crise, ni gestion de réputation, ni relations presse. C'est un autre métier, exercé par d'autres gens.",
    "Il n'intervient pas sur les crises de trésorerie. Si l'entreprise ne peut plus payer ce qu'elle doit, c'est le métier des administrateurs et mandataires judiciaires, et des avocats en procédures collectives. Ils le font mieux, et je vous mets en relation le jour même.",
  ];
  return (
    <section className="sec" style={{ background: "var(--ink)", color: "var(--paper)" }}>
      <div className="wrap">
        <div className="eyebrow" style={{ color: "var(--graphite-lt)" }}>
          <span className="pc" style={{ color: "var(--seal-lt)" }}>
            LE REFUS
          </span>{" "}
          Ce que ce cabinet ne fait pas
        </div>
        <h2 style={{ color: "var(--paper)", marginBottom: "var(--s5)" }}>Ce que ce cabinet ne fait pas.</h2>
        <ul style={{ listStyle: "none", maxWidth: "72ch" }}>
          {items.map((t, i) => (
            <li
              key={i}
              style={{
                padding: "var(--s3) 0",
                borderBottom: "1px solid var(--rule-inv-soft)",
                borderTop: i === 0 ? "1px solid var(--rule-inv-soft)" : undefined,
                display: "flex",
                gap: "var(--s3)",
                fontSize: 17.5,
                lineHeight: 1.56,
                color: "var(--graphite-lt)",
              }}
            >
              <span style={{ fontFamily: "var(--mono)", color: "var(--seal-lt)", fontWeight: 700 }}>×</span>
              {t}
            </li>
          ))}
        </ul>
        <p
          style={{
            marginTop: "var(--s5)",
            fontFamily: "var(--mono)",
            fontSize: 12,
            color: "var(--graphite-lt)",
            lineHeight: 1.9,
            maxWidth: "62ch",
          }}
        >
          Ce cabinet prend un nombre limité de mandats. Ce n&apos;est pas une posture de rareté, c&apos;est une
          contrainte de format : on ne tient pas trente cartes à la fois. Au-delà, on produit des comptes rendus.
        </p>
      </div>
    </section>
  );
}
