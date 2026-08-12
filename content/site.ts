/**
 * Immutable facts. Every NAP value, price and contact detail reads from here.
 * Do not fork these into components — the footer, the JSON-LD and the legal
 * pages must never drift apart.
 */
export const site = {
  name: "Arras Patrimoine",
  offer: "Gouvernance",
  url: "https://gouvernance.arras-patrimoine.fr",

  signature: "Vous décidez. Je tiens la carte.",

  legal: {
    forme: "SARL",
    siren: "884 625 450",
    rcs: "RCS Arras",
    adresse: "Grand'Place, 62000 Arras",
    /** Obligatoire en mentions légales pour une SARL. Figure sur le Kbis. */
    capital: "[LOCK — capital social, à reprendre du Kbis]",
    directeur: "Jérémy Poutot",
    assureur:
      "AIG Europe, police n° RCPA278586664, gérée par ORUS FRANCE SAS. Couverture : courtage en opérations de banque et services de paiement, intermédiation en assurance, conseil en gestion de patrimoine. Valide jusqu'au 28/02/2027.",
    hebergeur: "Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis",
    orias: "20 006 891",
    mediateur: {
      nom: "CM2C — Centre de la Médiation de la Consommation de Conciliateurs de Justice",
      adresse: "49 rue de Ponthieu, 75008 Paris",
      site: "https://cm2c.net",
      email: "contact@cm2c.net",
    },
  },

  contact: {
    tel: "07 59 52 54 55",
    telHref: "tel:+33759525455",
    email: "contact@arras-patrimoine.fr",
    cal: "https://cal.com/arras-patrimoine/15min",
    linkedin: "https://www.linkedin.com/company/arras-patrimoine",
  },

  fondateur: {
    nom: "Jérémy Poutot",
    formation: "Deux masters en stratégies sociétaires & ingénierie patrimoniale, à Toulouse",
    titres: "Expert Family Office · Juriste du Patrimoine",
    exercice: "Douze ans de pratique",
    equipe: "Une équipe pluridisciplinaire, et quinze experts externes mobilisables",
    photo: "https://framerusercontent.com/images/vmlrEsvBSXUveAqWlb0nhr38.png?width=1200&height=1200",
  },

  /** Le périmètre. Formulation validée. Il protège juridiquement ET il rassure le prescripteur. */
  perimetre: [
    "Je ne plaide pas.",
    "Je ne rédige pas vos actes.",
    "Je ne vous représente pas.",
  ],
  perimetreNote:
    "Les mandats de gouvernance et les interventions de Cellule sont des prestations de conseil en stratégie. Aucune garantie de résultat n'est donnée ni suggérée.",
} as const;

export const prix = {
  /** Le diagnostic d'entrée, payant. Préalable à tout mandat. */
  radiographie: {
    montant: "2 880 €",
    unite: "TTC · forfait",
    note: "Se suffit à lui-même. Aucune suite n'est obligatoire.",
  },
  /**
   * La Croissance : hors package gouvernance. Engagement projet, pas mandat mensuel.
   * Prix plancher, le reste sur devis selon le profil et l'ambition. Modèle G2MS.
   * La valeur créée n'est pas proportionnelle aux heures, le prix ne l'est pas non plus.
   */
  croissance: {
    montant: "À partir de 20 000 €",
    unite: "sur devis · selon profil et périmètre",
    note: "Périmètre, durée et prix définis à l'issue du cadrage. Un seul projet à la fois.",
  },
  mandats: [
    {
      phase: "Sparring régulier, sans mobilisation lourde",
      titre: "Une heure par semaine",
      desc: "Une séance hebdomadaire de 60 minutes, en visio ou sur site. Un rythme soutenu, adapté aux phases actives. La carte est relue toutes les semaines, ce qui laisse peu de place à la dérive silencieuse.",
      inclus: ["Tenue de la carte", "Alertes proactives", "Messagerie asynchrone", "Veille législative et fiscale"],
      prix: "Sur candidature",
      unite: "honoraires communiqués après la radiographie",
      reco: false,
    },
    {
      phase: "Phase de structuration active",
      titre: "Quatre demi-journées par mois",
      desc: "Quatre séances de 3h30, en visio ou sur site. Le format qui permet de traiter en profondeur les sujets stratégiques, patrimoniaux et organisationnels, et de coordonner réellement les pôles plutôt que de les subir.",
      inclus: [
        "Tenue de la carte",
        "Suivi des indicateurs de pilotage",
        "Coordination inter-pôles (EC, notaire, banque)",
        "Revue trimestrielle sur site",
        "Reporting mensuel",
        "Ingénierie patrimoniale et sociétaire incluse",
      ],
      prix: "Sur candidature",
      unite: "honoraires communiqués après la radiographie",
      reco: true,
    },
    {
      phase: "Transformation urgente ou transition critique",
      titre: "Quatre jours par mois",
      desc: "Quatre journées complètes, sur site ou en visio. Niveau d'engagement maximal : pilotage actif de la feuille de route, coordination de tous les pôles, présence opérationnelle forte. C'est le régime dans lequel bascule une Cellule refermée.",
      inclus: [
        "Tenue de la carte",
        "Pilotage actif de la feuille de route",
        "Coordination de tous les pôles",
        "Accès direct 5j/7",
        "Revue mensuelle sur site",
        "Reporting complet",
        "Ingénierie patrimoniale et sociétaire avancée",
      ],
      prix: "Sur candidature",
      unite: "honoraires communiqués après la radiographie",
      reco: false,
    },
  ],
  cellule: [
    {
      titre: "Audit d'Exposition",
      desc: "Cartographie complète en 72 heures. Actes, cautions, pactes, statuts, régime matrimonial, structure de rémunération. Chiffrage du patrimoine personnel réellement engagé, et classification.",
      prix: "Sur devis",
      unite: "HT · d'avance",
      note: "Se suffit à lui-même. Aucune suite n'est obligatoire.",
    },
    {
      titre: "Ouverture de Cellule",
      desc: "H+0 à J+7. La ligne, la cartographie d'exposition, la séquence datée. À l'issue de la première semaine, vous savez ce qui est irréversible, ce qui court, et dans quel ordre agir.",
      prix: "Sur devis",
      unite: "HT · d'avance",
      note: "Audit déduit s'il a été réalisé.",
    },
    {
      titre: "Commandement",
      desc: "Au-delà de J+7. Coordination de tous les pôles, arbitrage des contradictions entre vos conseils, point hebdomadaire écrit, accès direct. Une crise réelle dure six à dix semaines.",
      prix: "Sur devis",
      unite: "HT / semaine · prépayé",
      note: "Résiliable chaque fin de semaine. Sans préavis.",
      alert: true,
    },
  ],
} as const;

/** L'équipe d'intervention : le noyau nommé + le banc de spécialités mobilisables. */
export const equipeIntervention = {
  noyau: [
    { nom: "Jérémy Poutot", role: "Fondateur · tient la carte", spec: "Stratégie sociétaire, ingénierie patrimoniale, gouvernance. Deux masters (Toulouse), douze ans de pratique. C'est lui qui s'assoit en face de vous." },
    { nom: "Marie-Amélie Docquois", role: "Ingénierie patrimoniale", spec: "Structuration des patrimoines, investissement, exécution des stratégies. La face patrimoniale de chaque dossier de gouvernance." },
    { nom: "Manon Selosse", role: "Courtage · protection du dirigeant", spec: "Financement, prévoyance, assurance emprunteur et homme-clé. Celle qui borde la face assurantielle et bancaire de votre exposition." },
  ],
  banc: [
    { spec: "Avocats d'affaires", quand: "pactes, conflits d'associés, cessions" },
    { spec: "Avocats fiscalistes", quand: "contrôles, montages, rescrits" },
    { spec: "Notaires", quand: "actes, démembrements, transmissions" },
    { spec: "Experts-comptables & CAC", quand: "consolidation, valorisation, audits" },
    { spec: "Banquiers privés & financeurs", quand: "restructuration de dettes, levées" },
    { spec: "Spécialistes prévoyance & retraite", quand: "protection du dirigeant, homme-clé" },
  ],
  note: "8 experts salariés, 15 experts externes mobilisables. La carte reste tenue au même endroit : les compétences viennent à elle, jamais l'inverse.",
} as const;
