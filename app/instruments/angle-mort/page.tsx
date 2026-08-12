import type { Metadata } from "next";
import Link from "next/link";
import AngleMort from "@/components/AngleMort";
import { Eyebrow, Rail, Appel } from "@/components/ui";

export const metadata: Metadata = {
  title: "Le Détecteur d'angle mort · Instruments",
  description: "Quinze questions sur la machine qui produit votre décision en cours. Sortie : vos trois biais actifs, et le correctif de chacun.",
};

export default function Page() {
  return (
    <>
      <section className="sec--top sec has-rail">
        <div className="wrap">
          <Rail><b>n.b.</b> un biais ne se voit jamais de l&apos;intérieur. C&apos;est sa définition, et c&apos;est pour ça qu&apos;on teste le processus.</Rail>
          <Eyebrow piece="INSTRUMENT 03">Le Détecteur d&apos;angle mort · d&apos;après Sibony</Eyebrow>
          <h1 style={{ maxWidth: "17ch", marginBottom: "var(--s4)" }}>Votre décision est peut-être bonne. La machine qui l&apos;a produite, on va voir.</h1>
          <p className="lede muted col" style={{ marginBottom: "var(--s6)" }}>
            Quinze questions, non pas sur ce que vous décidez, mais sur <strong style={{ color: "var(--ink)" }}>comment</strong> ça se
            décide. Qui a le droit de dire non. Qui a chiffré le pire. Qui gagne si vous dites oui.
          </p>
          <AngleMort />
          <p style={{ marginTop: "var(--s4)" }}><Link href="/instruments" className="tlink">← Tous les instruments</Link></p>
        </div>
      </section>
      <Appel />
    </>
  );
}
