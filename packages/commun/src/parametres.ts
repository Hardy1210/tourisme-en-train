// LE SEUL schéma de config/parametres.json (docs/04-traitement-donnees.md § 2).
// Importé par l'application et par le traitement des données : aucune autre copie n'existe.
import { z } from 'zod';
import { CATEGORIES, schemaCategorie } from './categories.ts';
import parametresBruts from '../../../config/parametres.json' with { type: 'json' };

const schemaHeure = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Heure attendue au format HH:MM');
const schemaDistanceM = z.number().int().positive();
const schemaMode = z.strictObject({
  vitesseKmH: z.number().positive(),
  coefDetour: z.number().min(1),
});

const schemaEmprise = z.strictObject({
  latMin: z.number().min(-90).max(90),
  latMax: z.number().min(-90).max(90),
  lonMin: z.number().min(-180).max(180),
  lonMax: z.number().min(-180).max(180),
});

// Facteur CO₂ à null = pas encore relevé : toujours accepté (D031).
const schemaFacteurCo2 = z.number().positive().nullable();
// Prix au km à null : accepté seulement tant que prix.aCalibrer est vrai (règle plus bas).
const schemaPrixKm = z.number().positive().nullable();

export const schemaParametres = z
  .strictObject({
    version: z.literal(1),
    fuseau: z.literal('Europe/Paris'),
    region: z.strictObject({
      codeInsee: z.string().regex(/^\d{2}$/),
      nom: z.string().min(1),
      /** Nom commercial des TER de la région, affiché seulement si les deux terminus y sont (D082). */
      nomTer: z.string().min(1),
      departements: z.array(z.string().regex(/^(\d{2,3}|2A|2B)$/)).min(1),
      /** Rectangle qui contient la région : contrôle « aucune gare de la région hors de son emprise ». */
      emprise: schemaEmprise,
      /** Proposées sans position ou hors région ; les trois premières servent de suggestions. */
      garesPrincipales: z
        .array(
          z.strictObject({
            uic: z.string().regex(/^\d{8}$/),
            ville: z.string().min(1),
            departement: z.string().min(1),
          }),
        )
        .min(1),
    }),
    carte: z.strictObject({
      /** Destinations avec le plus de trains étiquetées sur la carte (`06` § 3, D062). */
      etiquettesMax: z.number().int().positive(),
      /** Le premier cadrage montre les destinations à moins de cette durée ; le reste en dézoomant. */
      dureeCadrageMin: z.number().int().positive(),
      /** Les épingles de lieux n'apparaissent qu'à partir de ce zoom : elles s'entasseraient sinon. */
      zoomMinLieux: z.number().positive(),
      /** Zoom maximal du cadrage sur une gare et ses lieux : une gare sans lieu reste située. */
      zoomMaxFiche: z.number().positive(),
      /** Zoom sur la gare d'une destination choisie dans la recherche : on voit la ville autour. */
      zoomDestination: z.number().positive(),
      /** D118 : en dessous, les gares sont des points ; au-delà, des icônes de train (≈ 15 gares visibles autour de Dijon). */
      zoomIconesGares: z.number().positive(),
      /** Densité de dessin maximale de la carte (audit C, 18/11) : un écran ×3 est dessiné en ×2. */
      densiteMax: z.number().positive(),
    }),
    localisation: z.strictObject({
      delaiPositionMs: z.number().int().positive(),
      /** Pause dans la saisie avant de lancer une recherche de ville. */
      delaiSaisieMs: z.number().int().positive(),
      longueurMinRecherche: z.number().int().positive(),
    }),
    /** Page « Trajet » du téléphone (D085). */
    recherche: z.strictObject({
      /** Destinations proposées sous « Les plus proches en train », champ vide. */
      destinationsProchesMax: z.number().int().positive(),
    }),
    /** Positions acceptées par l'API (`lat`, `lon`) : France métropolitaine (docs/05-api.md § 1). */
    empriseFrance: schemaEmprise,
    /** Seuils des contrôles bloquants de l'ETL (docs/04-traitement-donnees.md § 4). */
    controles: z.strictObject({
      /** Codes INSEE dans `commune` (communes, arrondissements, communes déléguées, D038). */
      communesFranceMin: z.number().int().positive(),
      garesFranceMin: z.number().int().positive(),
      garesRegionMin: z.number().int().positive(),
      /** Part minimale (en %) des passages des trajets retenus rapprochés d'une gare (E03). */
      rapprochementGtfsMinPct: z.number().min(0).max(100),
      /** Communes de la région avec un contour (source `contours`, D041). */
      contoursRegionMin: z.number().int().positive(),
      /** Lieux gardés dans la région, par source de lieux (E05). */
      lieuxSourceMin: z.number().int().positive(),
      /** Lieux avec une photo après `pnpm etl photos` (3 340 le 17/11) : en dessous, une API a mal répondu. */
      photosMin: z.number().int().positive(),
      /** Lieux DATAtourisme avec une description après `pnpm etl descriptions` (≈ 3 830 le 19/11, D105). */
      descriptionsMin: z.number().int().positive(),
      /** Lieux avec un texte Wikipédia après `pnpm etl descriptions_wikipedia` (D123) : en dessous, l'API a mal répondu. */
      descriptionsWikipediaMin: z.number().int().positive(),
    }),
    fenetreJoursHoraires: z.number().int().positive(),
    fenetreJoursLiaisons: z.number().int().positive(),
    /**
     * Accès aux lieux depuis une gare, à pied ou à vélo (D091 ; docs/04 § 2 : rôle et raison de chaque
     * valeur). Distances « à pied » = vol d'oiseau × `coefDetour`.
     */
    acces: z.strictObject({
      rayonPiedM: schemaDistanceM,
      rayonVeloM: schemaDistanceM,
      /** Parking vélo rattaché à une gare à ce rayon au plus, à vol d'oiseau : on laisse son vélo devant la gare (D097). */
      rayonParkingVeloM: schemaDistanceM,
      vitessePiedKmH: z.number().positive(),
      vitesseVeloKmH: z.number().positive(),
      coefDetour: z.number().min(1),
      /** Aires de jeux : seulement près d'une gare ou de l'utilisateur, à ce rayon au plus (D091). */
      rayonAiresDeJeuxM: schemaDistanceM,
      sousCategoriesAiresDeJeux: z.array(z.string().min(1)),
      /** Sous-catégories gardées en base mais cachées de tous les écrans (`lieu.masque`, D093). */
      sousCategoriesMasquees: z.array(z.string().min(1)),
      /**
       * Carte : au-delà du rayon à pied de toute gare, un lieu de ces sources et catégories n'apparaît que
       * s'il a une description, une photo, un label ou un article Wikipédia (D092).
       */
      lieuxPauvresSources: z.array(z.string().min(1)),
      lieuxPauvresCategories: z.array(schemaCategorie),
      /** Sous-catégories jamais retirées par ce tri : presque toujours de vraies visites (D092). */
      lieuxPauvresToujoursGardes: z.array(z.string().min(1)),
      /** Carte : rayon (px) dans lequel des lieux se regroupent en une bulle. */
      bullesRayonPx: z.number().int().positive(),
      /** Carte : au-delà de ce zoom, plus de bulles, chaque lieu a son icône. */
      bullesZoomMax: z.number().positive(),
      /**
       * Carte : décalage [droite, bas] des bulles (cercle et nombre), pour que le point d'une gare ne cache
       * pas leur nombre ; les icônes des lieux restent à leur place exacte (Hardy, 13/11).
       */
      bullesDecalagePx: z.tuple([z.number(), z.number()]),
    }),
    /**
     * Photos des lieux (D100, D101) : une par lieu, crédit obligatoire. Motifs comparés sans majuscules,
     * accents ni ponctuation ; une licence est libre si elle commence par l'un des préfixes et ne contient
     * aucun des mots refusés (« CC BY-NC » : pas d'usage commercial).
     */
    photos: z.strictObject({
      largeurPetitePx: z.number().int().positive(),
      largeurGrandePx: z.number().int().positive(),
      /**
       * Au-delà, une photo pas encore chargée est abandonnée et l'icône de la catégorie reste (D103) :
       * Tourinsoft répond en 0,6 à 3,5 s d'habitude, parfois en 12 s ou jamais (mesures du 17/11).
       */
      delaiMaxMs: z.number().int().positive(),
      /**
       * TEMPORAIRE (D104), pour que la démo ne paraisse pas vide : dans « Près de vous », « Près de la
       * gare de… » et l'écran Lieux, les lieux avec une photo passent d'abord ; chaque groupe garde l'ordre
       * habituel (distance, ou temps total). `false` = l'ordre d'avant, intact. À repasser à `false` quand
       * la plupart des lieux auront une photo (nos images ou une autre source).
       */
      enPremier: z.boolean(),
      extensionsImages: z.array(z.string().regex(/^[a-z0-9]+$/)).min(1),
      motifsFichiersExclus: z.array(z.string().min(2)),
      motifsCartesPostales: z.array(z.string().min(2)),
      licencesLibres: z.array(z.string().min(2)).min(1),
      motifsLicencesRefusees: z.array(z.string().min(2)),
      auteursVides: z.array(z.string().min(1)),
      /** Appels à Wikimedia : paquets de titres, pause entre deux appels, tentatives si le serveur refuse. */
      api: z.strictObject({
        taillePaquet: z.number().int().min(1).max(50),
        pauseMs: z.number().int().min(0),
        tentatives: z.number().int().min(1),
      }),
    }),
    /**
     * Textes Wikipédia des lieux (D123) : titres par appel. 20 au plus : l'API ne donne l'introduction
     * (`extracts`, `exintro`) que de 20 articles par demande. Pause et tentatives : `photos.api`.
     */
    wikipedia: z.strictObject({
      textes: z.strictObject({ taillePaquet: z.number().int().min(1).max(20) }),
    }),
    voiture: schemaMode,
    rail: z.strictObject({ coefDetour: z.number().min(1) }),
    rayons: z.strictObject({
      autourDeMoiDefautM: schemaDistanceM,
      autourDeMoiOptionsM: z.array(schemaDistanceM).min(1),
      mobiliteM: schemaDistanceM,
      cyclableM: schemaDistanceM,
    }),
    /** Remplacer la gare la plus proche (D064) : gare à pied, avec assez de trains en plus. */
    gareConseillee: z.strictObject({
      distanceMaxM: schemaDistanceM,
      ratioTrainsMin: z.number().min(1),
    }),
    /** Durées de validité par type de données (D068) ; le temps réel (P1) aura la sienne. */
    cache: z.strictObject({
      /** Réponses contenant le prochain train : navigateur, réutilisation et rafraîchissement. */
      horairesPrevusS: z.number().int().positive(),
      /** Réponses sans heure de train (lieux, gares, sources) : réutilisation pendant la navigation. */
      donneesStablesS: z.number().int().positive(),
      /** Un train parti disparaît de l'écran au plus tard après ce délai. */
      horlogeTrainsS: z.number().int().positive(),
      /** Service worker (D071) : durée d'une copie hors ligne et nombre de copies par cache. */
      horsLigneS: z.number().int().positive(),
      horsLigneEntrees: z.number().int().positive(),
      /** Sans réponse du réseau après ce délai, la copie est servie. */
      reseauMaxS: z.number().int().positive(),
      /** Page indisponible hors ligne : rythme de vérification du retour du réseau. */
      verificationReseauS: z.number().int().positive(),
    }),
    durees: z.strictObject({
      trainMaxOptionsMin: z.array(z.number().int().positive()).min(1),
      tranchesTempsMin: z.array(z.number().int().positive()).min(1),
    }),
    journee: z.strictObject({
      arriveeMaxAller: schemaHeure,
      dureeVisiteMin: z.number().int().positive(),
    }),
    lieux: z.strictObject({
      /**
       * Ordre d'affichage des catégories partout dans l'application (pastilles, fiche destination, cartes de
       * destination, D130) : les 5 catégories, chacune une fois. L'ordre de `CATEGORIES` ne sert qu'à valider.
       */
      ordreCategories: z
        .array(schemaCategorie)
        .refine(
          (liste) =>
            liste.length === CATEGORIES.length && new Set(liste).size === CATEGORIES.length,
          {
            message: `Les ${CATEGORIES.length} catégories, chacune une fois : ${CATEGORIES.join(', ')}.`,
          },
        ),
      /** Longueur maximale d'une description : coupe à une fin de phrase, sinon au mot (docs/04 § 4.4, D105). */
      descriptionMaxCaracteres: z.number().int().positive(),
      /**
       * Sources de lieux dont la description passe avant le texte Wikipédia (D123) : DATAtourisme, écrit par
       * les offices de tourisme pour les visiteurs (822 caractères en moyenne, 26/11). Les autres (OSM : 86)
       * passent après lui. Nos propres textes (`wagoo`) passent toujours en premier.
       */
      descriptionsAvantWikipedia: z.array(z.string().min(1)),
      /** Tags OSM `clé=valeur` des lieux en longueur (canal) : tracé gardé, pas seulement un point (D043). */
      enLongueurOsm: z.array(z.string().regex(/^[^=\s]+=[^=\s]+$/, 'clé=valeur attendu')),
      /** Tronçons de même nom à moins de cette distance : un seul lieu en longueur (D043). */
      raccordTronconsM: schemaDistanceM,
      /** Fiches décrivant une ville entière : gardées en base, jamais listées (D057). Noms comparables. */
      fichesVille: z.strictObject({
        sources: z.array(z.string().min(1)),
        prefixes: z.array(z.string().min(1)),
        exceptions: z.array(z.string().min(1)),
      }),
      /** Règles de l'onglet Lieux seulement (D057) ; « Près de vous » et la fiche destination gardent ces lieux. */
      ongletLieux: z.strictObject({
        /** Retirées quand le nom n'est que la sous-catégorie (« Aire de jeux »). */
        sousCategoriesNomPropreRequis: z.array(z.string().min(1)),
      }),
    }),
    /** Doublons entre sources, en deux paliers (docs/04 § 4.6, D043). Noms comparés sans accents. */
    dedoublonnage: z.strictObject({
      distanceM: schemaDistanceM,
      similariteNom: z.number().min(0).max(1),
      /** Palier large (grands lieux dont le point diffère selon la source) : nom presque identique et même catégorie. */
      distanceLargeM: schemaDistanceM,
      similariteNomLarge: z.number().min(0).max(1),
      /** Paires du palier proche entre ce seuil et `similariteNom` : rapport à relire, pas de fusion. */
      similariteARelire: z.number().min(0).max(1),
      prioriteSources: z.array(z.string().min(1)).min(1),
    }),
    /** Sous-catégories regroupées en un site, avec leur distance (D043). Jamais tout le patrimoine. */
    regroupementSites: z
      .array(z.strictObject({ sousCategorie: z.string().min(1), distanceM: schemaDistanceM }))
      .refine((l) => new Set(l.map((r) => r.sousCategorie)).size === l.length, {
        message: 'Sous-catégorie en double dans regroupementSites',
      }),
    /** « Parc / jardin… du <nom complet du château> » à moins de cette distance : partie du site du château (D045). */
    regroupementParcChateau: z.strictObject({ distanceM: schemaDistanceM }),
    /** Arrêts de même nom d'un réseau à moins de cette distance (quais opposés) : un seul arrêt (D046). */
    mobilite: z.strictObject({ regroupementQuaisM: schemaDistanceM }),
    /** Classement des destinations (D049, D050). */
    destinations: z.strictObject({
      /** Moins de lieux à pied que ce seuil (catégories demandées) → en fin de liste, jamais supprimée. */
      lieuxMinEnTete: z.number().int().min(1),
      /** Mot entier qui, dans le nom d'une gare, en fait une arrivée hors de la ville (gare TGV) : sa propre carte. */
      motGareHorsVille: z.string().regex(/^[A-Za-zÀ-ÿ-]+$/, 'Un seul mot attendu'),
    }),
    limites: z.strictObject({
      gares: z.number().int().positive(),
      lieux: z.number().int().positive(),
      /** Onglet Lieux en rangées (D121) : lieux montrés dans une rangée avant « Voir tout ». */
      lieuxParRangee: z.number().int().positive(),
      /** Onglet Lieux en rangées : rangées par « Voir plus ». */
      rangeesParPage: z.number().int().positive(),
      /** « Les incontournables » en tête de l'onglet Lieux (D129) : lieux montrés au plus (une longue rangée fige Safari, D122). */
      incontournablesMax: z.number().int().positive(),
      /** Fiche destination, onglet Lieux : lieux montrés par catégorie avant « Voir les N autres ». */
      lieuxParCategorie: z.number().int().positive(),
      destinations: z.number().int().positive(),
      /** Feuille d'Explorer : destinations montrées d'abord, puis à chaque « Voir plus » (D122). */
      destinationsParPage: z.number().int().positive(),
      trains: z.number().int().positive(),
      /** Page « Y aller » : horaires d'aller en pastilles avant « Tous ». */
      pastillesHoraires: z.number().int().positive(),
      mobilites: z.number().int().positive(),
      /** Résultats de la recherche de ville (gares de la base d'abord, puis API Adresse). */
      geocodage: z.number().int().positive(),
    }),
    impact: z.strictObject({
      source: z.string().min(1),
      dateReleve: z.iso.date(),
      facteursCo2GParKm: z.strictObject({
        TGV: schemaFacteurCo2,
        TER: schemaFacteurCo2,
        INTERCITES: schemaFacteurCo2,
        VOITURE: z.number().positive(),
        AVION: schemaFacteurCo2,
      }),
      occupantsVoiturePartagee: z.number().int().min(2),
      distanceMinAvionKm: z.number().positive(),
    }),
    /** Lien du bouton « Acheter mon billet » (D063). */
    billetterie: z.strictObject({ url: z.url({ protocol: /^https$/ }) }),
    /** « Voir l'itinéraire » vers la gare de départ (D096) : Plans sur iPhone, Google Maps ailleurs. */
    itineraire: z.strictObject({
      apple: z.url({ protocol: /^https$/ }),
      google: z.url({ protocol: /^https$/ }),
    }),
    prix: z
      .strictObject({
        aCalibrer: z.boolean(),
        source: z.string().min(1).nullable(),
        /** Date du calibrage des prix au km (D048). */
        dateCalibrage: z.iso.date().nullable(),
        parKm: z.strictObject({ TER: schemaPrixKm, INTERCITES: schemaPrixKm, TGV: schemaPrixKm }),
        margeFourchette: z.number().min(0).max(1),
      })
      .refine(
        (prix) =>
          prix.aCalibrer ||
          (prix.source !== null &&
            prix.dateCalibrage !== null &&
            Object.values(prix.parKm).every((v) => v !== null)),
        {
          message:
            'Prix calibré (aCalibrer = false) : la source, la date du calibrage et tous les prix au km sont obligatoires.',
        },
      ),
  })
  .refine((p) => p.dedoublonnage.distanceLargeM > p.dedoublonnage.distanceM, {
    message: 'Le palier large du dédoublonnage doit dépasser le palier proche.',
    path: ['dedoublonnage', 'distanceLargeM'],
  })
  .refine((p) => p.dedoublonnage.similariteARelire < p.dedoublonnage.similariteNom, {
    message: 'Le seuil « à relire » doit être sous la similarité de fusion.',
    path: ['dedoublonnage', 'similariteARelire'],
  })
  .refine((p) => p.acces.rayonAiresDeJeuxM <= p.acces.rayonPiedM, {
    message: 'Le rayon des aires de jeux ne peut pas dépasser le rayon à pied.',
    path: ['acces', 'rayonAiresDeJeuxM'],
  })
  .refine((p) => p.acces.rayonPiedM < p.acces.rayonVeloM, {
    message: 'Le rayon à vélo doit dépasser le rayon à pied.',
    path: ['acces', 'rayonVeloM'],
  })
  .refine((p) => p.acces.rayonParkingVeloM < p.acces.rayonPiedM, {
    message: 'Le rayon des parkings vélo doit rester sous le rayon à pied.',
    path: ['acces', 'rayonParkingVeloM'],
  })
  .refine((p) => p.rayons.autourDeMoiOptionsM.includes(p.rayons.autourDeMoiDefautM), {
    message: 'Le rayon « autour de moi » par défaut doit faire partie des options.',
    path: ['rayons', 'autourDeMoiDefautM'],
  });

export type Parametres = z.infer<typeof schemaParametres>;

/** Paramètres validés au chargement : un fichier invalide arrête l'application ou le traitement. */
export const parametres: Parametres = schemaParametres.parse(parametresBruts);
