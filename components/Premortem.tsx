"use client";
import { useState } from "react";
import { CAUSES, DECISIONS } from "@/content/instruments";
import { site } from "@/content/site";

export default function Premortem() {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [decision, setDecision] = useState<string>("");
  const [libelle, setLibelle] = useState("");
  const [notes, setNotes] = useState<Record<string, number>>({});

  const top = [...CAUSES].sort((a, b) => (notes[b.id] ?? 0) - (notes[a.id] ?? 0)).filter((c) => (notes[c.id] ?? 0) > 0).slice(0, 3);
  const done = CAUSES.every((c) => notes[c.id] !== undefined);

  const mail = `mailto:${site.contact.email}?subject=${encodeURIComponent(`Premortem · ${decision || "décision"}`)}&body=${encodeURIComponent(
    `Décision examinée : ${decision}${libelle ? ` (${libelle})` : ""}\nCauses de mort les plus probables : ${top.map((t) => t.t).join(", ")}\n\nJe souhaite recevoir l'analyse écrite et la check-list complète.`)}`;

  return (
    <div style={{ border: "1px solid var(--ink)", background: "var(--paper-2)", boxShadow: "6px 6px 0 rgba(0,0,0,.45)" }}>
      <div className="no-print" style={{ display: "flex", justifyContent: "space-between", padding: "var(--s3) var(--s4)", borderBottom: "1px solid var(--ink)", fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--graphite)", flexWrap: "wrap", gap: 8 }}>
        <span><b style={{ color: "var(--ink)" }}>Le Premortem</b> · votre décision est morte, pourquoi ?</span>
        <span>4 minutes · sortie : votre check-list avant signature</span>
      </div>

      <div style={{ padding: "var(--s5)" }}>
        {step === 0 && (
          <div>
            <h3 style={{ marginBottom: "var(--s2)" }}>La décision sur la table</h3>
            <p className="muted" style={{ fontSize: 16, marginBottom: "var(--s4)", maxWidth: "58ch" }}>
              La méthode vient des équipes qui ne peuvent pas se permettre l&apos;erreur. Plutôt que demander « qu&apos;est-ce qui pourrait mal tourner ? », on se place dans trois ans : <strong style={{ color: "var(--ink)" }}>la décision a échoué, c&apos;est un fait. Racontez pourquoi.</strong> Face à un échec déclaré certain plutôt que possible, on identifie environ 30 % de causes en plus, et des causes plus précises. C&apos;est mesuré depuis 1989.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 8, marginBottom: "var(--s4)" }}>
              {DECISIONS.map((d) => (
                <button key={d} onClick={() => setDecision(d)}
                  style={{ border: decision === d ? "1px solid var(--seal)" : "1px solid var(--rule)", borderLeft: decision === d ? "3px solid var(--seal)" : "1px solid var(--rule)", background: decision === d ? "var(--paper)" : "none", padding: "14px 16px", cursor: "pointer", font: "inherit", fontSize: 15, textAlign: "left" }}>{d}</button>
              ))}
            </div>
            <input value={libelle} onChange={(e) => setLibelle(e.target.value)} placeholder="En une phrase, facultatif : « racheter la société X avec Y »"
              style={{ width: "100%", padding: "14px 16px", border: "1px solid var(--rule)", background: "var(--paper)", font: "inherit", fontSize: 15.5, marginBottom: "var(--s4)" }} />
            <button className="btn" disabled={!decision} onClick={() => setStep(1)} style={{ opacity: decision ? 1 : 0.4 }}>Nous sommes dans trois ans <span className="arw">→</span></button>
          </div>
        )}

        {step === 1 && (
          <div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--seal)", marginBottom: "var(--s2)" }}>Trois ans ont passé. C&apos;est un échec.</div>
            <h3 style={{ marginBottom: "var(--s2)", maxWidth: "26ch" }}>Pour chaque cause : est-ce comme ça que c&apos;est mort ?</h3>
            <p className="muted" style={{ fontSize: 15.5, marginBottom: "var(--s4)" }}>Répondez d&apos;instinct. C&apos;est l&apos;instinct qui sait.</p>
            {CAUSES.map((c) => (
              <div key={c.id} style={{ padding: "var(--s3) 0", borderBottom: "1px solid var(--rule-soft)", display: "grid", gridTemplateColumns: "1fr auto", gap: "var(--s3)", alignItems: "center" }}>
                <div>
                  <b style={{ fontSize: 16.5 }}>{c.t}</b>
                  <p className="muted" style={{ fontSize: 14.5, margin: "4px 0 0" }}>{c.d}</p>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  {(["non", "possible", "probable"] as const).map((l, v) => (
                    <button key={l} onClick={() => setNotes((n) => ({ ...n, [c.id]: v }))}
                      style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: ".08em", textTransform: "uppercase", padding: "9px 12px", cursor: "pointer", font: undefined, border: notes[c.id] === v ? "1.5px solid var(--seal)" : "1px solid var(--rule)", background: notes[c.id] === v ? "var(--seal)" : "none", color: notes[c.id] === v ? "#fff" : "var(--graphite)", fontWeight: 700 }}>{l}</button>
                  ))}
                </div>
              </div>
            ))}
            <div style={{ display: "flex", gap: 12, marginTop: "var(--s4)" }}>
              <button className="btn btn--ghost" onClick={() => setStep(0)}>← Retour</button>
              <button className="btn" disabled={!done} onClick={() => setStep(2)} style={{ opacity: done ? 1 : 0.4 }}>Générer ma check-list <span className="arw">→</span></button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <div id="checklist-print">
              <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--seal)", marginBottom: "var(--s2)" }}>Check-list avant signature · {decision}{libelle ? ` · ${libelle}` : ""}</div>
              <h3 style={{ marginBottom: "var(--s3)", maxWidth: "26ch" }}>Ce qui doit être verrouillé avant votre signature.</h3>
              {top.length === 0 && <p className="muted">Vous avez répondu « non » partout. Soit la décision est exceptionnellement sûre, soit le premortem mérite d&apos;être refait à deux. Statistiquement, c&apos;est la seconde hypothèse.</p>}
              {top.map((c, i) => (
                <div key={c.id} style={{ marginBottom: "var(--s4)", borderLeft: "3px solid var(--seal)", paddingLeft: "var(--s3)" }}>
                  <b style={{ fontSize: 17 }}>{i + 1}. {c.t}</b>
                  <ul style={{ listStyle: "none", marginTop: 10 }}>
                    {c.clauses.map((cl) => (
                      <li key={cl} style={{ display: "flex", gap: 10, padding: "7px 0", fontSize: 15.5, lineHeight: 1.5 }}>
                        <span style={{ fontFamily: "var(--mono)", color: "var(--seal)", flex: "none" }}>☐</span>{cl}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="muted" style={{ fontFamily: "var(--mono)", fontSize: 10.5, lineHeight: 1.9 }}>
                Généré par le Premortem · gouvernance, Arras Patrimoine · {site.contact.tel} · Une case non cochée le jour de la signature est une décision fragile en connaissance de cause.
              </p>
            </div>

            <div className="no-print" style={{ marginTop: "var(--s4)", borderTop: "1px solid var(--ink)", paddingTop: "var(--s4)", display: "flex", gap: "var(--s3)", alignItems: "center", flexWrap: "wrap" }}>
              <button className="btn" onClick={() => window.print()}>Imprimer ma check-list <span className="arw">→</span></button>
              <a href={site.contact.cal} target="_blank" rel="noopener" className="btn btn--ghost">La passer en revue ensemble · 15 min</a>
              <a href={mail} className="tlink">Recevoir l&apos;analyse par e-mail</a>
            </div>
            <p className="muted no-print" style={{ marginTop: "var(--s3)", fontFamily: "var(--mono)", fontSize: 11, lineHeight: 1.9 }}>
              Chaque case de cette liste correspond à une clause ou un acte réel. Les rédiger est le travail de vos conseils. Vérifier que l&apos;ensemble tient, c&apos;est le mien.
            </p>
            <button className="tlink no-print" onClick={() => { setStep(0); setNotes({}); setDecision(""); setLibelle(""); }} style={{ background: "none", marginTop: "var(--s3)", cursor: "pointer" }}>Recommencer</button>
          </div>
        )}
      </div>
    </div>
  );
}
