/* ============================================================================
   DONNÉES DU SITE — NAOUAL NAIMA, COACH SPORTIVE
   ============================================================================

   C'EST LE SEUL FICHIER À MODIFIER pour changer les textes du site.
   Tout le contenu éditable est regroupé ici : coordonnées, tarifs, chiffres,
   témoignages, parcours, certifications, spécialités.

   MODE D'EMPLOI
   -------------
   • Modifiez uniquement le texte entre guillemets, par exemple :
         prix: "450 MAD"      devient      prix: "500 MAD"
   • Ne supprimez ni les guillemets, ni les virgules en fin de ligne.
   • Si votre texte contient une apostrophe, utilisez l'apostrophe courbe ’
     (comme dans « l’entraînement ») : elle ne casse jamais le fichier.
   • Après modification : enregistrez le fichier et redéployez (voir README.md).

   COORDONNÉES
   L'e-mail et le téléphone ne s'écrivent qu'UNE SEULE FOIS, tout en haut de la
   section « contact » ci-dessous. Toutes leurs autres formes — affichage,
   lien « appeler », lien WhatsApp, lien « mailto: » — en sont déduites
   automatiquement. Il n'y a donc jamais qu'une ligne à changer pour chacun.
   ============================================================================ */

window.SITE_DATA = {

  /* ==========================================================================
     1. COORDONNÉES
     ========================================================================== */
  contact: {

    /* ----------------------------------------------------------------------
       E-MAIL — UN SEUL ENDROIT À MODIFIER.
       Cette ligne suffit : l'adresse affichée sur la page Contact, celle du
       pied de page et le lien « mailto: » en sont tous déduits.
       ---------------------------------------------------------------------- */
    email: "nouna.cheikhaoui@gmail.com",

    /* ----------------------------------------------------------------------
       TÉLÉPHONE — UN SEUL ENDROIT À MODIFIER : la ligne juste en dessous.

       Écrivez le numéro au format international, sans espaces : l'indicatif
       du pays, puis le numéro privé de son zéro initial.
           un numéro noté  06 12 34 56 78  s'écrit ici  "+212612345678"

       Le site en déduit tout seul les trois formes dont il a besoin. Pour
       l'exemple ci-dessus, il produirait :
           affichage à l'écran ....  06 12 34 56 78
           lien « appeler » .......  tel:+212612345678
           lien WhatsApp ..........  https://wa.me/212612345678

       (Numéro hors Maroc : il sera affiché tel que vous l'écrivez ici.)
       ---------------------------------------------------------------------- */
    telephone: "+212676996812",

    // Zone géographique et horaires
    zone: "Casablanca et environs — rayon de 40 km",
    creneaux: "Lundi au samedi · 6h – 20h",

    // Réseaux sociaux (laisser vide "" pour masquer le lien)
    instagram: "https://www.instagram.com/",

    // Quartiers desservis, affichés sur la page Contact
    quartiers: "Anfa · Ain Diab · Californie · Bouskoura · Dar Bouazza · Mohammedia"
  },

  /* ==========================================================================
     2. CHIFFRES CLÉS  —  bandeau de la page d'accueil
     ========================================================================== */
  chiffres: [
    { valeur: "12 ans", label: "d’expérience" },
    { valeur: "300+",   label: "clients accompagnés" },
    { valeur: "5",      label: "spécialités" },
    { valeur: "40 km",  label: "autour de Casablanca" }
  ],

  // Chiffre affiché dans la pastille posée sur la photo d'accueil
  encart: { valeur: "12", label: "ans d’expérience" },

  /* ==========================================================================
     3. SPÉCIALITÉS ET TARIFS  —  ⚠️ les prix sont des exemples à vérifier
     --------------------------------------------------------------------------
     court   : phrase courte affichée sur la page d'accueil
     long    : texte complet affiché sur la page Spécialités
     points  : les 3 étiquettes affichées sous le texte
     prix    : tarif affiché (repris de la maquette — à confirmer)
     format  : durée / conditions affichées à côté du prix
     image   : nom du fichier dans le dossier /images (sans extension)
     alt     : description de la photo, lue par les lecteurs d'écran
     ========================================================================== */
  services: [
    {
      num: "01",
      titre: "Running",
      court: "Technique de course, plans 10 km à marathon, sorties encadrées sur la corniche.",
      long: "Analyse de foulée, travail de cadence et de posture, plans progressifs du premier 5 km au marathon. Les sorties se font en extérieur, tôt le matin, sur des parcours choisis selon votre niveau.",
      points: ["Analyse de foulée", "Plan personnalisé", "Sorties encadrées"],
      prix: "450 MAD",
      format: "la séance · 1h15",
      image: "specialite-running",
      alt: "Coureuse face à la mer au lever du jour, appuyée à la rambarde de la corniche"
    },
    {
      num: "02",
      titre: "Musculation",
      court: "Force fonctionnelle, progression mesurée, technique irréprochable avant la charge.",
      long: "Programme de force construit autour des mouvements fondamentaux. On installe d’abord la technique et la mobilité, puis on charge progressivement, avec un suivi chiffré de chaque cycle.",
      points: ["Bilan mobilité", "Cycles de 6 semaines", "Suivi chiffré"],
      prix: "450 MAD",
      format: "la séance · 1h",
      image: "specialite-musculation",
      alt: "Barre olympique chargée posée au sol dans une salle de musculation sombre"
    },
    {
      num: "03",
      titre: "Fitness & workout",
      court: "Séances complètes cardio-force, à domicile ou en extérieur, sans matériel lourd.",
      long: "Des séances denses et variées mêlant cardio, renforcement et mobilité. Format idéal pour un emploi du temps chargé : 45 minutes, peu de matériel, à domicile ou en plein air.",
      points: ["45 minutes", "Sans matériel lourd", "À domicile ou en extérieur"],
      prix: "380 MAD",
      format: "la séance · 45 min",
      image: "specialite-fitness",
      alt: "Sportive en pleine séance en extérieur, en contre-jour au coucher du soleil"
    },
    {
      num: "04",
      titre: "Accompagnement personnalisé",
      court: "Un programme écrit pour vous, ajusté chaque semaine, avec suivi entre les séances.",
      long: "La formule complète : bilan initial approfondi, programme sur mesure, ajustements hebdomadaires et disponibilité par message entre les séances. Pour celles et ceux qui veulent un cadre tenu dans la durée.",
      points: ["Bilan approfondi", "Ajustement hebdomadaire", "Suivi par message"],
      prix: "3 200 MAD",
      format: "par mois · 8 séances",
      image: "specialite-suivi",
      alt: "Main en train d’écrire les séances de la semaine dans un carnet de suivi"
    },
    {
      num: "05",
      titre: "Nutrition sportive",
      court: "Habitudes alimentaires durables, adaptées à votre entraînement et à votre cuisine.",
      long: "Pas de régime, pas d’interdits. On part de ce que vous mangez réellement pour construire des habitudes compatibles avec votre entraînement, votre culture culinaire et votre quotidien.",
      points: ["Bilan alimentaire", "Plan hebdomadaire", "Sans interdits"],
      prix: "600 MAD",
      format: "consultation · 1h",
      image: "specialite-nutrition",
      alt: "Étal de marché garni de betteraves, carottes et légumes frais"
    }
  ],

  /* ==========================================================================
     4. TÉMOIGNAGES  —  page d'accueil
     ========================================================================== */
  temoignages: [
    { texte: "Je n’avais jamais tenu un programme plus de trois semaines. Cela fait deux ans.", auteur: "Salma, 38 ans" },
    { texte: "Naoual a repris ma foulée de zéro. J’ai fini mon premier semi sans douleur.",      auteur: "Youssef, 45 ans" },
    { texte: "Une exigence toujours bienveillante. On progresse sans jamais se sentir jugée.",   auteur: "Imane, 31 ans" }
  ],

  /* ==========================================================================
     5. CITATION  —  bandeau photo en bas de la page d'accueil
     ========================================================================== */
  citation: {
    texte: "Deux séances de force par semaine, tenues pendant dix ans, valent mieux que six séances tenues six semaines.",
    auteur: "Naoual Naima"
  },

  /* ==========================================================================
     6. PARCOURS  —  page À propos
     ========================================================================== */
  parcours: [
    { annee: "2014", titre: "Premiers groupes de running",  texte: "Sorties encadrées sur la corniche d’Ain Diab, trois participantes au départ." },
    { annee: "2017", titre: "Préparation physique",         texte: "Certification en préparation physique et transition vers le coaching individuel." },
    { annee: "2020", titre: "Nutrition du sport",           texte: "Ajout du volet alimentaire à l’accompagnement, après une formation dédiée." },
    { annee: "2023", titre: "Studio partenaire",            texte: "Ouverture d’un créneau en studio privé à Anfa, en complément du domicile." },
    { annee: "2026", titre: "Programmes longue durée",      texte: "Accompagnements annuels centrés sur la longévité et la force fonctionnelle." }
  ],

  /* ==========================================================================
     7. CERTIFICATIONS  —  page À propos
     ========================================================================== */
  certifications: [
    { nom: "Préparation physique générale",         organisme: "Fédération nationale — 2017" },
    { nom: "Coach running & analyse de foulée",     organisme: "Formation certifiante — 2018" },
    { nom: "Nutrition du sportif",                  organisme: "Institut de nutrition appliquée — 2020" },
    { nom: "Renforcement postural & mobilité",      organisme: "Formation continue — 2022" },
    { nom: "Premiers secours (PSC1)",               organisme: "Protection civile — renouvelé 2025" }
  ],

  /* ==========================================================================
     8. PRINCIPES / PHILOSOPHIE  —  page À propos
     ========================================================================== */
  principes: [
    { num: "01", titre: "La régularité avant l’intensité", texte: "Un plan que vous tenez douze mois vaut mieux qu’un plan parfait abandonné en six semaines." },
    { num: "02", titre: "Le mouvement avant la charge",    texte: "On construit une technique propre et une mobilité suffisante avant d’ajouter du poids sur la barre." },
    { num: "03", titre: "Votre vie d’abord",               texte: "Le programme s’adapte à votre travail, votre famille et votre énergie — jamais l’inverse." }
  ],

  /* ==========================================================================
     9. FORMULAIRE DE CONTACT  —  choix proposés dans la liste déroulante
     ========================================================================== */
  typesSeance: [
    "Bilan découverte (45 min, offert)",
    "Coaching running",
    "Musculation & force",
    "Fitness & workout",
    "Accompagnement personnalisé",
    "Nutrition sportive"
  ]
};
