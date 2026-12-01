# Glossaire

> **Version** 1.34 · **Date** 01/12/2026
> **Dépend de :** —
> **Utilisé par :** tous les documents et tout le code
> **Rôle :** un terme = un sens = un nom dans le code. Avant de nommer une variable, une table ou un composant, vérifier ici. Un terme absent ? L'ajouter ici **avant** de l'utiliser.

---

## Règles de nommage rappelées

- Code TypeScript : `camelCase` (variables, fonctions), `PascalCase` (types, composants).
- SQL : `snake_case`.
- Pas d'accents dans les identifiants. Accents dans les textes affichés.
- Un terme anglais n'est utilisé que s'il est imposé par un outil (`page.tsx`, `route.ts`, `useQuery`).

---

## Termes métier

| Terme (interface) | Définition | TypeScript | SQL | À ne pas confondre avec |
|---|---|---|---|---|
| **Gare** | Gare de voyageurs SNCF, identifiée par son code UIC | `Gare`, `gareId` | table `gare`, `gare_id` | Arrêt de bus (→ mobilité locale) |
| **Code UIC** | Identifiant international d'une gare, 8 chiffres (ex. `87713040`) ; **identifiant public** d'une gare dans l'API et les liens, cherché parmi tous ses codes (D052) | `uic` | `uic`, `codes_uic` | Code INSEE (commune), `id` interne |
| **Clé de lieu** | Identifiant public stable d'un lieu, tiré de sa source : `osm-way-123456`, `datatourisme-<uuid>` ; survit à une base recréée (D052) | `cle` | `lieu.cle` (générée) | `id` interne |
| **Commune** | Commune française du Code officiel géographique (INSEE) ; porte le nom et le département | `Commune` | table `commune` | Ville saisie par l'utilisateur (→ API Adresse) |
| **Code INSEE** | Code officiel d'une commune, 5 caractères (ex. `21231` Dijon, `2A004` Ajaccio) | `codeInsee` | `code_insee` | Code postal, code UIC |
| **Contour** | Limite d'une commune de la région ; un lieu appartient à la commune dont le contour contient son point (D041) | `contour` | `commune.contour` | Emprise (rectangle de la région, `parametres.region.emprise`) |
| **Gare de départ** | Gare d'où part l'utilisateur (la plus proche ou choisie) | `gareDepart` | `gare_depart_id` | — |
| **Gare desservie** | Gare d'où part au moins un train direct pendant la période chargée (une ligne de `liaison_directe` comme départ) ; une gare non desservie reste en base, cachée, et revient seule au prochain import qui lui redonne des trains (D134, prévu après la soutenance, `etudes/perimetre-gares.md`) | `desservie` | — | Gare fermée, gare supprimée |
| **Gare d'arrivée** | Gare de la destination | `gareArrivee` | `gare_arrivee_id` | — |
| **Destination** | Une **ville** atteignable en train direct depuis la gare de départ (ses gares d'arrivée regroupées par commune), avec les lieux à pied de sa gare en tête ; la fiche, elle, est celle d'une gare (D047) | `Destination` | *(vue calculée, pas de table)* | Lieu |
| **Recherche de destination** | Filtre d'Explorer par le nom d'une destination (ville, commune ou gare), sans changer la gare de départ : texte tapé, ou destination touchée dans la liste (D084) | `Recherche`, `recherche`, `destination` (UIC) | *(interface seulement, dans l'adresse de la page)* | Recherche de ville (→ départ, API Adresse) |
| **Barre du trajet** | Bouton d'une ligne en haut d'Explorer : « Ma position → Où allez-vous ? » (ou « Gare de Dijon → … », D136) ; le départ ouvre « D'où partez-vous ? », la destination « Où allez-vous ? » (D084) ; sur téléphone, la page « Trajet » (D085) | `BarreTrajet` | — | Puce de localisation (écran Lieux) |
| **Page « Trajet »** | Sur téléphone, page plein écran avec les champs Départ et Destination, ouverte par la barre du trajet (D085) | `PageTrajet`, `PagePleinEcran` | — | Feuille (sur ordinateur) |
| **Page « Y aller »** | Page du trajet jusqu'à un lieu (ou jusqu'à une gare) : vous, votre gare, le train choisi, la gare d'arrivée, la marche jusqu'au lieu, le retour, le prix estimé et la billetterie ; ouverte par « Y aller en train » de la fiche d'un lieu ; son adresse est son seul état et se partage (D131) ; **à pied depuis vous** (`/y-aller?lieu=…`), sans train, quand le lieu est à pied de votre position, qui n'entre jamais dans l'adresse (D132) | `EcranYAller`, `AdresseYAller`, `lienYAller` | — | Page « Trajet » (choix du départ et de l'arrivée) ; fiche destination |
| **Train choisi** | Train aller de la page « Y aller » : celui de l'adresse (`aller`, secondes GTFS du départ) s'il n'est pas encore parti, sinon le prochain (D131) | `trainChoisi`, `aller` | — | Prochain train (carte de destination) |
| **Mode destination** | État d'Explorer quand une destination est choisie : section « Près de la gare de… » en bas, train vers elle, « Filtres » réduit à « Quand ? » (D089) | `sectionPresDe`, `modeDestination` | — | Recherche de destination (le texte tapé) |
| **Bulle (carte)** | Groupe de lieux proches sur la carte, avec leur nombre ; elle se divise en zoomant, jusqu'aux icônes (D092 ; remplace la bulle par gare de D088) | `CoucheLieux`, `COUCHE_BULLES` | — | Point de la gare, icône de lieu |
| **Niveau d'accès** | Comment rejoindre un lieu depuis la gare, d'après sa distance à pied : « pied » (≤ `acces.rayonPiedM`), « vélo » (≤ `acces.rayonVeloM`), sinon « loin » (D091) | `NiveauAcces`, `niveauAcces` | — | Distance à pied |
| **Gare hors de la ville** | Gare dont le nom contient « TGV » (`destinations.motGareHorsVille`) : le train n'arrive pas en ville ; elle forme sa propre destination, au nom de la gare, avec « à <commune> » dessous (D049) | `horsVille` | — | Gare de la ville |
| **Peu de lieux** | Destination de la région avec moins de `destinations.lieuxMinEnTete` (3) lieux à pied des catégories demandées : en fin de liste, jamais supprimée (D050) | `peuDeLieux` | — | Sans lieu (0 : retirée par le filtre des envies) |
| **Gare en tête** | Gare d'une destination qui a le plus de trains ce jour-là (à égalité, la plus rapide) : ses valeurs remplissent la carte de destination ; les autres gares de la ville sont listées à côté (D047) | `gare` (dans `Destination`), `autresGares` | — | Gare d'arrivée |
| **Lieu** | Point d'intérêt : musée, château, parc, aire de jeux, festival… | `Lieu`, `lieuId` | table `lieu`, `lieu_id` | « POI » (terme interdit dans le code) |
| **Catégorie secondaire** | Catégorie sous laquelle un lieu apparaît aussi quand on filtre ; sa catégorie principale reste affichée (D060) | `categoriesSecondaires` | `lieu.categories_secondaires` | Catégorie |
| **Fiche de ville** | Fiche DATAtourisme décrivant une ville entière : gardée en base, jamais listée (D057) | `ficheVille` | `lieu.fiche_ville` | Lieu, label |
| **Lieu accessible** | Lieu à pied d'une gare atteinte en train direct depuis la gare de départ (onglet Lieux, D056) | `lieuxDesGaresAtteintes` | — | Lieu autour de l'utilisateur |
| **Rangée** | Ligne horizontale de l'onglet Lieux, avec son titre, son nombre et « Voir tout ». Pour l'instant une seule sorte : les lieux accessibles d'une gare d'arrivée, la plus proche en train d'abord ; d'autres sortes pourront s'ajouter (D121) | `Rangee`, `rangees` (champ `type`) | — | Carte de destination (une ville, D047) |
| **Mon espace** | Onglet montrant favoris et récompenses, **fictif en v1**, marqué « Aperçu · bientôt » (D054) | `MonEspace` | — | Compte utilisateur |
| **Catégorie** | Famille de lieux : `enfants`, `nature`, `parcs`, `patrimoine`, `culture` | `Categorie` | `categorie` | Sous-catégorie |
| **Sous-catégorie** | Précision libre dans une catégorie (ex. « aire de jeux », « château ») | `sousCategorie` | `sous_categorie` | — |
| **Doublon** | Même lieu publié par deux sources (DATAtourisme et OSM) : le lieu de la source prioritaire est gardé, l'autre pointe vers lui (D043) | `doublonDe` | `lieu.doublon_de` | Site ; trains en jumelage |
| **Site** | Plusieurs lieux d'une même sous-catégorie très proches qui forment une seule destination (29 grottes d'Arcy-sur-Cure, Bibracte) ; affiché par son **représentant** (D043) | `siteDe` | `lieu.site_de` | Doublon (même lieu en double) |
| **Lieu en longueur** | Lieu décrit par un tracé plutôt qu'un point (canal) ; rattaché aux gares proches de son tracé, une fois par gare (D043) | `trace` | `lieu.trace` | Aménagement cyclable (table à part, E07) |
| **Règle de catégorie** | Correspondance « valeur d'une source → catégorie » ; sans catégorie, elle écarte le lieu (exclusion) | `RegleCategorie` | table `categorie_regle` | — |
| **Étiquette** | Une valeur d'un lieu confrontée aux règles : classe DATAtourisme (`Museum`) ou tag OSM (`leisure=park`) | `Etiquette` | `cle`, `valeur` | Catégorie, sous-catégorie |
| **Signe de sortie** | Indice qu'un élément OSM vaut le déplacement : lien Wikipédia ou Wikidata, Monument historique, tag tourisme ou loisirs, baignade (condition `notable`) | `estNotable` | `condition = 'notable'` | Nom seul |
| **Autour de moi** | Lieux et gares à distance de marche de la position de l'utilisateur | `autour` | — | Destination |
| **Rayon** | Distance maximale de recherche, en mètres | `rayonM` | `rayon_m` | — |
| **Distance à pied** | Distance estimée de marche : distance à vol d'oiseau × coefficient de détour | `distanceMarcheM` | `distance_m` | Distance à vol d'oiseau |
| **Durée à pied** | Distance à pied ÷ vitesse de marche | `dureeMarcheMin` | `duree_marche_min` | — |
| **Liaison directe** | Deux gares reliées par au moins un train sans correspondance à une date donnée | `LiaisonDirecte` | table `liaison_directe` | Itinéraire (hors périmètre) |
| **Trajet** | Un train précis (un « trip » GTFS) | `Trajet`, `trajetId` | table `trajet`, `trajet_id` | Liaison directe |
| **Parcours** | Sur la carte, la ligne qui relie les arrêts du prochain train direct vers la destination sélectionnée ; droite entre deux arrêts, ce n'est pas le tracé des rails | `parcours`, `arretsDuTrain` | — | D074 |
| **Trains en jumelage** | Deux trajets (deux numéros) aux mêmes heures de départ et d'arrivée entre deux gares : rames attelées, **un seul train** pour le voyageur ; affiché avec ses deux numéros (« TGV 12177 / 5537 ») | `numeros` | — | Doublon |
| **Passage** | L'arrêt d'un trajet dans une gare, avec ses heures | `Passage` | table `passage` | — |
| **Type de train** | `TER`, `INTERCITES`, `TGV`, `AUTRE` (règle : `04` § 4.2) | `TypeTrain` | `type_train` | Mode GTFS (texte brut du `stop_id`) |
| **Montée interdite / descente interdite** | Arrêt où l'on ne peut pas monter / pas descendre (`pickup_type` / `drop_off_type` = 1) | `monteeInterdite`, `descenteInterdite` | `montee_interdite`, `descente_interdite` | — |
| **Date de service** | Jour d'exploitation d'un train, au format `AAAA-MM-JJ`, en heure de Paris | `dateService` | `date_service` | Date UTC |
| **Date du jour** | La date d'aujourd'hui **à Paris**, calculée une fois puis passée en paramètre | `dateDuJour` | `date_du_jour` | `new Date()` |
| **Heure actuelle** | L'heure qu'il est **à Paris**, en secondes depuis minuit, avec la date du jour ; obtenue une fois par `maintenantParis()`, puis passée en paramètre | `maintenantParis()`, `heureActuelleS` | `heure_actuelle_s` | `new Date()` |
| **Heure en secondes** | Heure GTFS en secondes depuis minuit ; peut dépasser 86 400 (train après minuit) | `departS`, `arriveeS` | `depart_s`, `arrivee_s` | Horodatage |
| **Aller / Retour** | Trains gare de départ → gare d'arrivée, et l'inverse, à la même date | `aller`, `retour` | — | — |
| **Première arrivée** | Heure d'arrivée la plus tôt d'un train direct à la gare d'arrivée ce jour-là | `premiereArriveeS` | `premiere_arrivee_s` | Premier départ |
| **Dernier retour** | Dernier train direct du retour ce jour-là (dernier départ de la liaison inverse) | `dernierRetour` | `dernier_depart_s` de la liaison inverse | — |
| **Faisable dans la journée** | Première arrivée avant `journee.arriveeMaxAller` ET dernier retour au moins `journee.dureeVisiteMin` après (D040) | `faisableJournee` | `faisable_journee` | — |
| **Durée de trajet** | Durée minimale d'un train direct entre deux gares, en minutes | `dureeTrajetMin` | `duree_min` | — |
| **Fréquence** | Nombre de trains directs dans la journée (trains en jumelage comptés une fois) | `nbTrains` | `nb_trains` | — |
| **Mobilité locale** | Moyen de transport à l'arrivée : arrêt de bus, arrêt de tram, station de vélos ou de trottinettes | `MobiliteLocale` | table `mobilite_locale` | Train |
| **Car régional** | Ligne de car interurbain (Mobigo) desservant une gare : **transport sur place** (type `CAR`), jamais un trajet vers la destination, qui se fait en train (D046) | `'CAR'` | `mobilite_locale.type` | Car SNCF (exclu des trajets, E03) |
| **Type de mobilité** | `BUS`, `TRAM`, `CAR`, `VELO`, `TROTTINETTE`, `AUTRE`, `PARKING_VELO` | `TypeMobilite` | `type` | — |
| **Photo du lieu** | Une seule photo par lieu au plus, avec son **crédit** (auteur ou crédit, licence) ; prise d'abord sur Wikimedia (fichier OSM, image de l'article Wikipédia, image Wikidata), sinon sur DATAtourisme ; sinon l'icône de la catégorie. On ne garde que l'adresse de sa **vignette** (D100, D101) | `photo`, `PhotoChoisie` | table `photo_lieu` | `lieu.image_url` (photo brute de la source, pas affichée telle quelle) |
| **Description ajoutée** | Texte d'un lieu qui ne vient pas de la source du lieu : l'introduction de son article Wikipédia (origine `wikipedia`), ou plus tard nos propres textes (origine `wagoo`), rangés par la clé du lieu. Affichée par priorité : nos textes, puis la description de la source, puis Wikipédia (D123) | `DescriptionAjoutee`, `origine` | table `description_lieu` | `lieu.description` (texte de la source du lieu) |
| **Lieu ajouté** (prévu, E19) | Lieu choisi à la main, hors du périmètre à pied : un lieu d'une source enrichi par sa clé, ou un lieu créé avec la source `wagoo` ; un fichier par lieu, relu en PR | `LieuWagoo` | source `wagoo` de `lieu` | Lieu à pied d'une gare (`lieu_gare`) |
| **Accès particulier** (prévu, E19) | Comment aller d'une gare à un lieu ajouté autrement qu'à pied (navette, bus…), décrit par nous avec sa durée annoncée et sa période ; jamais calculé | `AccesLieu` | table `acces_lieu` | Lien « à pied » (`lieu_gare`), correspondance en train |
| **Bloc de fiche** (prévu, E19) | Information en plus dans la fiche d'un lieu ajouté (événement, randonnée, conseil, lien), avec sa fenêtre d'affichage et son crédit | `BlocLieu` | table `bloc_lieu` | Description du lieu |
| **Vignette** | Version réduite d'une photo fournie par sa source : petite (`photos.largeurPetitePx`, cartes) et grande (`photos.largeurGrandePx`, fiche lieu) ; jamais l'original (D100) | `urlPetite`, `urlGrande` | `url_petite`, `url_grande` | Icône de catégorie |
| **Crédit (photo)** | Auteur et licence d'une photo, lus automatiquement (Commons : `Artist`, `LicenseShortName` ; DATAtourisme : `credits`) et toujours affichés avec elle. Sans crédit lisible, pas de photo (D100) | `auteur`, `licence` | `auteur`, `licence` | Attribution d'une source (écran Sources) |
| **Droits (photo)** | Période pendant laquelle une photo DATAtourisme peut être montrée (`droits_debut`, `droits_fin`) ; vérifiée à la date du jour, à l'affichage (D100) | `droitsDebut`, `droitsFin` | `droits_debut`, `droits_fin` | Licence |
| **Parking vélo** | Emplacement OpenStreetMap (`amenity=bicycle_parking`) à `acces.rayonParkingVeloM` d'une gare au plus : la preuve qu'on peut y laisser son vélo, seule raison d'afficher une durée à vélo vers sa gare de départ (D097). Pas un transport sur place | `parkingVelo`, `'PARKING_VELO'` | `mobilite_locale.type` | Station de vélos en libre-service (`VELO`) |
| **Vélos disponibles** | Nombre de vélos libres en direct dans une station (GBFS), jamais stocké | `velosDisponibles` | — | Station (emplacement, stocké) |
| **Début du week-end** | Samedi à venir, ou aujourd'hui si on est samedi ou dimanche | `debutDuWeekEnd` | — | — |
| **Partage** | Copie ou envoi du lien de la page (filtres et destination inclus dans l'URL) | `partager` | — | Favori |
| **Ligne ferroviaire** | Tracé géographique d'une ligne de train (affichage carte) | `LigneFerroviaire` | table `ligne_ferroviaire` | Trajet |
| **Aménagement cyclable** | Piste ou voie verte (affichage carte, P1) | `AmenagementCyclable` | table `amenagement_cyclable` | — |
| **Incontournable** | Lieu de la liste de Hardy des plus visités de la région en 2024 (BFC Tourisme, Côte-d'Or Attractivité), montré dans la rangée « Les incontournables » en tête de l'onglet Lieux s'il est à pied d'une gare atteinte en train direct (D129) | `rangIncontournable`, `lieuIncontournable` | table `lieu_incontournable`, `rang` | Lieu avec photo d'abord (D104) ; lieu ajouté (E19) |
| **Impact** | Regroupe le CO₂ et le prix estimé d'un trajet | `Impact` | — | — |
| **CO₂ économisé** | Émissions voiture − émissions train pour le même trajet | `co2EconomiseKg` | — | — |
| **Prix estimé** | Fourchette de prix calculée au kilomètre, jamais un prix réel | `prixEstime` | — | Prix |
| **Tranche de temps** | Classe de durée pour colorer la carte : `<=30`, `<=60`, `<=90`, `>90` min (D055) | `trancheTemps` | — | — |
| **Source de données** | Un jeu de données ouvert utilisé (gares, GTFS, DATAtourisme…) | `SourceDonnees` | table `source_donnees` | — |
| **Exécution ETL** | Un lancement du traitement pour une source, avec son résultat | `ExecutionEtl` | table `execution_etl` | — |
| **Statut d'exécution** | Résultat d'une exécution ETL : `EN_COURS`, `SUCCES`, `ECHEC`, `IGNORE` (fichier inchangé) | `StatutExecution` | `statut` | — |
| **Point géographique** | Coordonnées WGS 84 (longitude, latitude), stockées en `geography(Point, 4326)` | `PointGeo` (`{ lon, lat }`) | `geom` | Position de l'utilisateur (jamais stockée) |
| **Échantillon** | Petit jeu de **données d'exemple** pour les tests, chargé uniquement dans la base de test | `echantillon` | source `echantillon`, dossier `db/echantillon/` | Vraies données |
| **Qualité Tourisme** | Label d'État attribué à certains lieux | `qualiteTourisme` | `qualite_tourisme` | — |
| **Horaires d'ouverture** | Horaires d'un lieu, au format `opening_hours` d'OpenStreetMap (aussi pour DATAtourisme), affichés en lignes françaises (D108) | `horaires` | `lieu.horaires` | Horaires d'un train (GTFS) |
| **Ligne d'horaires** | Une règle des horaires d'ouverture traduite : quand (dates, jours) et heures ; celle qui s'applique ce jour-là est résumée en haut (« Aujourd'hui, ven. 20 nov. : … ») | `LigneHoraires` | — | — |
| **Région pilote** | Région couverte par les données de la v1 : Bourgogne-Franche-Comté (27) | `region` | `region` | — |
| **Marque** | Nom commercial affiché (provisoire : Wagoo), défini dans `config/marque.ts` | `marque` | — | Nom de code `tourisme-en-train` |
| **Accroche** | Phrase courte de la marque sur l'écran de lancement (« Allez-y en train. »), définie dans `config/marque.ts` | `marque.accroche` | — | Slogan (`marque.slogan`, la phrase complète) |
| **Écran de lancement** | Écran du logo à l'ouverture de l'application, qui s'efface seul (D112) | `EcranLancement` | — | Écran de bienvenue |
| **Écran de bienvenue** | Écran du premier lancement, avant Explorer : explique l'application et fait choisir le départ (position, ville ou gare) (D113) | `EcranBienvenue`, `useAccueil`, `etapeAccueil` | — | Écran de lancement (le logo, à chaque ouverture) |
| **Paramètres** | Seuils métier partagés, définis dans `config/parametres.json` | `parametres` | `parametres` | Variables d'environnement |

---

## Termes techniques

| Terme | Sens dans ce projet |
|---|---|
| **Surface de marque** | Page ou carte posée sur le fond de la marque (fiche destination), avec ses jetons de couleur et de taille (D106) : `CadreFiche fond="marque"`, `--page-marque-*`, `--carte-sur-marque-*`, `vignette-arc` |
| **Étude d'architecture** | Document de `docs/etudes/` qui garde tout le détail d'une solution trouvée : audit, chiffres, options, décision de Hardy, architecture, tests, risques ; `DECISIONS.md` n'en garde qu'une entrée courte (D133) |
| **ETL** | Le traitement des données (`etl/`, TypeScript + SQL) : télécharger (Extract), transformer (Transform), charger (Load) |
| **Code commun** | Paquet `packages/commun` (`@tourisme/commun`), importé par l'app et par le traitement : schéma de `parametres.json`, `dateDuJour()`, types partagés |
| **Espace de travail (pnpm)** | Un seul dépôt contenant plusieurs paquets (`apps/web`, `etl`, `packages/commun`) installés ensemble |
| **GTFS** | Format standard des horaires de transport (fichiers CSV dans un ZIP) |
| **GBFS** | Format standard des vélos et trottinettes en libre-service |
| **PostGIS** | Extension de PostgreSQL pour les données géographiques |
| **Service** | Fonction de `features/*/server/` qui orchestre une réponse métier |
| **Requête** | Fonction qui interroge la base (`features/*/server/requetes.ts` ou `lib/db/`) |
| **Adaptateur** | Module de `lib/external/` qui parle à une API extérieure |
| **Contrat infra** | Accord entre l'app et l'infrastructure (`07-contrat-infra.md`) |
| **Tables temporaires de chargement** | Tables temporaires remplies par l'ETL, contrôlées, puis copiées dans les tables finales en une transaction |

---

## Termes interdits dans le code

| Interdit | Utiliser |
|---|---|
| `poi`, `POI`, `pointOfInterest` | `lieu` |
| `station` (pour une gare) | `gare` |
| `trip`, `stopTime` (hors lecture brute du GTFS) | `trajet`, `passage` |
| `today`, `now` pour la date métier | `dateDuJour` |
| `price` | `prixEstime` |
| `user` en v1 | — (pas de compte) |

---

## Historique

| Date | Version | Modification |
|---|---|---|
| 30/09/2026 | 1.0 | Création |
| 30/09/2026 | 1.1 | Vélos disponibles, début du week-end, partage |
| 05/10/2026 | 1.2 | ETL en TypeScript + SQL (plus de Python) — D024 |
| 09/10/2026 | 1.3 | Heure actuelle (`maintenantParis`) — D031 |
| 11/10/2026 | 1.4 | Statut d'exécution, point géographique, échantillon (E01) |
| 22/10/2026 | 1.5 | Montée et descente interdites ; type de train renvoie à `04` § 4.2 (E03) |
| 23/10/2026 | 1.6 | Commune et code INSEE (table `commune`) — D038 |
| 01/11/2026 | 1.7 | Trains en jumelage, première arrivée ; dernier retour et faisable dans la journée précisés (E04) — D040 |
| 01/11/2026 | 1.8 | Contour, étiquette, signe de sortie ; règle de catégorie d'exclusion (E05) — D041 |
| 02/11/2026 | 1.9 | Doublon, site, lieu en longueur (E06) — D043 |
| 02/11/2026 | 1.10 | Car régional (type `CAR`, E07) — D046 |
| 03/11/2026 | 1.11 | Destination = une ville ; gare en tête (E08) — D047 |
| 03/11/2026 | 1.12 | Gare hors de la ville, peu de lieux — D049, D050 |
| 03/11/2026 | 1.13 | Code UIC identifiant public, clé de lieu — D052 |
| 04/11/2026 | 1.14 | Mon espace — D054 ; tranches de temps — D055 |
| 04/11/2026 | 1.15 | Lieu accessible — D056 ; fiche de ville — D057 ; catégorie secondaire — D060 |
| 06/11/2026 | 1.16 | Parcours — D074 |
| 11/11/2026 | 1.17 | Recherche de destination, barre du trajet — D084 |
| 12/11/2026 | 1.18 | Page « Trajet » — D085 |
| 13/11/2026 | 1.19 | Mode destination, bulle de la carte — D088, D089 |
| 13/11/2026 | 1.20 | Niveau d'accès — D091 |
| 13/11/2026 | 1.21 | Bulle (carte) : groupe de lieux — D092 |
| 16/11/2026 | 1.22 | Parking vélo ; type de mobilité `PARKING_VELO` (et `CAR`, oublié) — D097 |
| 17/11/2026 | 1.23 | Photo du lieu, vignette, crédit et droits d'une photo — D100, D101 |
| 18/11/2026 | 1.24 | Surface de marque — D106 |
| 24/11/2026 | 1.25 | Accroche, écran de lancement — D112 |
| 24/11/2026 | 1.26 | Écran de bienvenue — D113 |
| 25/11/2026 | 1.27 | Rangée (onglet Lieux) — D121 |
| 25/11/2026 | 1.28 | Lieu accessible : nom dans le code `lieuxDesGaresAtteintes` (la liste `lieuxAccessibles` est retirée) — D121 |
| 26/11/2026 | 1.29 | Description ajoutée — D123 |
| 26/11/2026 | 1.30 | Lieu ajouté, accès particulier, bloc de fiche (prévus, E19) |
| 29/11/2026 | 1.31 | Incontournable — D129 |
| 30/11/2026 | 1.32 | Page « Y aller », train choisi — D131 |
| 01/12/2026 | 1.33 | Gare desservie (D134), étude d'architecture (D133) |
| 01/12/2026 | 1.34 | Barre du trajet : textes du départ — D136 |
