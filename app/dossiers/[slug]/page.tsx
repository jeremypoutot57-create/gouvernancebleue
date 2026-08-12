import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Eyebrow, Stamp, Cta, Appel } from "@/components/ui";
import { dossiers, getDossier } from "@/content/dossiers";

export function generateStaticParams() {
  return dossiers.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = getDossier(slug);
  if (!d) return {};
  return { title: d.titre, description: d.accroche };
}

/** Rend les blocs caviardés sans dangerouslySetInnerHTML. */
function Caviarde({ t }: { t: string }) {
  return (
    <>
      {t.split(/(█+)/g).map((seg, i) =>
        seg.startsWith("█") ? (
          <span key={i} className="red">{seg}</span>
        ) : (
          <span key={i}>{seg}</span>
        )
      )}
    </>
  );
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = getDossier(slug);
  if (!d) notFound();

  const autres = dossiers.filter((x) => x.slug !== d.slug);

  return (
    <>
      <section className="sec--top sec">
        <div className="wrap">
          <Eyebrow piece={d.cygne.toUpperCase()}>Extrait de dossier · Réf. {d.ref}</Eyebrow>
          <h1 style={{ maxWidth: "18ch", marginBottom: "var(--s4)" }}>{d.titre}</h1>
          <p className="lede muted col" style={{ marginBottom: "var(--s7)" }}>{d.accroche}</p>

          <div className="dossier" style={{ maxWidth: 860 }}>
            <div className="do-hd">
              <span><b>Radiographie Stratégique</b> · synthèse d&apos;exposition · {d.page}</span>
              <span>Réf. {d.ref} · confidentiel</span>
            </div>
            <div className="do-body">
              <div className="do-meta">
                {d.meta.map((m) => (
                  <div key={m.k}>
                    <span className="k">{m.k}</span>
                    <Caviarde t={m.v} />
                  </div>
                ))}
              </div>

              <div className="do-h5">Synthèse</div>
              <p><Caviarde t={d.synthese} /></p>

              <div className="do-h5">Observations prioritaires</div>
              <div className="do-obs">
                {d.observations.map((o) => (
                  <p key={o.n}>
                    <span className="n">{o.n}</span>
                    <Caviarde t={o.texte} />
                  </p>
                ))}
              </div>

              <div className="do-h5">Chiffrage</div>
              <p className="muted"><Caviarde t={d.cout} /></p>

              <div className="do-h5">Classification du système de décision</div>
              <div style={{ display: "flex", alignItems: "center", gap: "var(--s4)", flexWrap: "wrap", marginTop: "var(--s2)" }}>
                <Stamp c={d.classification} />
                <p className="muted" style={{ margin: 0, fontSize: 14.5, maxWidth: "44ch", fontFamily: "var(--mono)" }}>{d.axes}</p>
              </div>
            </div>
            <div className="do-ft">
              Trame réelle du livrable. Données d&apos;illustration : tout élément nominatif ou chiffré identifiant est
              caviardé ou remplacé. Un dossier réel compte 12 à 16 pages.
            </div>
          </div>

          <div style={{ borderLeft: "3px solid var(--seal)", paddingLeft: "var(--s4)", marginTop: "var(--s7)", maxWidth: "54ch" }}>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--seal)", marginBottom: "var(--s2)" }}>Ce que ce dossier enseigne</div>
            <p style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: "clamp(20px,2.3vw,27px)", lineHeight: 1.28, letterSpacing: "-.02em" }}>{d.lecon}</p>
          </div>

          <div style={{ marginTop: "var(--s6)", display: "flex", gap: "var(--s3)", flexWrap: "wrap" }}>
            <Cta href="/radiographie">Où en suis-je ? · 12 questions</Cta>
            <Cta variant="ghost" href="/la-cellule">Si c&apos;est déjà en cours</Cta>
          </div>

          <div style={{ marginTop: "var(--s8)", borderTop: "1px solid var(--rule)", paddingTop: "var(--s4)" }}>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--graphite)", marginBottom: "var(--s3)" }}>Les cinq autres dossiers</div>
            <div style={{ display: "flex", gap: "var(--s3) var(--s5)", flexWrap: "wrap" }}>
              {autres.map((a) => (
                <Link key={a.slug} href={`/dossiers/${a.slug}`} className="tlink">{a.cygne}</Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Appel />
    </>
  );
}
