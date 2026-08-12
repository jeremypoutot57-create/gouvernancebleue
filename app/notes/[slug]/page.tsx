import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Eyebrow, Appel } from "@/components/ui";
import { notesG, noteBySlug } from "@/content/journal";
import { site } from "@/content/site";

export function generateStaticParams() {
  return notesG.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const n = noteBySlug(slug);
  if (!n) return {};
  return { title: n.titre, description: n.chapeau };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = noteBySlug(slug);
  if (!n) notFound();
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Article",
    headline: n.titre, description: n.chapeau, datePublished: n.date,
    author: { "@type": "Person", name: "Jérémy Poutot", jobTitle: "Ingénieur patrimonial, expert en stratégie sociétaire" },
    publisher: { "@type": "Organization", name: "Arras Patrimoine" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="sec--top sec">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <Eyebrow piece="LES NOTES">{new Date(n.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</Eyebrow>
          <h1 style={{ maxWidth: "20ch" }}>{n.titre}</h1>
          <p className="lede muted" style={{ marginTop: "var(--s4)", maxWidth: "60ch" }}>{n.chapeau}</p>
          <div style={{ marginTop: "var(--s5)", borderTop: "1px solid var(--rule)", paddingTop: "var(--s5)" }}>
            {n.corps.split(/\n\n+/).map((p, i) => (
              <p key={i} style={{ marginBottom: "var(--s3)", maxWidth: "68ch", fontSize: 18, lineHeight: 1.62, whiteSpace: "pre-line" }}>
                {p.replace(/\*\*/g, "")}
              </p>
            ))}
          </div>
          <div style={{ marginTop: "var(--s6)", padding: "var(--s4)", background: "var(--paper-2)", border: "1px solid var(--rule)" }}>
            <p style={{ maxWidth: "56ch", marginBottom: 16 }}>La suite de cette note se joue sur votre propre carte. Quinze minutes pour savoir s&apos;il y a un mandat.</p>
            <a className="btn" href={site.contact.cal} target="_blank" rel="noopener">Réserver l&apos;appel →</a>
          </div>
          <p style={{ marginTop: "var(--s5)" }}><Link href="/notes" className="tlink">← Toutes les notes</Link></p>
        </div>
      </article>
      <Appel />
    </>
  );
}
