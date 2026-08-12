import type { Metadata } from "next";
import { Eyebrow, Cta, Appel } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Le cabinet",
  description:
    "Jérémy Poutot. Deux masters en stratégies sociétaires et ingénierie patrimoniale. Douze ans de pratique. Grand'Place, Arras.",
};

export default function Page() {
  const f = site.fondateur;
  const creds: [string, string][] = [
    ["Formation", f.formation],
    ["Titres", f.titres],
    ["Cabinet", "Grand'Place, Arras"],
    ["Équipe", f.equipe],
    ["Exercice", f.exercice],
  ];
  return (
    <>
      <section className="sec--top sec">
        <div className="wrap">
          <Eyebrow piece="LE CABINET">Qui tient la carte</Eyebrow>
          <div className="g-cred">
            <div style={{ border: "1px solid var(--rule)", aspectRatio: "4 / 5", overflow: "hidden", background: "var(--paper-3)", boxShadow: "8px 8px 0 rgba(0,0,0,.45)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.photo} alt={f.nom} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
            <div>
              <h1 style={{ marginBottom: "var(--s4)", fontSize: "clamp(34px,4.4vw,56px)" }}>{f.nom}</h1>
              <p className="muted">
                Ingénieur patrimonial de formation, family officer de métier. Ce que je fais ici n&apos;est pas une
                extension de la gestion de patrimoine : c&apos;est ce qui la précède. Une décision de gouvernance mal prise
                détruit plus de patrimoine que n&apos;importe quelle allocation ratée.
              </p>
              <p className="muted">
                Je ne suis pas un consultant. Je m&apos;assois en face de vous, je conteste ce que vous croyez savoir, et je
                reste assez longtemps pour me tromper avec vous. Cela s&apos;appelle avoir la peau dans le jeu, et c&apos;est
                ce qui sépare quelqu&apos;un qui tient la carte d&apos;un prestataire qui rend un rapport.
              </p>

              <ul style={{ listStyle: "none", marginTop: "var(--s5)", borderTop: "1px solid var(--rule)" }}>
                {creds.map(([k, v]) => (
                  <li key={k} style={{ padding: "15px 0", borderBottom: "1px solid var(--rule-soft)", fontFamily: "var(--mono)", fontSize: 12.5, lineHeight: 1.65, display: "flex", gap: "var(--s3)" }}>
                    <span style={{ color: "var(--graphite)", flex: "none", width: 86, fontSize: 10, letterSpacing: ".1em", textTransform: "uppercase", paddingTop: 3 }}>{k}</span>
                    <span>{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="col" style={{ marginTop: "var(--s8)" }}>
            <h2 style={{ marginBottom: "var(--s3)", fontSize: "clamp(26px,3vw,38px)" }}>La preuve</h2>
            <p className="muted">
              Il n&apos;y a pas de témoignages sur ce site. Un dirigeant qui a failli tout perdre ne souhaite pas être
              identifié publiquement comme celui qui a failli tout perdre. Et fabriquer le témoignage qu&apos;on n&apos;a
              pas obtenu est la seule faute que ce métier ne pardonne jamais.
            </p>
            <p className="muted">
              À la place : <strong>six extraits de dossiers réels, caviardés.</strong> Une vraie structure, une vraie
              langue, six situations qui détruisent des entreprises saines. C&apos;est la seule preuve qu&apos;un notaire ou
              un avocat d&apos;affaires respecte, et c&apos;est la seule que je produise.
            </p>
          </div>
          <div style={{ marginTop: "var(--s5)", display: "flex", gap: "var(--s3)", flexWrap: "wrap" }}>
            <Cta href="/dossiers">Lire les six dossiers</Cta>
            <Cta variant="ghost" href="/la-carte">Voir la carte</Cta>
          </div>
        </div>
      </section>
      <Appel />
    </>
  );
}
