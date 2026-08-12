/** La Radiographie — 12 questions, 4 axes, 3 classifications. */

export const AXES = {
  C: "Contradiction",
  R: "Réversibilité",
  E: "Exposition",
  O: "Optionalité",
} as const;

export type AxeKey = keyof typeof AXES;

export type Question = { ax: AxeKey; q: string; o: [string, string, string] };

export const questions: Question[] = [
  { ax: "C", q: "Sur les douze derniers mois, combien de fois quelqu'un vous a-t-il fait changer d'avis sur une décision structurante ?",
    o: ["Jamais. On m'écoute, on ne me contredit pas.", "Une ou deux fois, et c'était accidentel.", "Régulièrement. Quelqu'un dont c'est explicitement le rôle."] },
  { ax: "C", q: "Votre comité de direction vous a-t-il déjà rejeté une décision ?",
    o: ["Non. Il ne le ferait pas.", "Une fois. J'ai passé outre.", "Oui, et j'ai suivi."] },
  { ax: "C", q: "Qui, autour de vous, n'a aucun intérêt économique à vous faire plaisir ?",
    o: ["Personne. Tout le monde vit de moi.", "Mon expert-comptable, à peu près.", "Une personne, dont c'est le mandat écrit."] },
  { ax: "R", q: "Votre dernière décision structurante, associé, acquisition ou engagement long : pouvez-vous encore la défaire ?",
    o: ["Non. Elle est verrouillée.", "À un coût que je ne veux pas payer.", "Oui. Une clause l'avait prévu."] },
  { ax: "R", q: "Combien d'engagements avez-vous signés dont vous ne connaissez plus le contenu exact ?",
    o: ["Plusieurs. Je ne saurais pas les lister.", "Un ou deux.", "Aucun. Je peux tous les produire en une heure."] },
  { ax: "R", q: "Vos statuts et votre pacte d'associés ont-ils été relus depuis leur signature ?",
    o: ["Il n'y a pas de pacte.", "Les statuts existent. Personne ne les a rouverts.", "Revus dans les vingt-quatre derniers mois."] },
  { ax: "E", q: "Si l'entreprise s'arrêtait demain, que perdriez-vous, vous, personnellement ?",
    o: ["Ma résidence principale est engagée.", "Une part significative de mon épargne.", "Rien qui touche mon foyer."] },
  { ax: "E", q: "Avez-vous signé une caution personnelle ? Et savez-vous exactement ce qu'elle couvre, et jusqu'à quand ?",
    o: ["Oui. Et non, je ne sais plus.", "Oui. J'en connais le plafond et le terme.", "Non, ou elle est levée, cantonnée, ou expirée."] },
  { ax: "E", q: "Votre régime matrimonial a-t-il été choisi en fonction de votre activité, ou subi ?",
    o: ["Je n'y ai jamais touché.", "Choisi il y a longtemps. Jamais réexaminé.", "Adapté à l'activité, et revu récemment."] },
  { ax: "O", q: "Si un acquéreur se présentait demain, l'entreprise vaudrait-elle quelque chose sans vous ?",
    o: ["Non. Elle, c'est moi.", "Avec une décote lourde.", "Elle tourne trente jours sans moi. Cela s'est vérifié."] },
  { ax: "O", q: "Vos décisions de l'année ouvrent-elles des portes, ou en ferment-elles ?",
    o: ["Elles engagent. Il reste peu de marge.", "Neutres. Elles maintiennent.", "Elles créent des options que je n'ai pas encore exercées."] },
  { ax: "O", q: "Combien de temps tiendriez-vous si votre premier client partait ce soir ?",
    o: ["Moins de quatre-vingt-dix jours.", "Entre trois mois et un an.", "Plus d'un an, et il existe un plan écrit."] },
];

export const narratifs = {
  FRAGILE: {
    lignes: [
      "Votre système de décision ne comporte aucun mécanisme de contradiction, et vos engagements ne sont pas défaisables.",
      "Ce n'est pas un jugement sur votre jugement. C'est une observation sur votre <strong>architecture</strong> : vous avez bâti une entreprise qui vous oblige à avoir raison à chaque fois. Statistiquement, vous n'aurez pas raison à chaque fois.",
      "Le jour où vous vous tromperez, la décision sera irréversible et l'exposition sera personnelle. Ce n'est pas un risque d'entreprise. <strong>C'est un risque de foyer.</strong>",
    ],
    cta: "Douze questions ne suffisent pas à mesurer une exposition réelle. La Radiographie Stratégique lit vos actes, vos garanties et vos pactes, et chiffre ce que vous avez personnellement mis sur la table.",
  },
  ROBUSTE: {
    lignes: [
      "Vous ne perdez pas. Vous ne gagnez pas non plus.",
      "Votre architecture encaisse les mauvaises décisions, mais elle ne capitalise pas sur les bonnes. Vous avez construit un système qui <strong>survit</strong>, ce qui est déjà plus rare qu'on ne le croit.",
      "Reste une question, et elle est désagréable : à quoi bon survivre, si aucune de vos décisions ne peut vous rapporter davantage qu'elle ne peut vous coûter ?",
    ],
    cta: "Vous tenez. La question est de savoir ce que vous tenez, et à quel prix. La Radiographie Stratégique identifie les trois décisions qui vous coûtent votre asymétrie.",
  },
  "ASYMÉTRIQUE": {
    lignes: [
      "Votre perte est bornée. Votre gain ne l'est pas.",
      "C'est une architecture rare, et à ce stade le risque n'est plus l'exposition. <strong>C'est le relâchement.</strong>",
      "Les dirigeants qui perdent leur asymétrie la perdent toujours de la même manière : une décision unique, prise vite, prise seule, sans personne pour tenir la carte, parce que tout allait bien.",
    ],
    cta: "Le risque, chez vous, ne se voit pas encore. C'est exactement ce qui le rend intéressant à examiner maintenant, pendant que les décisions vous appartiennent encore.",
  },
} as const;

export type Classe = keyof typeof narratifs;

export function classer(total: number): Classe {
  if (total <= 9) return "FRAGILE";
  if (total <= 17) return "ROBUSTE";
  return "ASYMÉTRIQUE";
}
