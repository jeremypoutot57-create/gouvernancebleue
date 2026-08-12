/**
 * La Carte — le livrable qui donne son nom au poste.
 * Une page, sept blocs, relue à chaque séance. Elle n'est jamais présentée
 * comme un tableau de bord : un tableau de bord regarde derrière, la carte
 * regarde ce qui est en jeu maintenant.
 */

export const carteIntro = {
  titre: "La Carte",
  accroche: "Une page. Sept blocs. Relue à chaque séance.",
  texte: [
    "Vos conseils produisent chacun un document : un bilan, une consultation, un tableau d'amortissement, un acte. Chacun est exact. Aucun ne se parle. Et aucun ne vous montre l'ensemble, parce qu'aucun d'eux n'a l'ensemble.",
    "La Carte est ce document-là. Elle tient sur une page, elle est réécrite à chaque séance, et elle est la seule chose que je vous demande de relire avant de décider quoi que ce soit d'important.",
    "Ce n'est pas un tableau de bord. Un tableau de bord regarde derrière et compte. La Carte regarde ce qui est en jeu maintenant, ce qui est encore réversible, et ce qui court.",
  ],
};

export const blocsCarte = [
  {
    n: "01",
    titre: "Les décisions ouvertes",
    desc: "Ce que vous êtes en train de décider, en ce moment, que vous l'ayez formulé ou non. Chacune classée : fragile, robuste, asymétrique.",
    sortie: "Trois à sept lignes. Jamais plus. Au-delà, vous ne décidez plus, vous subissez.",
  },
  {
    n: "02",
    titre: "L'exposition personnelle",
    desc: "Ce que votre foyer met sur la table. Cautions, garanties, régime matrimonial, biens engagés. Chiffré.",
    sortie: "Un montant. Il change rarement, et le jour où il change, c'est ce qu'il faut voir en premier.",
  },
  {
    n: "03",
    titre: "L'irréversible",
    desc: "Ce qui ne peut plus être défait, et ce qui peut encore l'être mais ne le pourra plus après telle date.",
    sortie: "Une liste, avec des dates. C'est le bloc que les dirigeants relisent le plus souvent.",
  },
  {
    n: "04",
    titre: "Les délais qui courent",
    desc: "Échéances légales, fiscales, contractuelles, bancaires. Celles que personne ne surveille parce qu'elles n'appartiennent au périmètre de personne.",
    sortie: "Un compte à rebours par ligne. Aucune n'est décorative.",
  },
  {
    n: "05",
    titre: "Les contradictions entre vos conseils",
    desc: "Quand l'avocat dit une chose et l'expert-comptable une autre, l'écart apparaît ici. Il est arbitré, ou il est signalé comme non arbitré.",
    sortie: "C'est le bloc dont personne d'autre ne veut. Il est la raison d'être du poste.",
  },
  {
    n: "06",
    titre: "Ce que vous avez décidé de ne pas faire",
    desc: "Une stratégie qui ne renonce à rien n'en est pas une. Les renoncements sont écrits, datés, et relus.",
    sortie: "C'est le bloc le plus inconfortable, et celui qui prédit le mieux la suite.",
  },
  {
    n: "07",
    titre: "La prochaine décision",
    desc: "Une seule. Celle qui, si elle est bien prise, rend les autres plus faciles. Et celle qui, si elle est mal prise, rend les autres inutiles.",
    sortie: "Une ligne. Si je ne sais pas l'écrire, je n'ai pas fait mon travail.",
  },
];

export const carteRegle =
  "La Carte vous appartient. Elle vous est remise à chaque séance, et elle reste chez vous si le mandat s'arrête. Un livrable qu'on garde en otage n'est pas un livrable : c'est une laisse.";
