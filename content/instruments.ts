/**
 * Les Instruments. Trois règles non négociables :
 * 1. Le verdict s'affiche SANS e-mail. L'analyse écrite s'envoie par e-mail (capture volontaire).
 * 2. Chaque instrument produit un artefact que le dirigeant GARDE (chiffre, check-list, carte).
 * 3. Chaque verdict débouche sur UNE action suivante, personnalisée. Jamais de CTA générique.
 */

// ═══════════ L'EXPOSITION (Taleb) ═══════════

export type ExpoInput = {
  caution: number;          // montant caution personnelle €
  cautionPlafonnee: boolean;
  cautionBornee: boolean;   // bornée dans le temps
  cca: number;              // compte courant d'associé €
  garanties: number;        // nantissements, hypothèques, GAPD €
  regime: "communaute" | "separation" | "amenage" | "inconnu";
  residenceEngagee: boolean;
  patrimoineHorsEntreprise: number; // épargne + immobilier hors outil €
};

export function calcExposition(i: ExpoInput) {
  // Une caution non plafonnée couvre intérêts, frais et accessoires : majoration prudentielle.
  let caution = i.caution;
  const flags: string[] = [];
  if (i.caution > 0 && !i.cautionPlafonnee) { caution = Math.round(i.caution * 1.25); flags.push("caution-sans-plafond"); }
  if (i.caution > 0 && !i.cautionBornee) flags.push("caution-sans-terme");
  // Le CCA est un actif... qui devient créance chirographaire le jour où ça tombe.
  const cca = i.cca;
  if (cca > 0) flags.push("cca");
  const garanties = i.garanties;
  if (garanties > 0) flags.push("garanties");
  // Communauté légale : le foyer est dans la ligne de feu, résidence comprise si commune.
  const communaute = i.regime === "communaute" || i.regime === "inconnu";
  if (communaute) flags.push(i.regime === "inconnu" ? "regime-inconnu" : "communaute");
  if (i.residenceEngagee) flags.push("residence");

  const brut = caution + cca + garanties;
  const patrimoine = Math.max(i.patrimoineHorsEntreprise, 1);
  const ratio = brut / patrimoine;

  let cls: "EXPOSÉ" | "CLOISONNÉ" | "VERROUILLÉ";
  if (i.residenceEngagee || (communaute && caution > 0) || ratio > 0.6) cls = "EXPOSÉ";
  else if (ratio > 0.2 || flags.includes("caution-sans-plafond") || flags.includes("regime-inconnu")) cls = "CLOISONNÉ";
  else cls = "VERROUILLÉ";

  return { brut, ratio, cls, flags };
}

/** Les leviers, par drapeau. Chacun avec sa réversibilité : c'est elle qui déclenche l'action. */
export const LEVIERS: Record<string, { t: string; d: string; rev: string }> = {
  "caution-sans-plafond": {
    t: "Cantonner la caution",
    d: "Une caution se renégocie : plafond en montant, terme en date, assiette limitée. La banque l'accepte bien plus souvent qu'on ne le croit, surtout quand l'entreprise va bien.",
    rev: "Réversible aujourd'hui. Ne le sera plus le jour où la banque s'inquiète.",
  },
  "caution-sans-terme": {
    t: "Borner la caution dans le temps",
    d: "Une caution sans terme survit aux années, aux renouvellements de concours, et parfois à la cession elle-même. Un terme se négocie.",
    rev: "Réversible aujourd'hui, par simple avenant.",
  },
  cca: {
    t: "Sécuriser le compte courant",
    d: "En cas de difficulté, votre compte courant devient une créance ordinaire : vous passez après tout le monde. Une convention de blocage ou un remboursement programmé change son statut.",
    rev: "Réversible aujourd'hui. Gelé dès la première tension de trésorerie.",
  },
  garanties: {
    t: "Réviser l'assiette des garanties",
    d: "Nantissements et hypothèques signés il y a des années couvrent souvent des encours qui n'existent plus. Une mainlevée partielle se demande.",
    rev: "Réversible sur justificatifs. Personne ne la demandera à votre place.",
  },
  communaute: {
    t: "Réexaminer le régime matrimonial",
    d: "En communauté légale, l'entreprise et les engagements exposent les biens communs, résidence comprise. Un aménagement de régime se fait devant notaire, en quelques semaines.",
    rev: "Réversible aujourd'hui. Inopposable s'il est fait une fois la crise ouverte.",
  },
  "regime-inconnu": {
    t: "Établir votre régime matrimonial",
    d: "Vous ne savez pas sous quel régime vous êtes marié : votre exposition réelle est donc inconnue, y compris de vous. C'est la première pièce à sortir.",
    rev: "Une demande à votre notaire. Une semaine.",
  },
  residence: {
    t: "Sortir la résidence de la ligne de feu",
    d: "Déclaration d'insaisissabilité, changement de détention, levée de garantie : les outils existent, et aucun ne fonctionne rétroactivement.",
    rev: "Réversible aujourd'hui. Strictement irréversible après.",
  },
};

// ═══════════ LE PREMORTEM (Klein / Gawande) ═══════════

export const DECISIONS = [
  "Prendre un associé",
  "Racheter une entreprise",
  "Signer une caution ou une garantie",
  "Investissement lourd (locaux, machine, outil)",
  "Recruter un profil clé",
  "Céder ou transmettre",
  "Autre décision structurante",
] as const;

export type Cause = { id: string; t: string; d: string; clauses: string[] };

export const CAUSES: Cause[] = [
  { id: "associe", t: "Le désaccord d'associé", d: "Dans trois ans, vous ne serez plus d'accord. Sur la stratégie, sur l'argent, sur le rythme.", clauses: [
    "Pacte signé AVANT l'opération : sortie conjointe, promesse croisée, méthode de valorisation prédéfinie",
    "Clause de résolution des blocages (médiation, puis buy or sell)",
    "Répartition des pouvoirs écrite : qui décide quoi, seul",
  ]},
  { id: "homme-cle", t: "Le départ d'un homme-clé", d: "La personne qui porte le savoir ou les clients part, et emporte la valeur avec elle.", clauses: [
    "Clause de non-concurrence AVEC contrepartie financière (sinon elle est nulle)",
    "Contractualisation des relations clients au nom de l'entreprise",
    "Assurance homme-clé chiffrée sur la perte réelle",
  ]},
  { id: "financement", t: "Le financement qui se ferme", d: "La banque ne suit pas, ou ne suit plus, au pire moment du calendrier.", clauses: [
    "Condition suspensive de financement, avec date",
    "Caution plafonnée en montant ET bornée dans le temps",
    "Plan B de financement écrit avant de signer, pas après",
  ]},
  { id: "marche", t: "Le retournement du marché", d: "L'hypothèse de chiffre d'affaires qui justifiait tout ne se réalise pas.", clauses: [
    "Scénario bas chiffré : à quel niveau de CA la décision détruit-elle de la valeur ?",
    "Point de sortie daté : à quelle date, sur quels chiffres, on arrête",
    "Engagements variables plutôt que fixes partout où c'est négociable",
  ]},
  { id: "dependance", t: "La dépendance client", d: "Un client majeur part, renégocie, ou dépose le bilan, et le montage ne tient plus.", clauses: [
    "Contrat-cadre pluriannuel sur les clients qui portent l'opération",
    "Seuil de concentration maximal écrit dans votre doctrine",
    "Garantie de passif ajustée si la valorisation repose sur 2 ou 3 clients",
  ]},
  { id: "fiscal", t: "La requalification", d: "Le montage optimisé d'aujourd'hui devient le redressement de dans quatre ans.", clauses: [
    "Chaque flux documenté : convention écrite, contrepartie réelle, prix de marché",
    "Rescrit fiscal sur le point le plus agressif du montage",
    "Provision mentale : le montage tient-il si l'avantage fiscal disparaît ?",
  ]},
  { id: "perso", t: "L'accident personnel", d: "Divorce, maladie, décès. Le vôtre ou celui d'un associé. La décision survit-elle ?", clauses: [
    "Régime matrimonial examiné AVANT l'opération, pas pendant le divorce",
    "Mandat de protection future et délégations de signature en place",
    "Clauses de sortie en cas d'incapacité dans le pacte",
  ]},
  { id: "execution", t: "L'exécution ratée", d: "La décision était bonne. Personne n'avait le temps de la mener, et elle est morte d'inattention.", clauses: [
    "Un responsable nommé, un seul, avec du temps réellement libéré",
    "Trois jalons datés à 90 jours, avec un point de non-retour identifié",
    "Revue écrite à J+90 : on continue, on corrige, ou on arrête",
  ]},
];

// ═══════════ LE DÉTECTEUR D'ANGLE MORT (Sibony) ═══════════

export type Biais = { id: string; t: string; mecanisme: string; correctif: string; questions: string[] };

export const BIAIS: Biais[] = [
  { id: "confirmation", t: "Le biais de confirmation",
    mecanisme: "Vous avez décidé avant d'analyser. Depuis, chaque information qui confirme est retenue, chaque information qui dérange est expliquée.",
    correctif: "Désignez un avocat du diable, avec le mandat écrit de démonter le dossier. Pas un sceptique de couloir : quelqu'un dont c'est la mission, et qui ne risque rien à réussir.",
    questions: [
      "Quelqu'un a-t-il été explicitement chargé de chercher les raisons de NE PAS faire cette opération ?",
      "Pouvez-vous citer les trois meilleures informations qui contredisent votre position ?",
      "Avez-vous changé quelque chose au projet suite à une critique, ces trois derniers mois ?",
    ]},
  { id: "confiance", t: "L'excès de confiance",
    mecanisme: "Votre scénario central est en réalité votre scénario optimiste. Le pire n'a pas été chiffré, il a été écarté.",
    correctif: "Remplacez l'estimation unique par une fourchette, et chiffrez le scénario où tout va mal en même temps. Si ce chiffre menace votre foyer, la décision est fragile quelle que soit sa probabilité.",
    questions: [
      "Le scénario du pire a-t-il été chiffré, en euros, noir sur blanc ?",
      "Votre estimation centrale a-t-elle été comparée à des cas réels comparables (et pas à votre intuition) ?",
      "Que perdez-vous, personnellement, si tout se passe mal en même temps ?",
    ]},
  { id: "ancrage", t: "L'ancrage",
    mecanisme: "Le premier chiffre posé sur la table (le prix demandé, la valo évoquée, le budget initial) est devenu la référence dont tout le reste se déduit.",
    correctif: "Faites établir une valorisation ou un chiffrage indépendant, par quelqu'un qui ne connaît pas le premier chiffre. L'écart entre les deux est la taille de votre ancre.",
    questions: [
      "Le prix ou le chiffre central a-t-il été contre-évalué par quelqu'un qui ignorait le montant initial ?",
      "Sauriez-vous dire ce que vous auriez proposé si l'autre partie n'avait rien annoncé ?",
      "Le budget a-t-il été construit depuis zéro, ou par ajustement du chiffre de départ ?",
    ]},
  { id: "interets", t: "Les intérêts alignés contre vous",
    mecanisme: "Autour de cette décision, ceux qui vous conseillent gagnent si vous dites oui : commission, honoraires, mandat, tranquillité. Personne ne gagne à vous dire non.",
    correctif: "Cartographiez qui touche quoi si l'opération se fait. Puis payez un avis à quelqu'un dont la rémunération ne dépend pas de la conclusion. C'est exactement le poste de ce cabinet, et c'est pour cela qu'il est facturé au forfait.",
    questions: [
      "Parmi ceux qui vous poussent à conclure, combien sont rémunérés si l'opération se fait ?",
      "Avez-vous un avis payé au forfait, indépendant de la conclusion ?",
      "Qui, dans votre entourage professionnel, perdrait quelque chose à vous dire non ?",
    ]},
  { id: "groupe", t: "Le silence du groupe",
    mecanisme: "Votre comité valide. Il valide toujours. Le désaccord existe, mais il s'exprime à la machine à café, jamais en réunion.",
    correctif: "Faites voter par écrit, séparément, AVANT la discussion. Les écarts entre les votes silencieux et le consensus de réunion mesurent ce que votre organisation vous cache.",
    questions: [
      "Votre comité a-t-il déjà rejeté une de vos décisions importantes ?",
      "Les avis sont-ils recueillis par écrit avant la réunion, ou construits pendant ?",
      "La dernière personne qui vous a contredit frontalement : c'était quand, et qu'est-elle devenue ?",
    ]},
];
