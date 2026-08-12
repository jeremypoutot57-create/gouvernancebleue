"use client";
import { useState } from "react";
import { BIAIS } from "@/content/instruments";
import { site } from "@/content/site";

/** 15 questions (5 biais × 3). Réponses : oui = 2 (protégé), partiellement = 1, non = 0 (biais actif). */
export default function AngleMort() {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [ans, setAns] = useState<Record<string, number>>({});

  const all = BIAIS.flatMap((b) => b.questions.map((q, i) => ({ b: b.id, key: `${b.id}-${i}`, q })));
  const done = all.every((x) => ans[x.key] !== undefined);
  const scores = BIAIS.map((b) => ({ b, s: b.questions.reduce((acc, _, i) => acc + (ans[`${b.id}-${i}`] ?? 0), 0) }));
  const actifs = scores.sort((a, z) => a.s - z.s).slice(0, 3).filter((x) => x.s < 5);

  const mail = `mailto:${site.contact.email}?subject=${encodeURIComponent(`Angles morts · ${actifs.map((a) => a.b.t).join(" / ") || "aucun"}`)}&body=${encodeURIComponent(
    `Biais les plus actifs sur ma décision en cours : ${actifs.map((a) => a.b.t).join(", ")}\n\nJe souhaite recevoir l'analyse écrite et les mécanismes de correction détaillés.`)}`;

  return (
    <div style={{ border: "1px solid var(--ink)", background: "var(--paper-2)", boxShadow: "6px 6px 0 rgba(0,0,0,.45)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "var(--s3) var(--s4)", borderBottom: "1px solid var(--ink)", fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--graphite)", flexWrap: "wrap", gap: 8 }}>
        <span><b style={{ color: "var(--ink)" }}>Le Détecteur d&apos;angle mort</b> · comment cette décision se prend</span>
        <span>15 questions · sur VOTRE décision en cours</span>
      </div>

      <div style={{ padding: "var(--s5)" }}>
        {step === 0 && (
          <div style={{ maxWidth: "58ch" }}>
            <h3 style={{ marginBottom: "var(--s2)" }}>On ne teste pas votre décision. On teste la machine qui la produit.</h3>
            <p className="muted" style={{ fontSize: 16.5, marginBottom: "var(--s3)" }}>
              Un biais ne se voit jamais de l&apos;intérieur : c&apos;est sa définition. Ce qu&apos;on peut voir, en revanche,
              c&apos;est le <strong style={{ color: "var(--ink)" }}>processus</strong> : qui a cherché le contraire, qui a chiffré le pire, qui gagne si vous dites oui.
            </p>
            <p className="muted" style={{ fontSize: 16, marginBottom: "var(--s4)" }}>Pensez à une décision structurante en cours, une vraie. Répondez sur elle, pas en général.</p>
            <button className="btn" onClick={() => setStep(1)}>J&apos;ai ma décision en tête <span className="arw">→</span></button>
          </div>
        )}

        {step === 1 && (
          <div>
            {all.map((x, n) => (
              <div key={x.key} style={{ padding: "var(--s3) 0", borderBottom: "1px solid var(--rule-soft)", display: "grid", gridTemplateColumns: "1fr auto", gap: "var(--s3)", alignItems: "center" }}>
                <div style={{ fontSize: 16, lineHeight: 1.5 }}>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: "var(--seal)", marginRight: 10 }}>{String(n + 1).padStart(2, "0")}</span>
                  {x.q}
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  {(["non", "en partie", "oui"] as const).map((l, v) => (
                    <button key={l} onClick={() => setAns((a) => ({ ...a, [x.key]: v }))}
                      style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: ".06em", textTransform: "uppercase", padding: "9px 11px", cursor: "pointer", border: ans[x.key] === v ? "1.5px solid var(--seal)" : "1px solid var(--rule)", background: ans[x.key] === v ? "var(--seal)" : "none", color: ans[x.key] === v ? "#fff" : "var(--graphite)", fontWeight: 700 }}>{l}</button>
                  ))}
                </div>
              </div>
            ))}
            <button className="btn" disabled={!done} onClick={() => setStep(2)} style={{ marginTop: "var(--s4)", opacity: done ? 1 : 0.4 }}>Voir mes angles morts <span className="arw">→</span></button>
          </div>
        )}

        {step === 2 && (
          <div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--seal)", marginBottom: "var(--s3)" }}>
              {actifs.length > 0 ? `${actifs.length} angle${actifs.length > 1 ? "s" : ""} mort${actifs.length > 1 ? "s" : ""} actif${actifs.length > 1 ? "s" : ""} sur cette décision` : "Processus remarquablement protégé"}
            </div>
            {actifs.length === 0 && (
              <p className="muted" style={{ maxWidth: "58ch", fontSize: 17 }}>
                Votre processus coche les protections essentielles. C&apos;est rare, et cela pose une question désagréable : ces protections existent-elles vraiment, ou avez-vous répondu ce que vous aimeriez qu&apos;il soit ? Le seul test fiable est externe.
              </p>
            )}
            {actifs.map(({ b }, i) => (
              <div key={b.id} style={{ marginBottom: "var(--s4)", borderLeft: "3px solid var(--seal)", paddingLeft: "var(--s3)" }}>
                <b style={{ fontSize: 18 }}>{i + 1}. {b.t}</b>
                <p className="muted" style={{ fontSize: 15.5, margin: "8px 0" }}>{b.mecanisme}</p>
                <div style={{ background: "var(--paper)", border: "1px solid var(--rule)", padding: "var(--s3)", fontSize: 15 }}>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 9.5, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--seal)", display: "block", marginBottom: 8 }}>Le correctif</span>
                  {b.correctif}
                </div>
              </div>
            ))}
            <div style={{ marginTop: "var(--s4)", borderTop: "1px solid var(--ink)", paddingTop: "var(--s4)", display: "flex", gap: "var(--s3)", alignItems: "center", flexWrap: "wrap" }}>
              <a href={site.contact.cal} target="_blank" rel="noopener" className="btn">Installer les correctifs · appel 15 min <span className="arw">→</span></a>
              <a href={mail} className="tlink">Recevoir l&apos;analyse par e-mail</a>
            </div>
            <p className="muted" style={{ marginTop: "var(--s3)", fontFamily: "var(--mono)", fontSize: 11, lineHeight: 1.9 }}>
              Un correctif qu&apos;on s&apos;applique à soi-même tient trois semaines. Installé dans l&apos;architecture, il tient tout seul. C&apos;est la différence entre un livre et un mandat.
            </p>
            <button className="tlink" onClick={() => { setStep(0); setAns({}); }} style={{ background: "none", marginTop: "var(--s3)", cursor: "pointer" }}>Recommencer</button>
          </div>
        )}
      </div>
    </div>
  );
}
