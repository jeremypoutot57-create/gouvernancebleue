import type { Metadata } from "next";
import Link from "next/link";
import Exposition from "@/components/Exposition";
import { Eyebrow, Rail, Appel } from "@/components/ui";

export const metadata: Metadata = {
  title: "L'Exposition · Instruments",
  description: "Chiffrez ce que votre foyer met réellement sur la table : cautions, régime matrimonial, garanties. Verdict immédiat, sans e-mail.",
};

export default function Page() {
  return (
    <>
      <section className="sec--top sec has-rail">
        <div className="wrap">
          <Rail><b>n.b.</b> au dossier R-2288, le dirigeant estimait son exposition à moins de la moitié du chiffre réel.</Rail>
          <Eyebrow piece="INSTRUMENT 01">L&apos;Exposition · d&apos;après Taleb</Eyebrow>
          <h1 style={{ maxWidth: "16ch", marginBottom: "var(--s4)" }}>Que perd votre foyer si l&apos;entreprise tombe ?</h1>
          <p className="lede muted col" style={{ marginBottom: "var(--s6)" }}>
            Pas l&apos;entreprise. <strong style={{ color: "var(--ink)" }}>Votre foyer.</strong> La caution signée en 2019, le compte
            courant, le régime matrimonial jamais réexaminé. Deux minutes pour voir le chiffre que personne ne consolide jamais.
          </p>
          <Exposition />
          <p style={{ marginTop: "var(--s4)" }}><Link href="/instruments" className="tlink">← Tous les instruments</Link></p>
        </div>
      </section>
      <Appel />
    </>
  );
}
