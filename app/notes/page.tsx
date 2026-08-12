import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow, Appel } from "@/components/ui";
import { notesG } from "@/content/journal";

export const metadata: Metadata = {
  title: "Les Notes",
  description: "Le journal de bord du pôle Gouvernance : solitude décisionnelle, pactes, cautions, doctrine Fragile/Robuste/Asymétrique. Une note par semaine.",
};

export default function Page() {
  const fmt = (d: string) => new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  return (
    <>
      <section className="sec--top sec">
        <div className="wrap">
          <Eyebrow piece="LES NOTES">Le journal de bord · une note par semaine</Eyebrow>
          <h1 style={{ maxWidth: "17ch" }}>Ce qu&apos;on écrit<br />entre deux dossiers.</h1>
          <p className="lede muted" style={{ marginTop: "var(--s4)", maxWidth: "62ch" }}>
            Pas d&apos;astuces, pas de conseils en cinq points. Des observations tirées des dossiers, la doctrine, et les
            mécanismes qui exposent un dirigeant sans qu&apos;il le voie. Publiées chaque mardi, archivées ici.
          </p>
        </div>
      </section>
      <section className="sec sec--alt">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <div style={{ borderTop: "1px solid var(--ink)" }}>
            {notesG.map((n) => (
              <Link key={n.slug} href={`/notes/${n.slug}`} style={{ display: "block", padding: "var(--s4) 0", borderBottom: "1px solid var(--rule)", textDecoration: "none" }}>
                <div className="mono" style={{ color: "var(--graphite-lt)", marginBottom: 8 }}>{fmt(n.date)}</div>
                <h3 style={{ fontSize: "clamp(20px,2vw,26px)" }}>{n.titre}</h3>
                <p className="muted" style={{ marginTop: 8, maxWidth: "64ch" }}>{n.chapeau}</p>
                <span className="mono" style={{ color: "var(--seal)", fontWeight: 700, marginTop: 10, display: "inline-block" }}>Lire →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Appel />
    </>
  );
}
