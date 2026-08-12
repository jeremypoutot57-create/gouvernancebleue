/**
 * Six extraits de dossiers réels, caviardés. Chacun couvre un cygne noir
 * distinct pour un dirigeant propriétaire de 5 à 30 M€ de chiffre d'affaires.
 *
 * Règle absolue : trame réelle, données d'illustration. Tout élément nominatif
 * ou identifiant est caviardé ou remplacé. Ne jamais présenter ces pièces comme
 * des dossiers clients authentiques — la note de bas de page le dit, et elle
 * ne bouge pas.
 */

export type Classification = "FRAGILE" | "ROBUSTE" | "ASYMÉTRIQUE";

export type Dossier = {
  slug: string;
  ref: string;
  cygne: string;
  titre: string;
  accroche: string;
  page: string;
  meta: { k: string; v: string }[];
  synthese: string;
  observations: { n: string; texte: string }[];
  classification: Classification;
  axes: string;
  cout: string;
  lecon: string;
};

export const dossiers: Dossier[] = [
  {
    slug: "minoritaire-bloquant",
    ref: "R-2317",
    cygne: "Le conflit d'associés",
    titre: "Les 8 % qui valent 40 % de la valorisation",
    accroche:
      "Un associé minoritaire, entré par amitié quinze ans plus tôt, dispose d'un pouvoir de blocage que personne n'avait lu.",
    page: "p. 3 / 14",
    meta: [
      { k: "Dirigeant", v: "████████████" },
      { k: "Activité", v: "Industrie, ██████" },
      { k: "Chiffre d'affaires", v: "12,4 M€" },
      { k: "Effectif", v: "47" },
      { k: "Détention", v: "92 % en direct, sans holding" },
      { k: "Horizon déclaré", v: "Cession à 5–7 ans" },
    ],
    synthese:
      "Le système de décision de ████████ repose sur un dirigeant unique, sans contradiction organisée et sans mécanisme de réversibilité. Un associé minoritaire entré en ████ dispose d'un pouvoir de blocage que les statuts n'encadrent pas et qu'aucun pacte ne neutralise. À l'horizon de cession déclaré, cette omission est le poste de perte le plus lourd du dossier.",
    observations: [
      {
        n: "OBS. 1",
        texte:
          "Il n'existe aucun pacte d'associés. Les statuts prévoient une clause d'agrément à la majorité qualifiée : le minoritaire à 8 % peut, seul, refuser l'entrée d'un acquéreur. Il le sait. Le dirigeant l'apprend au cours de la présente revue.",
      },
      {
        n: "OBS. 2",
        texte:
          "Aucune clause de sortie conjointe, aucune promesse croisée, aucun mécanisme de valorisation prédéfini. La négociation se fera donc au moment le plus défavorable : celui où l'acquéreur est déjà à la table et où le minoritaire tient la seule signature qui manque.",
      },
      {
        n: "OBS. 3",
        texte:
          "L'écart entre les deux associés porte sur la stratégie depuis ██ mois. Aucun organe ne l'arbitre. Le désaccord n'est pas un risque : c'est un fait, et il est en train de se transformer en levier de négociation.",
      },
    ],
    classification: "FRAGILE",
    axes: "Réversibilité 1/6 · Contradiction 0/6 · Exposition 3/6 · Optionalité 1/6",
    cout: "Décote estimée à la cession : ██ à ██ % de la valorisation. Fenêtre de correction : tant que le minoritaire n'a pas de raison de négocier dur.",
    lecon:
      "Un pacte se signe quand tout va bien. C'est précisément la raison pour laquelle personne ne le signe.",
  },

  {
    slug: "caution-sans-plafond",
    ref: "R-2288",
    cygne: "La caution personnelle",
    titre: "Une caution de 2019 que plus personne n'avait relue",
    accroche:
      "Elle n'est ni plafonnée, ni bornée dans le temps, et personne ne l'avait relue depuis six ans. Elle couvre la maison.",
    page: "p. 2 / 12",
    meta: [
      { k: "Dirigeant", v: "████████████" },
      { k: "Activité", v: "BTP second œuvre" },
      { k: "Chiffre d'affaires", v: "8,1 M€" },
      { k: "Effectif", v: "34" },
      { k: "Situation", v: "Revue préventive, aucune difficulté déclarée" },
      { k: "Régime matrimonial", v: "Communauté légale, jamais modifié" },
    ],
    synthese:
      "L'entreprise se porte bien. Elle a traversé ██ exercices sans incident, et le dirigeant n'a aucune inquiétude. La revue établit pourtant que la caution personnelle consentie en 2019, jamais relue depuis, transfère la totalité du risque de l'entreprise sur le foyer. La question n'est pas de savoir si la société va tomber. Elle est de savoir ce qui arrive à la résidence familiale le jour où, pour une raison quelconque, elle tombe.",
    observations: [
      {
        n: "OBS. 1",
        texte:
          "La caution personnelle n'est ni plafonnée en montant ni bornée dans le temps. Elle couvre un encours de ████████, soit l'équivalent de la résidence principale et des biens propres du dirigeant. Décision classée fragile : perte illimitée, gain nul.",
      },
      {
        n: "OBS. 2",
        texte:
          "Le régime matrimonial est la communauté légale. Aucune modification depuis le mariage, aucune clause de préciput, aucun bien propre isolé. Le conjoint, qui n'a jamais participé à l'exploitation, est exposé au même titre que le dirigeant.",
      },
      {
        n: "OBS. 3",
        texte:
          "Trois autres engagements personnels ont été identifiés au cours de la revue : ██████, ██████ et ██████. Le dirigeant en avait oublié deux. Aucun n'était consolidé nulle part.",
      },
    ],
    classification: "FRAGILE",
    axes: "Réversibilité 0/6 · Contradiction 1/6 · Exposition 0/6 · Optionalité 2/6",
    cout: "Exposition personnelle consolidée : ████████. Le dirigeant l'estimait à moins de la moitié.",
    lecon:
      "Personne, autour de lui, n'avait pour mission de relire un engagement signé six ans plus tôt. Le poste était vacant.",
  },

  {
    slug: "montage-requalifie",
    ref: "R-2402",
    cygne: "Le contrôle",
    titre: "Le montage de rémunération qu'on lui avait vendu",
    accroche:
      "Management fees, holding, dividendes. Optimisé partout, cohérent nulle part. L'URSSAF arrive.",
    page: "p. 5 / 16",
    meta: [
      { k: "Dirigeant", v: "████████████" },
      { k: "Activité", v: "Services B2B, ██████" },
      { k: "Chiffre d'affaires", v: "6,7 M€" },
      { k: "Structure", v: "Holding animatrice + 2 filiales" },
      { k: "Situation", v: "Avis de vérification reçu" },
      { k: "Rémunération", v: "Mixte : salaire, dividendes, management fees" },
    ],
    synthese:
      "La structure de rémunération a été assemblée par strates, sur dix ans, par trois intervenants successifs qui ne se sont jamais parlé. Chaque brique est défendable isolément. L'ensemble ne l'est pas. La convention de management fees ne repose sur aucune contrepartie documentée, et le caractère animateur de la holding n'est étayé par aucun procès-verbal depuis ████.",
    observations: [
      {
        n: "OBS. 1",
        texte:
          "La convention de management fees entre la holding et ██████ ne décrit aucune prestation identifiable, ne fixe aucun mode de calcul, et n'a jamais été révisée. Le risque de requalification en distribution occulte porte sur ████████ cumulés.",
      },
      {
        n: "OBS. 2",
        texte:
          "Le caractère animateur de la holding, sur lequel repose l'exonération Dutreil envisagée pour la transmission, n'est documenté par aucun procès-verbal, aucune convention de prestation, aucune facturation cohérente depuis ████. Le montage de transmission bâti sur cette hypothèse est, en l'état, indéfendable.",
      },
      {
        n: "OBS. 3",
        texte:
          "L'arbitrage salaire / dividendes a été fixé en ████ et n'a pas été rejoué depuis. Il ne tient compte ni de l'évolution des taux, ni de la situation de retraite du dirigeant, ni de l'horizon de cession qu'il déclare aujourd'hui.",
      },
    ],
    classification: "FRAGILE",
    axes: "Réversibilité 2/6 · Contradiction 0/6 · Exposition 2/6 · Optionalité 1/6",
    cout: "Redressement potentiel, hors majorations : ████████. Effet sur le montage de transmission : perte de l'exonération.",
    lecon:
      "Trois experts, chacun compétent dans son cadre. Aucun n'avait la carte entière. Le montage n'a jamais été faux : il a cessé d'être vrai.",
  },

  {
    slug: "homme-cle",
    ref: "R-2265",
    cygne: "Le départ",
    titre: "L'homme-clé partait avec le carnet d'adresses",
    accroche:
      "Le directeur commercial démissionne. Trois clients font 61 % du chiffre. Aucune clause de non-concurrence n'est valide.",
    page: "p. 4 / 13",
    meta: [
      { k: "Dirigeant", v: "████████████" },
      { k: "Activité", v: "Distribution spécialisée" },
      { k: "Chiffre d'affaires", v: "19,2 M€" },
      { k: "Effectif", v: "62" },
      { k: "Situation", v: "Démission du directeur commercial" },
      { k: "Concentration", v: "3 clients = 61 % du CA" },
    ],
    synthese:
      "La démission du directeur commercial révèle une dépendance que personne n'avait chiffrée. La relation avec les trois premiers clients, qui représentent 61 % du chiffre d'affaires, est portée par lui seul. Aucun contrat-cadre ne dépasse douze mois. La clause de non-concurrence figurant à son contrat est dépourvue de contrepartie financière : elle est, selon toute vraisemblance, inopposable.",
    observations: [
      {
        n: "OBS. 1",
        texte:
          "La clause de non-concurrence ne prévoit aucune contrepartie financière. Sur ce seul fondement, elle est très probablement nulle. Le dirigeant croyait être protégé depuis ██ ans. Le point n'avait jamais été vérifié par quiconque.",
      },
      {
        n: "OBS. 2",
        texte:
          "Aucun des trois clients majeurs n'est engagé au-delà de douze mois. Aucun n'a été rencontré par le dirigeant lui-même depuis ████. La relation commerciale, actif principal de l'entreprise, n'appartient pas juridiquement à l'entreprise.",
      },
      {
        n: "OBS. 3",
        texte:
          "Aucune assurance homme-clé n'a été souscrite, ni sur le directeur commercial, ni sur le dirigeant. La perte de l'un ou de l'autre produirait le même trou de trésorerie, et il n'est couvert dans aucun des deux cas.",
      },
    ],
    classification: "FRAGILE",
    axes: "Réversibilité 1/6 · Contradiction 2/6 · Exposition 3/6 · Optionalité 0/6",
    cout: "Chiffre d'affaires à risque immédiat : ████████. Décote d'homme-clé constatée à la revue : ████.",
    lecon:
      "Une clause de non-concurrence qu'on n'a jamais fait vérifier n'est pas une protection. C'est une croyance.",
  },

  {
    slug: "divorce-du-dirigeant",
    ref: "R-2341",
    cygne: "Le divorce",
    titre: "Les parts sociales étaient communes",
    accroche:
      "Vingt ans de construction, et l'entreprise entre dans la masse à partager. Personne n'avait posé la question.",
    page: "p. 2 / 15",
    meta: [
      { k: "Dirigeant", v: "████████████" },
      { k: "Activité", v: "Industrie agroalimentaire" },
      { k: "Chiffre d'affaires", v: "23,5 M€" },
      { k: "Effectif", v: "88" },
      { k: "Situation", v: "Procédure de divorce engagée" },
      { k: "Régime matrimonial", v: "Communauté légale, société créée après le mariage" },
    ],
    synthese:
      "L'entreprise a été créée après le mariage, sous le régime de la communauté légale, sans aménagement. Elle entre donc dans la masse commune. Le dirigeant a bâti pendant vingt ans en pensant construire un patrimoine professionnel ; il a construit un bien commun. La question n'est pas juridique — elle a une réponse claire. Elle est de savoir comment financer le rachat de la moitié de son propre outil de travail.",
    observations: [
      {
        n: "OBS. 1",
        texte:
          "Les parts sociales, constituées pendant le mariage au moyen de deniers communs, relèvent de la communauté. Aucune clause d'attribution préférentielle n'a été prévue. Aucune donation, aucun changement de régime, aucune convention de participation n'est intervenu en vingt ans.",
      },
      {
        n: "OBS. 2",
        texte:
          "Le rachat de la quote-part du conjoint, sur la base de la valorisation retenue à la revue, représente ████████. Le dirigeant ne dispose pas de cette liquidité. L'entreprise, si elle finance l'opération, se retrouve endettée pour une cause étrangère à son exploitation.",
      },
      {
        n: "OBS. 3",
        texte:
          "Trois hypothèses de financement ont été examinées. Deux fragilisent l'exploitation à un horizon de ██ mois. La troisième suppose une opération que la banque n'acceptera pas si elle est présentée après l'assignation. La fenêtre est donc déjà en train de se refermer, et personne ne l'avait dit au dirigeant.",
      },
    ],
    classification: "FRAGILE",
    axes: "Réversibilité 0/6 · Contradiction 1/6 · Exposition 0/6 · Optionalité 2/6",
    cout: "Exposition : la moitié de la valeur de l'outil de travail. Fenêtre de correction, avant assignation : quasi nulle.",
    lecon:
      "Le régime matrimonial est la décision d'entreprise la plus lourde qu'un dirigeant prenne — et il la prend à vingt-cinq ans, devant un maire, sans y penser une seconde.",
  },

  {
    slug: "disparition-brutale",
    ref: "R-2379",
    cygne: "La disparition",
    titre: "S'il meurt demain, l'entreprise s'arrête vendredi",
    accroche:
      "Aucun mandat de protection future, aucune signature déléguée, aucun pacte. Une seule personne peut engager la société.",
    page: "p. 3 / 12",
    meta: [
      { k: "Dirigeant", v: "████████████, 58 ans" },
      { k: "Activité", v: "Négoce, ██████" },
      { k: "Chiffre d'affaires", v: "15,8 M€" },
      { k: "Effectif", v: "51" },
      { k: "Détention", v: "100 %" },
      { k: "Situation", v: "Revue préventive, aucune crise en cours" },
    ],
    synthese:
      "Aucune crise n'est en cours. C'est précisément l'intérêt du dossier. Une seule personne peut engager la société, signer en banque, et arbitrer. Il n'existe ni mandat de protection future, ni délégation de signature, ni organisation de la détention. En cas de décès ou d'incapacité soudaine, la société est bloquée en quelques jours, avant même que la succession ne s'ouvre.",
    observations: [
      {
        n: "OBS. 1",
        texte:
          "Aucune délégation de signature bancaire n'existe. En cas d'incapacité, les comptes sont gelés jusqu'à désignation d'un administrateur. Le délai constaté sur des dossiers comparables : ██ à ██ semaines. La paie tombe le ██.",
      },
      {
        n: "OBS. 2",
        texte:
          "Aucun mandat de protection future n'a été établi. Aucun mandat à effet posthume. Les héritiers, dont deux mineurs, n'ont ni la compétence ni la capacité d'exercer les droits attachés aux titres. L'indivision successorale paralysera les assemblées.",
      },
      {
        n: "OBS. 3",
        texte:
          "Le pacte Dutreil, évoqué avec un conseil en ████, n'a jamais été signé. Les droits de succession exigibles, en l'état, représentent ████████ — somme que les héritiers ne pourront réunir qu'en cédant l'outil dans l'urgence, c'est-à-dire au pire prix.",
      },
    ],
    classification: "FRAGILE",
    axes: "Réversibilité 4/6 · Contradiction 1/6 · Exposition 1/6 · Optionalité 2/6",
    cout: "Droits exigibles : ████████. Blocage estimé de l'exploitation : ██ semaines. Toutes ces décisions sont encore réversibles aujourd'hui.",
    lecon:
      "C'est le seul dossier de cette série où la fenêtre est encore grande ouverte. C'est aussi le seul où le dirigeant n'avait aucune raison d'appeler.",
  },
];

export const getDossier = (slug: string) => dossiers.find((d) => d.slug === slug);
