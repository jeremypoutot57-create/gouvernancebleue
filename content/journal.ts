/** Les Notes du pôle Gouvernance — le journal de bord. Textes issus des publications du mardi. */
export type NoteG = { slug: string; titre: string; chapeau: string; date: string; corps: string };

export const notesG: NoteG[] = [
  { slug: "personne-ne-vous-contredit", titre: "Personne, autour de vous, n'a intérêt à vous contredire", chapeau: "La note de fondation : pourquoi la solitude décisionnelle n'est pas un état d'âme mais un risque de bilan.", date: "2026-07-21", corps: `**Visuel : 01-observation-fondation.png (kit mois 1)**

Votre comité de direction ne vous a jamais dit non.

Ce n'est pas de la loyauté. C'est un défaut de conception.

Autour d'un dirigeant, tout le monde a un intérêt à valider. Le comité vit de vous. L'expert-comptable regarde derrière. Le banquier vend. L'avocat n'est saisi qu'une fois la décision prise.

Résultat : vos décisions les plus lourdes ne sont jamais testées avant d'être signées. Elles sont testées après. Par la réalité. Au prix fort.

Une décision non contredite n'est pas une décision validée. Elle n'a simplement pas encore été testée.

J'ai construit quatre instruments pour faire ce test avant la signature. Gratuits, sans e-mail, verdict immédiat. Le premier chiffre ce que votre foyer perd si l'entreprise tombe.

Lien en premier commentaire.

*Commentaire : https://gouvernance2026.vercel.app/instruments*` },
  { slug: "fragile-robuste-asymetrique", titre: "Fragile, Robuste, Asymétrique : la grille", chapeau: "La grille qui classe chacune de vos décisions, et la règle d'ordre : éliminer le fragile avant de chercher l'asymétrique.", date: "2026-07-28", corps: `**Visuel : 06-instrument-radiographie.png (kit mois 1)**

Chacune de vos décisions appartient à l'une de ces trois catégories. La plupart des dirigeants n'en ont jamais classé une seule.

FRAGILE : elle vous coûte plus si elle est mauvaise qu'elle ne rapporte si elle est bonne, elle est irréversible, et vous l'avez prise seul. La caution non plafonnée. L'associé sans pacte.

ROBUSTE : elle tient dans les deux cas. Vous ne perdez pas, vous ne gagnez pas. Nécessaire, et stérile.

ASYMÉTRIQUE : perte plafonnée, gain illimité. La seule catégorie qui bâtit. La plus rare, parce qu'elle demande d'accepter d'avoir tort souvent, à faible coût.

Le danger n'est jamais la décision difficile que vous voyez venir. C'est la décision fragile signée un mardi soir comme une formalité.

Douze questions pour classer votre propre système. Trois minutes, sans e-mail.

*Commentaire : https://gouvernance2026.vercel.app/radiographie*` },
  { slug: "le-pacte-qu-on-ne-signe-jamais", titre: "Le pacte d'associés qu'on ne signe jamais", chapeau: "Le pacte d'associés se signe quand tout va bien. C'est exactement pour ça que personne ne le signe.", date: "2026-08-04", corps: `Un pacte d'associés se signe quand tout va bien. C'est précisément la raison pour laquelle personne ne le signe.

Quand tout va bien, le pacte semble une insulte : on se connaît, on se fait confiance, pourquoi écrire la sortie ? Quand tout va mal, il est trop tard : chaque clause devient une négociation, et celui qui bloque le sait.

Le pacte n'est pas un document de méfiance. C'est le seul document qui se rédige à froid, entre gens qui s'estiment, pour éviter d'avoir à négocier à chaud, entre gens qui ne s'estiment plus.

Ce qu'il doit contenir tient en quatre points : la sortie conjointe, la promesse croisée, la méthode de valorisation prédéfinie, l'arbitrage des blocages. Quatre clauses, dix pages, quelques milliers d'euros chez un avocat.

L'absence de ces dix pages, au dossier R-2317, se chiffre en points de valorisation. Le carrousel arrive samedi.

*Commentaire : https://gouvernance2026.vercel.app/dossiers/minoritaire-bloquant*` },
  { slug: "l-engagement-que-personne-ne-relit", titre: "L'engagement que personne ne relit", chapeau: "La caution de 2019 dort dans un tiroir. Aucun de vos cinq conseils n'a pour mission de la relire.", date: "2026-08-18", corps: `Il existe, dans votre entreprise, une catégorie de documents qu'aucun professionnel n'a pour mission de relire : les engagements personnels que vous avez signés.

Votre expert-comptable tient les comptes de la société. Votre caution personnelle n'y figure pas, elle engage votre patrimoine, pas le sien. Votre banquier la détient, il n'a aucune raison de vous proposer de l'alléger. Votre notaire a établi votre régime matrimonial il y a vingt ans, il ne sait pas ce que vous avez signé depuis.

Résultat : un engagement signé en 2019 peut couvrir aujourd'hui un encours qui n'existe plus, sur une assiette qui a doublé, sans plafond et sans terme. Et personne, littéralement personne, n'a pour mission de s'en apercevoir.

Le poste est vacant. Ce mois-ci, on parle de la caution. Le dossier arrive.

*Commentaire : https://gouvernance2026.vercel.app/instruments/exposition*` },
];
export const noteBySlug = (s: string) => notesG.find((n) => n.slug === s);
