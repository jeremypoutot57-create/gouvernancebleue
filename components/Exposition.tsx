"use client";
import { useMemo, useState } from "react";
import { calcExposition, LEVIERS, type ExpoInput } from "@/content/instruments";
import { site } from "@/content/site";

const eur = (n: number) => n.toLocaleString("fr-FR") + " €";

function Slider({ label, value, onChange, max, step }: { label: string; value: number; onChange: (n: number) => void; max: number; step: number }) {
  return (
    <div style={{ marginBottom: "var(--s4)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
        <span style={{ fontSize: 16.5 }}>{label}</span>
        <b style={{ fontFamily: "var(--display)", fontSize: 22, fontVariantNumeric: "tabular-nums", letterSpacing: "-.02em" }}>{eur(value)}</b>
      </div>
      <input type="range" min={0} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))}
        style={{ width: "100%", accentColor: "var(--seal)", cursor: "pointer" }} aria-label={label} />
    </div>
  );
}

function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (b: boolean) => void }) {
  return (
    <button onClick={() => onChange(!value)} className="no-print"
      style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "1px solid var(--rule)", padding: "12px 16px", cursor: "pointer", font: "inherit", fontSize: 15, width: "100%", textAlign: "left", marginBottom: 8, borderLeft: value ? "3px solid var(--seal)" : "1px solid var(--rule)" }}>
      <span style={{ fontFamily: "var(--mono)", fontSize: 10, fontWeight: 700, color: value ? "var(--seal)" : "var(--graphite)", width: 28 }}>{value ? "OUI" : "NON"}</span>
      {label}
    </button>
  );
}

export default function Exposition() {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [inp, setInp] = useState<ExpoInput>({
    caution: 300000, cautionPlafonnee: false, cautionBornee: false,
    cca: 80000, garanties: 0, regime: "inconnu", residenceEngagee: false,
    patrimoineHorsEntreprise: 600000,
  });
  const set = (k: keyof ExpoInput) => (v: number | boolean | string) => setInp((s) => ({ ...s, [k]: v }));
  const res = useMemo(() => calcExposition(inp), [inp]);
  const color = res.cls === "EXPOSÉ" ? "var(--seal)" : res.cls === "CLOISONNÉ" ? "var(--graphite)" : "var(--ink)";
  const leviers = res.flags.map((f) => LEVIERS[f]).filter(Boolean).slice(0, 3);

  const mail = `mailto:${site.contact.email}?subject=${encodeURIComponent(`Exposition personnelle · ${res.cls} · ${eur(res.brut)}`)}&body=${encodeURIComponent(
    `Résultat du simulateur d'exposition :\n\nExposition brute : ${eur(res.brut)}\nClassification : ${res.cls}\n\nJe souhaite recevoir l'analyse écrite détaillée.`)}`;

  return (
    <div style={{ border: "1px solid var(--ink)", background: "var(--paper-2)", boxShadow: "6px 6px 0 rgba(0,0,0,.45)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "var(--s3) var(--s4)", borderBottom: "1px solid var(--ink)", fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--graphite)", flexWrap: "wrap", gap: 8 }}>
        <span><b style={{ color: "var(--ink)" }}>L&apos;Exposition</b> · ce que votre foyer met sur la table</span>
        <span>2 minutes · sans e-mail · rien n&apos;est transmis</span>
      </div>

      <div style={{ padding: "var(--s5)" }}>
        {step === 0 && (
          <div>
            <h3 style={{ marginBottom: "var(--s2)" }}>Les engagements</h3>
            <p className="muted" style={{ fontSize: 16, marginBottom: "var(--s5)" }}>Des ordres de grandeur suffisent. Le chiffre exact, c&apos;est le travail de la Radiographie. Vos réponses restent dans votre navigateur.</p>
            <Slider label="Caution(s) personnelle(s) signée(s)" value={inp.caution} onChange={set("caution") as (n: number) => void} max={2000000} step={10000} />
            <div style={{ marginBottom: "var(--s4)" }}>
              <Toggle label="Ma caution est plafonnée en montant" value={inp.cautionPlafonnee} onChange={set("cautionPlafonnee") as (b: boolean) => void} />
              <Toggle label="Ma caution est bornée dans le temps (date de fin)" value={inp.cautionBornee} onChange={set("cautionBornee") as (b: boolean) => void} />
            </div>
            <Slider label="Compte courant d'associé (ce que la société vous doit)" value={inp.cca} onChange={set("cca") as (n: number) => void} max={1000000} step={10000} />
            <Slider label="Autres garanties personnelles (nantissement, hypothèque, GAPD)" value={inp.garanties} onChange={set("garanties") as (n: number) => void} max={1000000} step={10000} />
            <button className="btn" onClick={() => setStep(1)} style={{ marginTop: "var(--s2)" }}>Continuer <span className="arw">→</span></button>
          </div>
        )}

        {step === 1 && (
          <div>
            <h3 style={{ marginBottom: "var(--s2)" }}>Le foyer</h3>
            <p className="muted" style={{ fontSize: 16, marginBottom: "var(--s4)" }}>C&apos;est ici que se joue la différence entre perdre son entreprise et perdre sa maison.</p>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--graphite)", marginBottom: 10 }}>Régime matrimonial</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 8, marginBottom: "var(--s4)" }}>
              {([["communaute", "Communauté légale (mariage sans contrat)"], ["separation", "Séparation de biens"], ["amenage", "Régime aménagé chez le notaire"], ["inconnu", "Je ne sais pas exactement"]] as const).map(([k, l]) => (
                <button key={k} onClick={() => set("regime")(k)}
                  style={{ border: inp.regime === k ? "1px solid var(--seal)" : "1px solid var(--rule)", borderLeft: inp.regime === k ? "3px solid var(--seal)" : "1px solid var(--rule)", background: inp.regime === k ? "var(--paper)" : "none", padding: "14px 16px", cursor: "pointer", font: "inherit", fontSize: 15, textAlign: "left" }}>
                  {l}
                </button>
              ))}
            </div>
            <Toggle label="Ma résidence principale est engagée (hypothèque, caution hypothécaire) ou détenue en commun sans protection" value={inp.residenceEngagee} onChange={set("residenceEngagee") as (b: boolean) => void} />
            <div style={{ marginTop: "var(--s4)" }}>
              <Slider label="Patrimoine du foyer HORS entreprise (épargne, immobilier)" value={inp.patrimoineHorsEntreprise} onChange={set("patrimoineHorsEntreprise") as (n: number) => void} max={3000000} step={25000} />
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: "var(--s2)" }}>
              <button className="btn btn--ghost" onClick={() => setStep(0)}>← Retour</button>
              <button className="btn" onClick={() => setStep(2)}>Voir mon exposition <span className="arw">→</span></button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--graphite)", marginBottom: "var(--s3)" }}>Ce que votre foyer a réellement sur la table</div>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--s5)", flexWrap: "wrap", marginBottom: "var(--s4)" }}>
              <div style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "clamp(40px,6vw,72px)", letterSpacing: "-.03em", fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>{eur(res.brut)}</div>
              <div style={{ border: `2.5px solid ${color}`, color, padding: "10px 20px", boxShadow: `0 0 0 4px var(--paper-2), 0 0 0 6px ${color}`, fontFamily: "var(--mono)", fontWeight: 700, fontSize: "clamp(15px,2vw,21px)", letterSpacing: ".22em", transform: "rotate(-1.6deg)" }}>{res.cls}</div>
            </div>
            <p className="muted" style={{ maxWidth: "58ch", fontSize: 17 }}>
              {res.cls === "EXPOSÉ" && <>Votre patrimoine personnel est dans la ligne de feu, résidence comprise. Si l&apos;entreprise tombe, pour n&apos;importe quelle raison, <strong style={{ color: "var(--ink)" }}>la question ne sera plus l&apos;entreprise. Ce sera votre maison.</strong></>}
              {res.cls === "CLOISONNÉ" && <>L&apos;entreprise peut être frappée sans emporter tout le foyer. Mais des brèches existent, et chacune a été signée un jour sans être relue depuis. <strong style={{ color: "var(--ink)" }}>Elles se referment aujourd&apos;hui. Pas pendant une crise.</strong></>}
              {res.cls === "VERROUILLÉ" && <>Votre foyer est correctement séparé de l&apos;outil. C&apos;est rare, et ça se perd toujours de la même façon : <strong style={{ color: "var(--ink)" }}>une signature de plus, un soir, parce que tout allait bien.</strong></>}
            </p>

            {leviers.length > 0 && (
              <div style={{ marginTop: "var(--s5)", borderTop: "1px solid var(--ink)" }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--seal)", margin: "var(--s3) 0" }}>Vos leviers, dans l&apos;ordre</div>
                {leviers.map((l, i) => (
                  <div key={l.t} style={{ padding: "var(--s3) 0", borderBottom: "1px solid var(--rule-soft)", display: "grid", gridTemplateColumns: "36px 1fr", gap: "var(--s3)" }}>
                    <div style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: 22, color: "var(--seal)" }}>{i + 1}</div>
                    <div>
                      <b style={{ fontSize: 17 }}>{l.t}</b>
                      <p className="muted" style={{ fontSize: 15.5, margin: "6px 0" }}>{l.d}</p>
                      <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--seal)" }}>{l.rev}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ marginTop: "var(--s5)", borderTop: "1px solid var(--ink)", paddingTop: "var(--s4)", display: "flex", gap: "var(--s3)", alignItems: "center", flexWrap: "wrap" }}>
              <a href={site.contact.cal} target="_blank" rel="noopener" className="btn">Verrouiller ces leviers · appel 15 min <span className="arw">→</span></a>
              <a href={mail} className="tlink">Recevoir l&apos;analyse écrite par e-mail</a>
            </div>
            <p className="muted" style={{ marginTop: "var(--s4)", fontFamily: "var(--mono)", fontSize: 11, lineHeight: 1.9 }}>
              Ceci est une esquisse sur ordres de grandeur. La Radiographie Stratégique lit vos actes réels et chiffre l&apos;exposition exacte, engagement par engagement. 3 000 € HT, se suffit à elle-même.
            </p>
            <button className="tlink" onClick={() => setStep(0)} style={{ background: "none", marginTop: "var(--s3)", cursor: "pointer" }}>Recommencer</button>
          </div>
        )}
      </div>
    </div>
  );
}
