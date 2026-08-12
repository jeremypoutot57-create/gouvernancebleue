import type { Metadata } from "next";
import { Eyebrow, Rail, Cta, Appel } from "@/components/ui";
import { carteIntro, blocsCarte, carteRegle } from "@/content/carte";

export const metadata: Metadata = {
  title: "La Carte",
  description:
    "Une page, sept blocs, relue à chaque séance. Le seul document qui montre l'ensemble : décisions ouvertes, exposition personnelle, irréversible, délais qui courent.",
};

export default function Page() {
  return (
    <>
      <section className="sec--top sec has-rail">
        <div className="wrap">
          <Rail><b>règle</b> la carte vous appartient. Elle reste chez vous si le mandat s&apos;arrête.</Rail>
          <Eyebrow piece="LE LIVRABLE">La Carte</Eyebrow>
          <h1 style={{ maxWidth: "13ch", marginBottom: "var(--s5)" }}>Une page. Sept blocs. Relue à chaque séance.</h1>
          <div className="col">
            {carteIntro.texte.map((t, i) => (
              <p key={i} className={i === 0 ? "lede" : "muted"}>{t}</p>
            ))}
          </div>

          <div className="rows" style={{ marginTop: "var(--s7)" }}>
            {blocsCarte.map((b) => (
              <div key={b.n} className="row g-carte">
                <div style={{ fontFamily: "var(--display)", fontSize: 28, fontWeight: 700, color: "var(--seal)", fontVariantNumeric: "tabular-nums" }}>{b.n}</div>
                <div>
                  <h3 style={{ marginBottom: "var(--s2)" }}>{b.titre}</h3>
                  <p className="muted small">{b.desc}</p>
                </div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11.5, lineHeight: 1.85, color: "var(--graphite)", paddingTop: 6 }}>
                  <b style={{ display: "block", color: "var(--ink)", fontSize: 9.5, letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 8 }}>Sortie</b>
                  {b.sortie}
                </div>
              </div>
            ))}
          </div>

          <div style={{ border: "1px solid var(--seal)", padding: "var(--s5)", marginTop: "var(--s7)", background: "var(--paper-2)" }}>
            <p style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: "clamp(19px,2.2vw,25px)", lineHeight: 1.3, letterSpacing: "-.02em", color: "var(--seal)", maxWidth: "48ch" }}>
              {carteRegle}
            </p>
          </div>

          <div style={{ marginTop: "var(--s6)", display: "flex", gap: "var(--s3)", flexWrap: "wrap" }}>
            <Cta href="/mandats">Les mandats</Cta>
            <Cta variant="ghost" href="/dossiers">Six dossiers où personne ne tenait la carte</Cta>
          </div>
        </div>
      </section>
      <Appel />
    </>
  );
}
