"use client";
import { useCallback, useEffect, useState } from "react";
import { AXES, questions, narratifs, classer, type AxeKey, type Classe } from "@/content/radiographie";
import { site } from "@/content/site";

/** État client uniquement. Aucun localStorage, aucune persistance, aucun compte. */
export default function Radiographie() {
  const [phase, setPhase] = useState<"intro" | "quiz" | "res">("intro");
  const [i, setI] = useState(0);
  const [ans, setAns] = useState<number[]>([]);
  const [cls, setCls] = useState<Classe>("FRAGILE");

  const pick = useCallback(
    (v: number) => {
      const next = [...ans];
      next[i] = v;
      setAns(next);
      if (i < questions.length - 1) setI(i + 1);
      else {
        setCls(classer(next.reduce((a, b) => a + b, 0)));
        setPhase("res");
      }
    },
    [ans, i]
  );

  const back = useCallback(() => {
    if (i > 0) {
      setAns(ans.slice(0, -1));
      setI(i - 1);
    }
  }, [ans, i]);

  useEffect(() => {
    if (phase !== "quiz") return;
    const h = (e: KeyboardEvent) => {
      if (["1", "2", "3"].includes(e.key)) pick(Number(e.key) - 1);
      if (e.key === "ArrowLeft") back();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [phase, pick, back]);

  const per: Record<AxeKey, number[]> = { C: [], R: [], E: [], O: [] };
  questions.forEach((q, k) => { if (ans[k] !== undefined) per[q.ax].push(ans[k]); });

  const stampColor = cls === "FRAGILE" ? "var(--seal)" : cls === "ROBUSTE" ? "var(--graphite)" : "var(--ink)";

  return (
    <div style={{ border: "1px solid var(--ink)", background: "var(--paper-2)", boxShadow: "6px 6px 0 rgba(0,0,0,.45)", marginTop: "var(--s6)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "var(--s3) var(--s4)", borderBottom: "1px solid var(--ink)", fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--graphite)", gap: "var(--s3)", flexWrap: "wrap" }}>
        <span><b style={{ color: "var(--ink)" }}>Radiographie</b> · système de décision</span>
        <span>{phase === "res" ? `Résultat : ${cls}` : "12 questions · 3 minutes · sans e-mail"}</span>
      </div>

      <div style={{ padding: "var(--s6) var(--s5)" }}>
        {phase === "intro" && (
          <div style={{ textAlign: "center", maxWidth: "56ch", margin: "0 auto" }}>
            <h3 style={{ marginBottom: "var(--s3)" }}>Votre système de décision est-il fragile, robuste ou asymétrique&nbsp;?</h3>
            <p className="muted" style={{ marginBottom: "var(--s5)", fontSize: 17 }}>
              Douze questions sur la contradiction, la réversibilité, l&apos;exposition et l&apos;optionalité. Le résultat
              s&apos;affiche immédiatement. Aucune adresse n&apos;est demandée pour l&apos;obtenir. Répondez honnêtement :
              un diagnostic complaisant ne sert à rien.
            </p>
            <button className="btn" onClick={() => setPhase("quiz")}>
              Lancer la radiographie <span className="arw">→</span>
            </button>
          </div>
        )}

        {phase === "quiz" && (
          <div>
            <div key={i} style={{ animation: "none" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: ".2em", textTransform: "uppercase", color: "var(--seal)", marginBottom: "var(--s3)" }}>
                {AXES[questions[i].ax]} · axe {(["C", "R", "E", "O"] as AxeKey[]).indexOf(questions[i].ax) + 1} / 4
              </div>
              <div style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: "clamp(22px,2.6vw,32px)", lineHeight: 1.14, letterSpacing: "-.015em", maxWidth: "26ch", marginBottom: "var(--s5)" }}>
                {questions[i].q}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "var(--rule)", border: "1px solid var(--rule)", maxWidth: "66ch" }}>
                {questions[i].o.map((t, k) => (
                  <button
                    key={k}
                    onClick={() => pick(k)}
                    style={{ background: "var(--paper)", border: 0, textAlign: "left", padding: "20px var(--s3)", cursor: "pointer", fontFamily: "var(--body)", fontSize: 18, lineHeight: 1.45, color: "var(--ink)", display: "flex", gap: "var(--s3)", alignItems: "baseline" }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "var(--ink)"; e.currentTarget.style.color = "var(--paper)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "var(--paper)"; e.currentTarget.style.color = "var(--ink)"; }}
                  >
                    <span style={{ fontFamily: "var(--mono)", fontSize: 11.5, flex: "none", width: 20, fontWeight: 700, opacity: 0.6 }}>{k + 1}</span>
                    <span>{t}</span>
                  </button>
                ))}
              </div>
            </div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: "var(--graphite)", marginTop: "var(--s3)" }}>
              Clavier : 1 · 2 · 3 pour répondre, ← pour revenir
            </div>
            <div style={{ height: 2, background: "var(--rule)", marginTop: "var(--s6)" }}>
              <div style={{ height: 2, background: "var(--seal)", width: `${(i / questions.length) * 100}%`, transition: "width .35s ease" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "var(--s3)", fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--graphite)" }}>
              <button onClick={back} disabled={i === 0} style={{ background: "none", border: 0, font: "inherit", color: "inherit", cursor: i === 0 ? "default" : "pointer", opacity: i === 0 ? 0 : 1 }}>
                ← Précédent
              </button>
              <span>{String(i + 1).padStart(2, "0")} / 12</span>
            </div>
          </div>
        )}

        {phase === "res" && (
          <div>
            <div
              style={{
                border: `2.5px solid ${stampColor}`, color: stampColor, display: "inline-block", padding: "14px 26px",
                boxShadow: `0 0 0 4px var(--paper-2), 0 0 0 6px ${stampColor}`,
                fontFamily: "var(--mono)", fontSize: "clamp(19px,2.8vw,28px)", fontWeight: 700, letterSpacing: ".26em",
                transform: "rotate(-1.6deg)", margin: "6px 6px var(--s5)",
              }}
            >
              {cls}
            </div>

            <div style={{ maxWidth: "60ch", fontSize: 19 }}>
              {narratifs[cls].lignes.map((l, k) => (
                <p key={k} dangerouslySetInnerHTML={{ __html: l }} />
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 1, background: "var(--rule)", border: "1px solid var(--rule)", margin: "var(--s6) 0" }}>
              {(Object.keys(AXES) as AxeKey[]).map((k) => {
                const s = per[k].reduce((a, b) => a + b, 0);
                const lbl = s <= 2 ? "Fragile" : s <= 4 ? "Robuste" : "Asymétrique";
                const c = s <= 2 ? "var(--seal)" : s <= 4 ? "var(--graphite)" : "var(--ink)";
                return (
                  <div key={k} style={{ background: "var(--paper)", padding: "var(--s3)" }}>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--graphite)", marginBottom: 12 }}>{AXES[k]}</div>
                    <div style={{ height: 3, background: "var(--rule)", marginBottom: 10 }}>
                      <div style={{ height: 3, background: c, width: `${(s / 6) * 100}%` }} />
                    </div>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 11.5, fontWeight: 500 }}>{s} / 6 · {lbl}</div>
                  </div>
                );
              })}
            </div>

            <div style={{ borderTop: "1px solid var(--ink)", paddingTop: "var(--s5)", display: "flex", gap: "var(--s4)", alignItems: "center", flexWrap: "wrap" }}>
              <p className="muted" style={{ fontSize: 16.5, maxWidth: "44ch", margin: 0 }}>{narratifs[cls].cta}</p>
              <a href={site.contact.cal} className="btn" target="_blank" rel="noopener">
                Réserver l&apos;appel <span className="arw">→</span>
              </a>
            </div>

            <p className="muted" style={{ marginTop: "var(--s5)", fontFamily: "var(--mono)", fontSize: 11.5, lineHeight: 1.95 }}>
              L&apos;analyse détaillée, axe par axe, avec les trois décisions à réexaminer en priorité, est envoyée par
              écrit sur demande à{" "}
              <a href={`mailto:${site.contact.email}?subject=Radiographie%20-%20${cls}`} style={{ color: "var(--seal)" }}>
                {site.contact.email}
              </a>
              .
            </p>

            <button
              className="tlink"
              style={{ background: "none", marginTop: "var(--s4)", cursor: "pointer" }}
              onClick={() => { setPhase("intro"); setI(0); setAns([]); }}
            >
              Recommencer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
