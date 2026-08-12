import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow, Rail, Appel } from "@/components/ui";

export const metadata: Metadata = {
  title: "Les Instruments",
  description:
    "Quatre instruments gratuits, sans e-mail : chiffrer votre exposition personnelle, tuer votre décision avant de la signer, détecter vos angles morts, classer votre système de décision.",
};

const OUTILS = [
  { href: "/instruments/exposition", n: "01", t: "L'Exposition", a: "d'après Taleb", d: "Le chiffre que personne ne vous a jamais montré : ce que votre foyer met réellement sur la table. Cautions, régime matrimonial, garanties.", sortie: "Un montant en euros · tampon EXPOSÉ / CLOISONNÉ / VERROUILLÉ · vos leviers classés par réversibilité", duree: "2 min" },
  { href: "/instruments/premortem", n: "02", t: "Le Premortem", a: "d'après Klein & Gawande", d: "Nous sommes dans trois ans, votre décision a échoué. Racontez pourquoi. Face à un échec déclaré certain, on trouve plus de causes, et des causes plus précises. Mesuré depuis 1989.", sortie: "Votre check-list avant signature, personnalisée, imprimable", duree: "4 min" },
  { href: "/instruments/angle-mort", n: "03", t: "Le Détecteur d'angle mort", a: "d'après Sibony", d: "On ne teste pas votre décision, on teste la machine qui la produit : qui a cherché le contraire, qui a chiffré le pire, qui gagne si vous dites oui.", sortie: "Vos 3 biais actifs, avec le mécanisme de correction de chacun", duree: "3 min" },
  { href: "/radiographie", n: "04", t: "La Radiographie", a: "la grille du cabinet", d: "Votre système de décision, classé sur quatre axes : contradiction, réversibilité, exposition, optionalité.", sortie: "Tampon FRAGILE / ROBUSTE / ASYMÉTRIQUE · vos quatre axes mesurés", duree: "3 min" },
];

export default function Page() {
  return (
    <>
      <section className="sec--top sec has-rail">
        <div className="wrap">
          <Rail><b>règle</b> le verdict s&apos;affiche sans e-mail. Aucune réponse ne quitte votre navigateur.</Rail>
          <Eyebrow piece="LES INSTRUMENTS">Quatre outils, quatre maîtres</Eyebrow>
          <h1 style={{ maxWidth: "16ch", marginBottom: "var(--s5)" }}>Testez vos décisions<br />avant qu&apos;elles ne vous testent.</h1>
          <div className="col">
            <p className="lede muted">
              Tout le monde a une plaquette. Personne n&apos;a d&apos;instruments. Ceux-ci appliquent à votre situation
              réelle les méthodes de Taleb, Klein, Gawande et Sibony, et chacun vous laisse repartir avec quelque chose :
              un chiffre, une check-list, une carte de vos angles morts.
            </p>
            <p className="muted">
              Gratuits, sans compte, sans e-mail. L&apos;analyse écrite détaillée, elle, s&apos;envoie par e-mail si vous
              la demandez. C&apos;est vous qui décidez, ce qui est cohérent avec le reste de la maison.
            </p>
          </div>

          <div className="rows" style={{ marginTop: "var(--s7)" }}>
            {OUTILS.map((o) => (
              <Link key={o.href} href={o.href} className="row g-carte" style={{ textDecoration: "none" }}>
                <div style={{ fontFamily: "var(--display)", fontSize: 28, fontWeight: 700, color: "var(--seal)", fontVariantNumeric: "tabular-nums" }}>{o.n}</div>
                <div>
                  <h3 style={{ marginBottom: 6 }}>{o.t} <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: ".1em", color: "var(--graphite)", fontWeight: 400, textTransform: "uppercase", marginLeft: 8 }}>{o.a} · {o.duree}</span></h3>
                  <p className="muted small" style={{ maxWidth: "56ch" }}>{o.d}</p>
                </div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, lineHeight: 1.85, color: "var(--graphite)", paddingTop: 6 }}>
                  <b style={{ display: "block", color: "var(--ink)", fontSize: 9.5, letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 8 }}>Vous repartez avec</b>
                  {o.sortie}
                </div>
              </Link>
            ))}
          </div>

          <p className="muted" style={{ marginTop: "var(--s5)", fontFamily: "var(--mono)", fontSize: 11.5, lineHeight: 2 }}>
            En préparation : le Test de Bruit, d&apos;après Kahneman. Le même cas jugé deux fois, et la mesure de l&apos;écart.
          </p>
        </div>
      </section>
      <Appel />
    </>
  );
}
