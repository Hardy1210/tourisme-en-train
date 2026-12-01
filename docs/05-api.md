# 05 — API de l'application

> **Version** 1.36 · **Date** 01/12/2026
> **Dépend de :** `00-vision.md`, `03-base-de-donnees.md`, `04-traitement-donnees.md`, `GLOSSAIRE.md`
> **Utilisé par :** `06-interface.md`, `07-contrat-infra.md` (route de santé), fiches E08, E09, E11, E12
> **Document de référence pour :** le contrat de chaque route (paramètres, réponse, erreurs, cache).

---

## 1. Règles communes

1. **Routes Next.js** dans `apps/web/src/app/api/**/route.ts`. Chaque route est **fine** : valider → appeler un service → répondre.
2. **Lecture seule** : uniquement `GET`. *Aucune route n'écrit en base en v1.*
3. **Validation Zod** de tous les paramètres (schémas dans `features/*/schemas.ts`). Paramètre invalide → `400`.
4. **Types de réponse dérivés des schémas Zod** (`z.infer`), jamais recopiés à la main.
5. **Format d'erreur unique :**
   ```json
   { "erreur": { "code": "PARAMETRE_INVALIDE", "message": "La date doit être au format AAAA-MM-JJ." } }
   ```
   Codes : `PARAMETRE_INVALIDE` (400) · `INTROUVABLE` (404) · `SERVICE_EXTERNE_INDISPONIBLE` (503, avec `"reessayable": true`) · `ERREUR_INTERNE` (500). Le message est en français, compréhensible, **sans détail technique**. Le détail va dans les journaux serveur.
6. **Positions :** `lat` et `lon` en degrés décimaux, validés (France métropolitaine : `parametres.empriseFrance`, lat 41–51,5, lon −5,5–10). **Jamais journalisés** : le journal des requêtes de Next.js est désactivé (`logging.incomingRequests: false`), l'URL contenant la position.
7. **Dates :** `date` au format `AAAA-MM-JJ`. Absente → **date du jour à Paris** calculée par `dateDuJour()` (`@tourisme/commun`). Doit être dans la fenêtre des horaires chargés, sinon `400` avec un message clair.
8. **Heures en réponse :** `{ s, texte, lendemain }` — secondes depuis minuit de la date de service **et** texte prêt à afficher (`"10:12"`, `lendemain: false`).
8 bis. **Identifiants publics stables** (D052) : une gare est désignée par son **code UIC** (`uic`, résolu parmi tous ses codes `codes_uic`), un lieu par sa **clé de source** (`cle`, ex. `osm-way-123456`). L'`id` interne de la base n'apparaît jamais dans une URL ni une réponse : il change quand la base est recréée (production, données figées de la soutenance).
9. **Catégories :** paramètre `categories=enfants,parcs` ; absent = toutes.
10. **Limites** issues de `parametres.limites`, jamais en dur.
11. **Cache HTTP** indiqué par route (`Cache-Control`). Les réponses dépendant de la position ne sont jamais mises en cache partagé.
12. **Attributions :** les réponses contenant des lieux incluent le code de leur `source` ; l'interface affiche l'attribution correspondante.
13. **Photo d'un lieu** (D100, D101) : toutes les routes qui renvoient un lieu (`/api/autour`, `/api/destinations/[uic]/lieux`, `/api/lieux/rangees`, `/api/lieux/[cle]`) donnent `photo: Photo | null`, avec `type Photo = { petite: string; grande: string; auteur: string; licence: string; licenceUrl: string | null; page: string | null; source: 'wikimedia_commons' | 'datatourisme_photos' }` (vignettes servies par la source, jamais copiées chez nous ; crédit **toujours** affiché avec la photo). `null` sans photo, **ou si ses droits ne sont pas en cours à la date du jour** (Paris, lue par la route, règle 3) ; au cache près (au plus un jour pour les routes en cache). La date du trajet (`/api/lieux?date`) ne compte pas : une photo se montre si ses droits sont en cours le jour où on la regarde. Remplace `imageUrl`, qui n'était affichée nulle part.

---

## 2. Liste des routes

| Méthode | Route | Fonction | Prio | Étape |
|---|---|---|---|---|
| GET | `/api/sante` | État de l'application et des données | P0 | E08 |
| GET | `/api/gares/proches` | Gares les plus proches d'une position | P0 | E08 |
| GET | `/api/autour` | Lieux autour d'une position | P0 | E08 |
| GET | `/api/carte/lieux` | Lieux de la carte d'une zone (position, gares), en bulles (D092, D094) | P0 | E11 |
| GET | `/api/destinations` | Destinations en train direct depuis une gare | P0 | E08 |
| GET | `/api/destinations/[uic]` | Résumé d'une destination (gare, lieux par catégorie, liaison) | P0 | E09 |
| GET | `/api/destinations/[uic]/lieux` | Lieux à pied depuis une gare | P0 | E09 |
| GET | `/api/lieux/rangees` | Onglet Lieux en rangées : une rangée par gare d'arrivée, ses premiers lieux et leur nombre (D121) | P0 | E11 |
| GET | `/api/lieux/[cle]` | Détail d'un lieu | P0 | E09 |
| GET | `/api/trains` | Trains directs aller et retour | P0 | E09 |
| GET | `/api/trains/arrets` | Arrêts du prochain train direct, pour la ligne sur la carte | P0 | E11 |
| GET | `/api/mobilites/[uic]` | Transports sur place | P0 | E09 |
| GET | `/api/impact` | CO₂ et prix estimé d'une liaison | P0 | E09 |
| GET | `/api/geocodage` | Recherche de ville / adresse | P0 | E09 |
| GET | `/api/geocodage/inverse` | Nom de la commune d'une position | P0 | E09 |
| GET | `/api/sources` | Sources, licences, dates | P0 | E09 |
| GET | `/api/lignes` | Tracés des lignes dans une emprise | P1 | E09 |
| GET | `/api/cyclable/[uic]` | Aménagements cyclables près d'une gare | P1 | E09 |
| GET | `/api/trains/temps-reel` | Statut temps réel des prochains trains | P1 | E09 |
| GET | `/api/mobilites/[uic]/velos` | Vélos disponibles en direct dans les stations proches | P1 | E09 |

---

## 3. Détail des routes

### 3.1 `GET /api/sante`
Utilisée par la supervision et le déploiement.
```ts
// 200 si tout va bien, 503 si la base est inaccessible
{ statut: "ok" | "degrade", base: "ok" | "erreur", dateDonnees: "2026-10-12" | null, version: "0.1.0" }
```
`dateDonnees` = date de la dernière exécution ETL réussie de `gtfs_sncf`. Pas de cache.

### 3.2 `GET /api/gares/proches?lat&lon&limite`
| Paramètre | Type | Défaut |
|---|---|---|
| `lat`, `lon` | nombre | obligatoire |
| `limite` | entier 1–10 | `parametres.limites.gares` |
```ts
{ gares: Array<{ uic: string; nom: string; commune: string | null; lat: number; lon: number; distanceM: number;
                 dureeMarcheMin: number; dureeVeloMin: number; dureeVoitureMin: number; dansRegion: boolean;
                 parkingVelo: boolean }>,
  uicConseille: string | null }
```
`gares` : les plus proches d'abord. `uicConseille` : gare de départ proposée par défaut (D064) : la plus proche, sauf si une gare de la région à `gareConseillee.distanceMaxM` au plus a aujourd'hui au moins `gareConseillee.ratioTrainsMin` fois plus de trains **et** dessert aujourd'hui au moins toutes ses destinations. Elle figure toujours dans `gares`. `parkingVelo` : un parking vélo OSM à `acces.rayonParkingVeloM` de la gare au plus (D097) ; la seule raison d'afficher une durée à vélo vers la gare. Cache : aucun (position).

### 3.3 `GET /api/autour?lat&lon&rayon&categories`
`categories` retient aussi les lieux dont c'est la catégorie secondaire (D060), comme toutes les routes de lieux. Sans `categories`, aucun filtre. Aires de jeux (`acces.sousCategoriesAiresDeJeux`) : seulement à `acces.rayonAiresDeJeuxM` au plus du point, quel que soit `rayon` (D091). La position n'est jamais enregistrée (règle 5).
| Paramètre | Type | Défaut |
|---|---|---|
| `lat`, `lon` | nombre | obligatoire |
| `rayon` | une valeur de `rayons.autourDeMoiOptionsM` | `rayons.autourDeMoiDefautM` |
| `categories` | liste | toutes |
```ts
{ lieux: Array<LieuResume>, total: number }
type LieuResume = { cle: string; nom: string; categorie: Categorie; sousCategorie: string | null;
                    distanceM: number; dureeMarcheMin: number; photo: Photo | null;  // § 1, point 13
                    qualiteTourisme: boolean; source: string; lat: number; lon: number }
```
**Tri :** les lieux avec une photo d'abord (D104, temporaire, `photos.enPremier`), puis les plus proches d'abord dans chaque groupe ; limite `parametres.limites.lieux`.
Cache : aucun (position).

### 3.3 bis `GET /api/carte/lieux?lat&lon&rayon&gares`
Les lieux de la carte d'une **zone** (D094) : autour d'un point (`lat`, `lon`, `rayon` parmi `rayons.autourDeMoiOptionsM` : la position ou la gare de départ, rayon du filtre « Distance autour de vous ») **et/ou** les lieux à pied d'une liste de gares (`gares`, codes UIC séparés par des virgules, au plus `limites.destinations` : les gares de destination affichées, ou la seule destination choisie). Au moins l'un des deux ; `lat`, `lon` et `rayon` vont ensemble. Sans limite de nombre (les bulles comptent tout). **Avec une position : jamais en cache** (règle 5) ; seulement des gares : en cache (`cache.donneesStablesS`). **JSON simple, jamais compressé par la route** : depuis Next.js 16.4.5, l'en-tête `Content-Encoding` d'une route est retiré, et un corps compressé arriverait illisible ; la compression gzip est faite par le proxy de production (D098). Ni doublon, ni membre d'un site, ni fiche de ville ; aires de jeux seulement si elles sont reliées à une gare ; loin de toute gare (aucune ligne `lieu_gare`), les lieux « pauvres » de `acces.lieuxPauvresSources` × `acces.lieuxPauvresCategories` (sans description, photo, label ni article Wikipédia) ne sont pas montrés, sauf `acces.lieuxPauvresToujoursGardes`. **Rien n'est supprimé de la base** : c'est une sélection (D092).
```ts
{ lieux: Array<[cle: string, lat: number, lon: number, categorie: Categorie, secondaires: Categorie[]]> }
```

### 3.4 `GET /api/destinations?gare&date&categories&dureeMax`
| Paramètre | Type | Défaut |
|---|---|---|
| `gare` | code UIC de la gare | obligatoire |
| `date` | `AAAA-MM-JJ` | date du jour (Paris) |
| `categories` | liste | toutes |
| `dureeMax` | une valeur de `durees.trainMaxOptionsMin` | la plus grande |

**Une destination = une ville** (D047) : les gares d'arrivée sont regroupées par commune de rattachement (`gare.code_insee` → `commune` : nom + département ; arrondissements = « Paris »). **Exception : une gare hors de la ville** (nom contenant le mot `destinations.motGareHorsVille`, « TGV ») forme **toujours sa propre carte**, au nom de la gare, même dans la commune d'une gare de ville (Mâcon Loché TGV, « à Mâcon ») — D049. Les valeurs de la carte sont celles de la **gare en tête** (le plus de trains ; à égalité, la plus rapide) ; la fiche (§ 3.5) reste celle d'une gare.
```ts
type Heure = { s: number; texte: string; lendemain: boolean };   // règle 8 (§ 1)
{ gareDepart: { uic: string; nom: string },
  date: string,
  destinations: Array<{
    titre: string;                     // nom de la carte : la commune ; le nom de la gare si horsVille ou commune inconnue
    commune: { nom: string | null; codeInsee: string | null };
    horsVille: boolean;                // gare TGV : afficher « à <commune> » sous le titre (D049)
    gare: { uic: string; nom: string; lat: number; lon: number; dansRegion: boolean };  // gare en tête
    autresGares: Array<{ uic: string; nom: string; dureeMin: number; nbTrains: number }>;
    dureeMin: number; trancheTemps: "<=30" | "<=60" | "<=90" | ">90";  // D055
    nbTrains: number;
    premierDepart: Heure;
    dernierRetour: Heure | null;       // dernier départ de la liaison inverse ; null si aucun retour direct
    prochainDepart: Heure | null;      // à partir de l'heure actuelle si date = aujourd'hui ; null s'il n'y en a plus
    prochaineArrivee: Heure | null;    // arrivée réelle du train de prochainDepart à la gare en tête
    typesTrain: TypeTrain[];
    distanceKm: number;
    lieuxParCategorie: Partial<Record<Categorie, number>>;  // gare en tête, seulement les catégories demandées
    peuDeLieux: boolean;                                     // région et moins de destinations.lieuxMinEnTete (3) lieux des catégories demandées (D050)
    faisableJournee: boolean;                                // liaison_directe.faisable_journee (D040)
    lieuxCharges: boolean;                                   // false hors région pilote
    co2EconomiseKg: number | null;     // aller-retour, voiture seule − train ; facteur le moins favorable de typesTrain ; null si inconnu
    prixEstime: { min: number; max: number; devise: "EUR" } | null;  // aller simple, type le plus cher ; null si prix.aCalibrer
  }> }
```
**Règles (D047, D049, D050) :**
- **Exclues :** les gares de la même commune que la gare de départ, gare TGV comprise. **Aucune durée minimale.**
- **Tri :** durée de la gare en tête croissante ; les destinations `peuDeLieux` (région, moins de `destinations.lieuxMinEnTete` lieux à pied des catégories demandées) passent **en fin de liste** (même tri entre elles), sans être cachées. Critère : « vaut un trajet en train », pas seulement « est rapide ».
- **Filtre des envies** (`categories` fourni) : une destination de la région avec **0** lieu des catégories choisies est **retirée** ; de 1 à N−1, elle passe en fin de liste ; les destinations hors région (`lieuxCharges = false`) **restent** à leur place.
- **Limite :** `parametres.limites.destinations` (150, garde-fou) ; `dureeMax` réduit la liste. Le filtre « faisable dans la journée » est appliqué par l'interface.
- **Calcul (D040) :** `dernierRetour` par jointure sur la liaison inverse (`03` § 3.5) ; `prochainDepart` et `prochaineArrivee` par **une seule requête groupée** sur `passage` pour toutes les gares en tête (jamais une requête par destination) ; `date` autre qu'aujourd'hui → `prochainDepart` = `premierDepart` et `prochaineArrivee` = arrivée de ce train. CO₂ et prix : fonctions pures de `lib/impact`, les mêmes que `/api/impact` (`04` § 6, D048).

Cache : `public, max-age=` `cache.horairesPrevusS` (`prochainDepart` dépend de l'heure actuelle, D047, D068).

### 3.5 `GET /api/destinations/[uic]?depuis&date`
En-tête de la fiche destination (D051). `depuis` : code UIC de la gare de départ (facultatif) ; `date` : comme § 3.4.
```ts
{ gare: { uic: string; nom: string; lat: number; lon: number; dansRegion: boolean;
          titre: string; commune: { nom: string | null; codeInsee: string | null }; horsVille: boolean },
  lieuxParCategorie: Partial<Record<Categorie, number>>,   // toutes catégories, > 0 seulement
  lieuxCharges: boolean,                                   // false hors région pilote
  liaison: null | {                                        // si `depuis` est fourni et qu'une liaison directe existe ce jour-là
    date: string; dureeMin: number; trancheTemps: string; nbTrains: number;
    premierDepart: Heure; dernierRetour: Heure | null; typesTrain: TypeTrain[]; distanceKm: number;
    faisableJournee: boolean; co2EconomiseKg: number | null;
    prixEstime: { min: number; max: number; devise: "EUR" } | null } }
```
Mêmes valeurs que la carte de destination (§ 3.4) : la fiche n'affiche jamais un autre chiffre. `404` si la gare est inconnue. Cache : `public, max-age=3600`.

### 3.6 `GET /api/destinations/[uic]/lieux?categories&rayon`
| Paramètre | Défaut |
|---|---|
| `categories` | toutes |
| `rayon` | `acces.rayonPiedM` (maximum, 2 000 m ; distance à pied, D091) |
```ts
{ lieux: Array<LieuResume>, total: number }   // distance et durée à pied depuis la gare (lieu_gare)
```
Les lieux avec une photo d'abord (D104, temporaire, `photos.enPremier`), puis les plus proches d'abord dans chaque groupe ; limite `parametres.limites.lieux`. `404` si la gare est inconnue. Cache : `public, max-age=86400`.

### 3.6 ter `GET /api/lieux/rangees?gare&date&categories&dureeMax&page`
Onglet Lieux en rangées (D121) ; elle remplace `GET /api/lieux` (D056, retirée le 25/11). Les lieux à pied des gares atteintes en train direct depuis `gare`, ce jour-là.
| Paramètre | Type | Défaut |
|---|---|---|
| `gare` | code UIC de la gare de départ | obligatoire |
| `date` | `AAAA-MM-JJ` | date du jour (Paris) |
| `categories` | liste | toutes |
| `dureeMax` | une valeur de `durees.trainMaxOptionsMin` | la plus grande |
| `page` | entier à partir de 1, compte des **rangées** | 1 |
```ts
{
  rangees: Array<
    | {
        type: 'incontournables';          // en tête de la page 1 seulement, absente s'il n'en reste aucun (D129)
        lieux: Array<LieuResume & { gare: { uic: string; nom: string }; dureeTrainMin: number }>;
        sources: Array<{ nom: string; producteur: string; url: string }>;  // ⓘ (config/sources.json)
      }
    | {
        type: 'gare';
        gare: { uic: string; nom: string };   // gare d'arrivée ; « Voir tout » ouvre sa fiche destination
        dureeTrainMin: number;
        total: number;                        // lieux à pied de cette gare, filtres compris
        lieux: LieuResume[];                  // au plus `limites.lieuxParRangee`
      }
  >;
  total: number;          // lieux distincts, toutes rangées confondues (le nombre du titre)
  totalRangees: number;
  pageSuivante: number | null;
}
```
- **Rangées :** une par gare d'arrivée qui a au moins un lieu avec ces filtres ; celles qui ont au moins un lieu avec photo d'abord (D104, `photos.enPremier`), puis la plus courte en train, puis le nom de la gare. `limites.rangeesParPage` rangées par page ; page au-delà de la fin : `rangees` vide, totaux conservés.
- **Dans une rangée :** les lieux avec une photo d'abord (D104, `photos.enPremier`), puis la marche la plus courte, puis la clé. Un lieu à pied de deux gares est dans les deux rangées, comme sur leurs fiches ; `total` (du titre) le compte une fois.
- **« Les incontournables » (D129) :** les lieux de `lieu_incontournable` parmi les mêmes lieux que les rangées (mêmes filtres, mêmes exclusions : `lieuxDesGaresAtteintes`), dans l'ordre de la liste (`rang`), au plus `limites.incontournablesMax` ; un lieu à pied de deux gares n'y est qu'une fois, avec la gare la plus rapide (train + marche) ; hors pagination (`page`, `totalRangees` et `total` ne la comptent pas) ; `sources` : les documents `frequentation_bfc` et `frequentation_cotedor`.
- **Lieux écartés :** à pied de la gare de départ, ou à côté d'une gare de la même commune ; aires de jeux sans nom propre, seulement dans cette route (`lieux.ongletLieux`, D057). Une fiche de ville n'est listée dans aucune route (`lieu.fiche_ville`), mais `/api/lieux/[cle]` l'ouvre. `distanceM` et `dureeMarcheMin` : depuis la gare d'arrivée (`lieu_gare`).
- `404` si la gare est inconnue, `400` pour un paramètre invalide. Cache : `public, max-age=3600`.

### 3.7 `GET /api/lieux/[cle]`
```ts
{ cle, demande: string | null,   // `demande` : clé du lien suivi, si elle désignait un doublon ou un membre de site
  nom, categorie, sousCategorie, description, adresse, commune, url, photo,  // § 1, point 13
  creditDescription: { credit: string; licence: string | null; licenceUrl: string | null; lien: string | null } | null,
  horaires, periode, qualiteTourisme, source, attribution, lat, lon,
  garesProches: Array<{ uic: string; nom: string; distanceM: number; dureeMarcheMin: number }> }
```
`description` : texte brut, jamais du HTML, au plus `lieux.descriptionMaxCaracteres` caractères ; peut contenir des retours à la ligne, et `\n\n` entre deux paragraphes (D105). `attribution` : celle de la source du lieu, affichée « Source : … » sous la description. **Depuis D123**, `description` est le texte choisi par `choisirDescription` (nos textes, DATAtourisme, Wikipédia, puis les autres sources) parmi `lieu.description` et `description_lieu` ; `creditDescription` en donne le crédit quand il ne vient pas de la source du lieu (Wikipédia : crédit, licence, lien de la licence lu dans `config/sources.json`, article), sinon `null`. Une réponse gardée hors ligne d'avant D123, sans ce champ, est lue avec `null`.

Un lien vers un lieu devenu **doublon** ou **membre d'un site** renvoie le lieu gardé (ou le représentant du site), avec `demande` (D052) : un lien partagé ne casse pas. `404` seulement si la clé est inconnue. Cache : `public, max-age=86400`.

### 3.8 `GET /api/trains?depart&arrivee&date&depuis`
| Paramètre | Défaut |
|---|---|
| `depart`, `arrivee` | codes UIC, obligatoires |
| `date` | date du jour (Paris) |
| `depuis` | `HH:MM` ; défaut : heure actuelle à Paris (`maintenantParis()`, D031) si `date` = aujourd'hui, sinon `00:00` |
```ts
{ date: string,
  aller:  Array<Train>, retour: Array<Train>,
  dernierRetour: Train | null,
  nbRetours: number }   // D131 : retours après l'arrivée du premier aller, comptés AVANT la limite
type Train = { trajetIds: string[]; depart: Heure; arrivee: Heure;   // Heure : { s, texte, lendemain } (§ 3.4, D051)
               dureeMin: number; typeTrain: TypeTrain; numeros: string[];
               terminusEnRegion: boolean }   // D082
```
**Trains en jumelage** (D040) : les trajets aux mêmes heures de départ et d'arrivée forment **un seul** `Train`, avec tous leurs identifiants et numéros (affichés « TGV 12177 / 5537 ») ; `numeros` est vide si aucun n'est connu. La limite compte les trains, pas les trajets.
**`terminusEnRegion`** (D082) : le premier **et** le dernier arrêt du train entier (pas du trajet demandé) sont dans la région (`gare.dans_region`, issu de `region.departements`) ; faux si un seul des trajets jumelés en sort. L'interface affiche alors `region.nomTer` (« TER Mobigo ») au lieu de « TER » ; jamais pour un TGV ou un Intercités.
`retour` = trains `arrivee → depart` le même jour. Limite : `parametres.limites.trains` — les **premiers** allers à partir de `depuis` ; les retours **qui partent après l'arrivée du premier aller de la liste** (les précédents sont inutiles : on n'est pas encore arrivé), les premiers d'entre eux ; aucun retour s'il n'y a plus d'aller ; `dernierRetour` est toujours le dernier train retour du jour (D051). **`nbRetours` (D131)** : le nombre de ces retours **avant** la limite, pour « + 15 retours après 10:25 » de la page « Y aller », qui le redemande avec `depuis` = l'heure du train choisi ; une réponse gardée hors ligne avant son ajout le lit comme `null` (la ligne ne s'affiche pas). **Limite connue** (D051) : les trains du jour de service précédent qui roulent après minuit (« 24:52 ») ne sont pas proposés pour la date suivante. Cache : `public, max-age=` `cache.horairesPrevusS` (D068).

### 3.8 bis `GET /api/trains/arrets?depart&arrivee&date&depuis`
Mêmes paramètres et mêmes valeurs par défaut que `/api/trains` (D074).
```ts
{ date: string, arrets: Array<{ uic: string; nom: string; lat: number; lon: number }> }
```
Les gares du **prochain train direct** après `depuis`, de la gare de départ à la gare d'arrivée, dans l'ordre ; le premier train du jour s'il n'en reste plus. Sans train direct : `arrets: []`. Gare inconnue : `404`. Jamais gardée hors ligne : sans réseau, la ligne n'apparaît simplement pas.

### 3.9 `GET /api/mobilites/[uic]`
```ts
{ mobilites: Array<{ type: TypeMobilite; nom: string; lignes: string[]; operateur: string | null;
                     distanceM: number; dureeMarcheMin: number; source: string }> }
```
Tri par type puis distance (à pied, `mobilite_locale.distance_m`) ; limite `parametres.limites.mobilites`. `404` si la gare est inconnue. Cache : `public, max-age=86400`.

### 3.10 `GET /api/impact?depart&arrivee&type`
| Paramètre | Défaut |
|---|---|
| `depart`, `arrivee` | codes UIC, obligatoires |
| `type` | type **le moins favorable** des trains de la liaison (D047, D051) : mêmes chiffres que la carte |
```ts
{ distanceKm: number,
  co2Kg: { train: number | null; voitureSeule: number; voiturePartagee: number; avion: number | null },
  co2EconomiseKg: number | null,                                     // null si le facteur du type de train n'est pas relevé (D031)
  prixEstime: { min: number; max: number; devise: "EUR" } | null,   // null tant que non calibré
  trajet: { co2: "aller-retour"; prix: "aller-simple" },            // ce que couvre chaque chiffre (D051)
  source: string, dateReleve: string }
```
**CO₂ pour un aller-retour** (2 × distance × facteur : une sortie à la journée), **prix pour un aller simple** (comme la billetterie) ; mêmes conventions sur la carte (§ 3.4) et la fiche (§ 3.5). Calcul 100 % local (`lib/impact`), aucun appel externe. Distance et types lus dans `liaison_directe` (première date de la fenêtre où la liaison existe). `404` s'il n'existe aucune liaison directe entre les deux gares (règle 6). Cache : `public, max-age=86400`.

### 3.11 `GET /api/geocodage?q`
`q` : 3 à 80 caractères.
```ts
{ resultats: Array<{ libelle: string; commune: string; lat: number; lon: number;
                     type: "commune" | "adresse" | "gare" }>,
  horsLigne: boolean }
```
Passe par `lib/external/adresse.ts` (API Adresse de la Géoplateforme, adresse dans `config/sources.json`). **Gares de la base d'abord** (nom ou commune contenant le texte, sans accents ni majuscules, celles de la région en tête), puis **communes seules** de l'API (`type=municipality`, D081 : sans ce filtre, « beaune » remontait des rues et lieux-dits homonymes d'autres départements ; aucun filtre par région) ; `parametres.limites.geocodage` résultats au plus. En cas d'échec ou sans réseau : gares seules, `horsLigne: true` (réponse jamais mise en cache). Cache : `public, max-age=86400`.

### 3.11 bis `GET /api/geocodage/inverse?lat&lon`
Donne le nom de la commune où se trouve l'utilisateur, pour la puce « Autour de <commune> ».
| Paramètre | Type | Défaut |
|---|---|---|
| `lat`, `lon` | nombre | obligatoire |
```ts
{ commune: string; codeInsee: string | null; horsLigne: boolean }
```
Passe par `lib/external/adresse.ts` (recherche inverse **sans filtre de type** : le filtre `municipality` ne renvoie rien ; commune de l'adresse la plus proche). En cas d'échec ou sans réseau : commune de la gare la plus proche en base, `horsLigne: true`. Position **jamais journalisée**. **Aucun cache**, ni partagé ni serveur : aucune position gardée, même en mémoire (D051). Voir D022.

### 3.12 `GET /api/sources`
Sources affichées dans l'écran « Sources » (champ `affichee` de `config/sources.json`, D051) :
```ts
{ sources: Array<{ code: string; nom: string; producteur: string; groupe: 'trains' | 'lieux' | 'transports' | 'carte_calculs';
                   page: string; licence: string;
                   attribution: string; dateDonnees: string | null }>,   // dateDonnees : dernier chargement réussi (Paris)
  horaires: { debut: string; fin: string } | null }                       // dates couvertes par les horaires : bornes du calendrier
```
L'attribution exigée par chaque licence est toujours renvoyée (ODbL : « © les contributeurs d'OpenStreetMap »). Cache : `public, max-age=86400`.

### 3.13 `GET /api/lignes?bbox` (P1)
`bbox=ouest,sud,est,nord`. Retourne du **GeoJSON** simplifié (`ST_Simplify`). Cache : `public, max-age=604800`.

### 3.14 `GET /api/cyclable/[uic]` (P1)
Aménagements à moins de `rayons.cyclableM`, en GeoJSON. Cache : `public, max-age=604800`.

### 3.15 `GET /api/trains/temps-reel?depart&arrivee` (P1)
Via `lib/external/sncf.ts`. Cache serveur 30 s ; limitation d'appels par IP. Sans clé ou en échec : `503` avec `reessayable: true` ; **l'interface garde les horaires théoriques affichés** sans alarmer.
```ts
{ trains: Array<{ departPrevu: string; retardMin: number; statut: "A_L_HEURE" | "RETARD" | "SUPPRIME" }> }
```
*À revoir à la réalisation (D135, `etudes/temps-reel-sncf.md`) : source (flux GTFS-RT sans clé), paramètres (les trajets affichés plutôt que `depart&arrivee`), horizon de 60 minutes au lieu de 3 h (§ A.2). Route non construite.*

---

## 4. Côté client

- Un **hook TanStack Query par route** dans `features/*/hooks.ts` ; clé de cache = route + paramètres.
- Les hooks lisent les **types** de `features/*/types.ts` : aucune redéfinition côté client.
- Les réponses de la liste de `lib/pwa/routes-hors-ligne.ts` sont gardées hors ligne par le service worker, jamais celles qui reçoivent une position (`06-interface.md` § PWA, D071).


---

## Annexe — ajouts du 30/09/2026 (maquette Explorer)

### A.1 `GET /api/mobilites/[uic]/velos` (P1)
Pour chaque station de type `VELO`/`TROTTINETTE` de `mobilite_locale` proche de la gare, lit `station_status.json` du réseau (adresse dans `config/sources.json`) via `lib/external/gbfs.ts`. Cache serveur 60 s.
```ts
{ stations: Array<{ nom: string; velosDisponibles: number | null; placesLibres: number | null;
                    ageSecondes: number | null }> }
```
Réseau sans flux ou en échec : `velosDisponibles: null` (l'interface n'affiche pas de nombre). Jamais d'erreur bloquante.

### A.2 Temps réel limité à aujourd'hui
`/api/trains/temps-reel` ne répond que pour **la date du jour à Paris** et pour les trains des **3 prochaines heures**. Pour toute autre date : pas d'appel, horaires théoriques seuls.

### A.3 « Ce week-end »
Aucune route nouvelle : l'interface envoie `date = debutDuWeekEnd(dateDuJour)` ; la fiche destination permet de repasser la même requête avec le dimanche. Fonction pure `lib/dates/debutDuWeekEnd(dateDuJour)`, testée en paires : lundi → samedi suivant · vendredi → lendemain · samedi → aujourd'hui · dimanche → aujourd'hui (il ne reste que le dimanche).

### A.4 Partage
Aucune route : le lien partagé est l'URL de la page, qui contient déjà les filtres et la destination ouverte (`06-interface.md` § 3).

---

## Historique

| Date | Version | Modification |
|---|---|---|
| 30/09/2026 | 1.0 | Création |
| 30/09/2026 | 1.1 | Annexe : vélos disponibles (P1), temps réel limité à aujourd'hui, week-end, partage — D017 à D020 |
| 02/10/2026 | 1.2 | Route `/api/geocodage/inverse` (nom de la commune de l'utilisateur) — D022 |
| 05/10/2026 | 1.3 | `dateDuJour()` déplacée dans `@tourisme/commun` — D024 |
| 05/10/2026 | 1.4 | Adresse des flux `station_status` lue dans `config/sources.json` — D027 |
| 09/10/2026 | 1.5 | `/api/impact` : CO₂ du train `null` si le facteur n'est pas relevé ; `/api/trains` : heure actuelle par `maintenantParis()` — D031 |
| 01/11/2026 | 1.6 | § 3.4 : `prochainDepart`, `dernierRetour`, `distanceKm`, `faisableJournee` toujours rempli ; § 3.8 : trains en jumelage regroupés (`trajetIds`, `numeros`) — D040 |
| 03/11/2026 | 1.7 | § 3.4 réécrit : une destination par ville (gare en tête, `autresGares`), heures `{ s, texte, lendemain }`, `prochaineArrivee`, `sansLieu` en fin de liste, même commune exclue, CO₂ et prix inclus, cache 300 s — D047, D048 ; § 1.6 : `empriseFrance`, journal des requêtes désactivé |
| 03/11/2026 | 1.8 | § 3.4 : `titre`, `commune`, `horsVille` (gares TGV, D049) ; `peuDeLieux` remplace `sansLieu` (seuil de 3 lieux, D050) |
| 03/11/2026 | 1.10 | § 3.10 : champ `trajet` (CO₂ aller-retour, prix aller simple) — D051 |
| 03/11/2026 | 1.9 | § 1.8 bis : identifiants publics stables (`uic`, `cle`) ; § 3.5 → 3.12 précisés après l'audit E09 (fiche destination, heures `Heure`, type d'impact le moins favorable, recherche inverse sans filtre ni cache, sources affichées) — D051, D052 |
| 04/11/2026 | 1.11 | § 3.4 : tranches de temps `<=30`, `<=60`, `<=90`, `>90` — D055 |
| 04/11/2026 | 1.12 | § 2 et § 3.6 bis : `GET /api/lieux` (onglet Lieux) — D056, D057 |
| 04/11/2026 | 1.13 | § 3.12 : `horaires`, bornes du calendrier de l'écran Explorer |
| 04/11/2026 | 1.14 | § 3.2 : `lat`, `lon` des gares proches, pour la carte |
| 05/11/2026 | 1.15 | § 3.2 : `uicConseille` — D064 |
| 05/11/2026 | 1.16 | § 3.4 et § 3.8 : cache de `cache.horairesPrevusS` — D068 |
| 05/11/2026 | 1.17 | § 3.2 : `dureeMarcheMin` — D064 |
| 05/11/2026 | 1.18 | § 4 : routes gardées hors ligne — D071 |
| 06/11/2026 | 1.19 | § 3.8 bis : `/api/trains/arrets` — D074 |
| 06/11/2026 | 1.20 | § 3.12 : `groupe`, thème de la source — D075 |
| 10/11/2026 | 1.21 | § 3.11 : communes seules, plus de rues ni de lieux-dits (`type: "adresse"` n'est plus renvoyé) — D081 |
| 10/11/2026 | 1.22 | § 3.8 : `terminusEnRegion`, nom régional des TER — D082 |
| 13/11/2026 | 1.23 | § 3.3 : aires de jeux à 1 km au plus ; § 3.6 : rayon maximum `acces.rayonPiedM` (2 km) — D091 |
| 13/11/2026 | 1.24 | § 3.3 bis : `/api/carte/lieux` — D091, D092 |
| 14/11/2026 | 1.25 | § 3.3 bis : `/api/carte/lieux` par zone (point et/ou gares) — D094 |
| 16/11/2026 | 1.26 | § 3.2 : `parkingVelo` ; `/api/mobilites` sans les parkings vélo — D097 |
| 17/11/2026 | 1.27 | § 3.3 bis : `/api/carte/lieux` en JSON simple, compression par le proxy de production — D098 |
| 17/11/2026 | 1.28 | § 1 point 13 : `photo` (droits à la date du jour) remplace `imageUrl` dans les routes de lieux — D100, D101 |
| 19/11/2026 | 1.30 | § 3.7 : `description` en texte brut avec paragraphes, 2 000 caractères ; `attribution` sous la description — D105 |
| 18/11/2026 | 1.29 | § 3.3, 3.6, 3.6 bis : lieux avec photo d'abord, tri habituel dans chaque groupe (temporaire) — D104 |
| 25/11/2026 | 1.31 | § 2 et § 3.6 ter : `GET /api/lieux/rangees` (onglet Lieux en rangées par gare, celles qui ont une photo d'abord) — D121 |
| 25/11/2026 | 1.32 | § 2 et § 3.6 bis : `GET /api/lieux` retirée (plus aucun écran ne l'appelle) ; § 3.6 ter reprend ses paramètres et ses lieux écartés — D121 |
| 26/11/2026 | 1.33 | § 3.7 : `creditDescription`, texte choisi parmi les descriptions ajoutées — D123 |
| 29/11/2026 | 1.34 | § 3.6 ter : rangée « Les incontournables » en tête de la page 1 — D129 |
| 30/11/2026 | 1.35 | § 3.8 : `nbRetours`, compté avant la limite de la liste — D131 |
| 01/12/2026 | 1.36 | § 3.15 : renvoi vers l'étude du temps réel — D135 |
