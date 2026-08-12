/* Figures dessinées de la maison Gouvernance — sobres, techniques, haut de gamme. */
const L = { fontFamily: "var(--mono)", fontWeight: 700, fontSize: 12, letterSpacing: ".06em", fill: "var(--paper)" } as const;
const Li = { ...L, fill: "var(--ink)" } as const;
const S = { fontFamily: "var(--mono)", fontSize: 9.5, letterSpacing: ".04em", fill: "var(--graphite-lt)" } as const;

export function FigFrame({ n, titre, sous, children }: { n: string; titre: string; sous?: string; children: React.ReactNode }) {
  return (
    <figure style={{ background: "var(--paper-2, var(--paper-4))", border: "1px solid var(--ink)", boxShadow: "8px 8px 0 rgba(0,0,0,.45)", padding: "var(--s4)", margin: 0 }}>
      <figcaption className="mono" style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--rule)", paddingBottom: 12, marginBottom: 12, color: "var(--graphite)" }}>
        <span><b style={{ color: "var(--ink)" }}>{n}</b> · {titre}</span>{sous && <span>{sous}</span>}
      </figcaption>
      {children}
    </figure>
  );
}

/** La carte : cinq conseils, un homme seul, un poste vacant. */
export function FigCarte() {
  const spots: Array<[number, number, string, string]> = [
    [90, 60, "NOTAIRE", "vos actes"],
    [370, 60, "EXPERT-CPT", "le passé"],
    [60, 210, "BANQUIER", "l'encours"],
    [400, 210, "AVOCAT", "un front"],
    [230, 40, "ASSUREUR", "des polices"],
  ];
  return (
    <svg viewBox="0 0 460 360" style={{ width: "100%", height: "auto" }} role="img" aria-label="Cinq conseillers, chacun un fragment ; le poste qui tient la carte est vacant">
      {spots.map(([x, y]) => (
        <line key={`l${x}${y}`} x1={x} y1={y + 20} x2={230} y2={185} stroke="var(--rule)" strokeWidth="1.3" strokeDasharray="5 5" />
      ))}
      {spots.map(([x, y, t, st]) => (
        <g key={t}>
          <rect x={x - 58} y={y - 18} width={116} height={40} fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.3" />
          <text x={x - 46} y={y} style={Li}>{t}</text>
          <text x={x - 46} y={y + 14} style={S}>{st}</text>
        </g>
      ))}
      <rect x={160} y={160} width={140} height={52} fill="var(--field, var(--paper))" />
      <text x={183} y={183} style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: 14, fill: "var(--paper)" }}>VOUS, SEUL</text>
      <text x={176} y={200} style={S}>au centre, sans la carte</text>
      <line x1={230} y1={212} x2={230} y2={252} stroke="var(--seal)" strokeWidth="2" />
      <rect x={115} y={252} width={230} height={50} fill="none" stroke="var(--seal)" strokeWidth="2" />
      <text x={133} y={273} style={{ fontFamily: "var(--mono)", fontWeight: 700, fontSize: 11.5, letterSpacing: ".1em", fill: "var(--seal)" }}>LE POSTE VACANT</text>
      <text x={133} y={291} style={{ ...S, fill: "var(--seal)" }}>celui qui tient la carte entière</text>
      <text x={20} y={340} style={S}>Chacun a raison dans son cadre. Aucun n&apos;est mandaté pour l&apos;ensemble.</text>
    </svg>
  );
}

/** La doctrine : trois profils de conséquences. */
export function FigDoctrine() {
  return (
    <svg viewBox="0 0 460 300" style={{ width: "100%", height: "auto" }} role="img" aria-label="Fragile, robuste, asymétrique : trois profils de conséquences">
      {/* axe */}
      <line x1="30" y1="150" x2="430" y2="150" stroke="var(--rule)" strokeWidth="1.4" />
      <text x="30" y="24" style={S}>GAIN ↑</text><text x="30" y="290" style={S}>PERTE ↓</text>
      {/* FRAGILE : petit gain, perte sans fond */}
      <rect x="60" y="122" width="60" height="28" fill="var(--graphite-lt)" />
      <rect x="60" y="150" width="60" height="118" fill="var(--seal)" />
      <text x="58" y="112" style={{ ...Li, fontSize: 11 }}>FRAGILE</text>
      <text x="58" y="286" style={{ ...S, fill: "var(--seal)" }}>perte non bornée</text>
      {/* ROBUSTE : borné des deux côtés */}
      <rect x="200" y="116" width="60" height="34" fill="var(--graphite-lt)" />
      <rect x="200" y="150" width="60" height="34" fill="var(--graphite)" />
      <text x="196" y="106" style={{ ...Li, fontSize: 11 }}>ROBUSTE</text>
      <text x="196" y="204" style={S}>encaisse, borné</text>
      {/* ASYMÉTRIQUE : gain non borné, perte bornée */}
      <rect x="340" y="34" width="60" height="116" fill="var(--field, var(--paper))" />
      <rect x="340" y="150" width="60" height="26" fill="var(--graphite-lt)" />
      <text x="330" y="24" style={{ ...Li, fontSize: 11 }}>ASYMÉTRIQUE</text>
      <text x="336" y="196" style={S}>perte bornée, gain libre</text>
      <text x="20" y="248" style={S}></text>
      <text x="140" y="248" style={{ ...S, fill: "var(--ink)" }}>La règle d&apos;ordre : éliminer le fragile AVANT de chercher l&apos;asymétrique.</text>
    </svg>
  );
}

/** L'année de mandat : ce qui se passe concrètement. */
export function FigMandat() {
  const steps: Array<[number, string, string]> = [
    [60, "RADIOGRAPHIE", "l'état des lieux"],
    [170, "LA CARTE", "vos engagements posés"],
    [280, "LE RYTHME", "sessions + alertes"],
    [390, "LA REVUE", "on rejoue la carte"],
  ];
  return (
    <svg viewBox="0 0 460 190" style={{ width: "100%", height: "auto" }} role="img" aria-label="Le déroulé d'une année de mandat">
      <line x1="40" y1="80" x2="420" y2="80" stroke="var(--ink)" strokeWidth="1.6" />
      {steps.map(([x, t, st], i) => (
        <g key={t}>
          <circle cx={x} cy={80} r={7} fill={i === 0 ? "var(--seal)" : "var(--ink)"} />
          <text x={x - 44} y={i % 2 ? 130 : 48} style={{ ...Li, fontSize: 10.5 }}>{t}</text>
          <text x={x - 44} y={i % 2 ? 146 : 62} style={S}>{st}</text>
        </g>
      ))}
      <text x={40} y={178} style={S}>Le mandat n&apos;est pas un abonnement à des rendez-vous : c&apos;est une carte tenue, avec un rythme.</text>
    </svg>
  );
}
