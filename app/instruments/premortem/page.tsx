import type { Metadata } from "next";
import Link from "next/link";
import Premortem from "@/components/Premortem";
import { Eyebrow, Rail, Appel } from "@/components/ui";

export const metadata: Metadata = {
  title: "Le Premortem · Instruments",
  description: "Votre décision a échoué, nous sommes dans trois ans : pourquoi ? Générez votre check-list avant signature, personnalisée et imprimable.",
};

export default function Page() {
  return (
    <>
      <section className="sec--top sec has-rail">
        <div className="wrap">
          <div className="no-print">
            <Rail><b>n.b.</b> la check-list de bloc opératoire a fait chuter la mortalité chirurgicale. La vôtre s&apos;imprime à la fin.</Rail>
            <Eyebrow piece="INSTRUMENT 02">Le Premortem · d&apos;après Klein &amp; Gawande</Eyebrow>
            <h1 style={{ maxWidth: "17ch", marginBottom: "var(--s4)" }}>Tuez votre décision avant de la signer.</h1>
            <p className="lede muted col" style={{ marginBottom: "var(--s6)" }}>
              La bonne décision prise dans le mauvais ordre devient une mauvaise décision. Cet instrument établit
              l&apos;ordre : ce qui doit être verrouillé <strong style={{ color: "var(--ink)" }}>avant</strong> votre signature, pas après.
            </p>
          </div>
          <Premortem />
          <p className="no-print" style={{ marginTop: "var(--s4)" }}><Link href="/instruments" className="tlink">← Tous les instruments</Link></p>
        </div>
      </section>
      <div className="no-print"><Appel /></div>
    </>
  );
}
