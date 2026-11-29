# 03 — Base de données

> **Version** 1.25 · **Date** 29/11/2026
> **Dépend de :** `02-sources-donnees.md`, `GLOSSAIRE.md`
> **Utilisé par :** `04-traitement-donnees.md`, `05-api.md`, `07-contrat-infra.md`, fiches E01 → E09
> **Document de référence pour :** tables, colonnes, contraintes, index, rôles, migrations.

---

## 1. Principes

1. **PostgreSQL 16 + PostGIS 3.4**, extensions `postgis` et `pg_trgm` (similarité de noms).
2. **Toute géométrie est en `geography(…, 4326)`** : les distances sont directement en mètres. *Avec `geometry`, les distances seraient en degrés et chaque requête devrait convertir.*
3. **Le schéma est déclaré dans Drizzle** (`apps/web/src/lib/db/schema.ts`). drizzle-kit génère les migrations SQL dans `db/migrations/`. Ce que Drizzle ne sait pas générer va dans une **migration SQL personnalisée** (`pnpm db:generer --custom --name=<nom>`) : extensions (`0000_extensions`, `IF NOT EXISTS` car l'image PostGIS crée déjà `postgis` dans la base principale) et droits (`0002_droits`). Les index GIST et GIN trigramme et les CHECK sont générés par Drizzle ; les listes des CHECK viennent de `@tourisme/commun` (`CATEGORIES`, `TYPES_TRAIN`, `TYPES_MOBILITE`, `STATUTS_EXECUTION`). **Toujours générer avec `pnpm db:generer`**, jamais `drizzle-kit generate` seul (voir point 4).
4. **Le type `geography` est déclaré par un `customType` Drizzle** (`lib/db/types-postgis.ts`), une seule fois : `geographyPoint`, lu en `{ lon, lat }`. drizzle-kit 0.31 écrit ce type entre guillemets (`"geography(Point, 4326)"`), ce que PostgreSQL refuse : `pnpm db:generer` les retire après chaque génération et échoue s'il en reste (D033).
5. **Aucune donnée utilisateur** en v1. La position n'est jamais stockée.
6. **Les heures de train sont des entiers** (secondes depuis minuit, peuvent dépasser 86 400). **Les jours sont des `date`.** Aucun `timestamp` pour les horaires.
7. **Tout nom de table et de colonne en français, `snake_case`, sans accents** (voir `GLOSSAIRE.md`).
8. **Chargement sans interruption :** l'ETL remplace les lignes d'une source **dans une transaction** (suppression + insertion). Pendant ce temps, l'application continue de lire l'ancienne version. *PostgreSQL garantit qu'un lecteur ne voit jamais un état à moitié chargé.*

---

## 2. Vue d'ensemble des tables

```
                 ┌──────────────┐
                 │ source_donnees│◀── execution_etl
                 └──────────────┘
┌─────────┐
│ commune │◀── gare.code_insee, lieu.code_insee   (contour : communes de la région)
└─────────┘
┌────────┐   ┌─────────┐   ┌─────────┐   ┌──────────────┐
│  gare  │◀──│ passage │──▶│ trajet  │──▶│ service_jour │
└───┬────┘   └─────────┘   └─────────┘   └──────────────┘
    │  ▲
    │  └──── liaison_directe (gare_depart_id, gare_arrivee_id, date_service)
    │
    ├──── lieu_gare ──▶ lieu ◀── categorie_regle (utilisée par l'ETL)
    │                    ▲
    │                    ├── photo_lieu (0 ou 1 par lieu, D100)
    │                    └── lieu_incontournable (0 ou 1 par lieu, D129)
    ├──── gare_stats
    └──── mobilite_locale

 ligne_ferroviaire (P1)      amenagement_cyclable (P1)
```

Les tables créées (11 en E01, `commune` ensuite, D038, `liaison_directe` en E04, D040 ; contour et lien `lieu` → `commune` en E05, D041) et leurs liens (trait plein = clé étrangère ; pointillé = lien par valeur, sans clé étrangère) :

```mermaid
erDiagram
    source_donnees {
        text code PK
        text nom
        text licence
        text attribution
    }
    execution_etl {
        bigint id PK
        text source
        text statut
        timestamptz debut
    }
    commune {
        char code_insee PK
        text nom
        char departement
        geography contour
    }
    gare {
        integer id PK
        char uic UK
        text nom
        char code_insee FK
        boolean dans_region
        geography geom
    }
    trajet {
        text id PK
        text service_id
        text type_train
    }
    passage {
        text trajet_id PK,FK
        smallint sequence PK
        integer gare_id FK
        integer arrivee_s
        integer depart_s
    }
    service_jour {
        text service_id PK
        date date_service PK
    }
    liaison_directe {
        integer gare_depart_id PK,FK
        integer gare_arrivee_id PK,FK
        date date_service PK
        smallint duree_min
        smallint nb_trains
        boolean faisable_journee
    }
    lieu {
        bigint id PK
        text source FK
        text id_source
        text nom
        text categorie
        char code_insee FK
        bigint doublon_de FK
        geography geom
    }
    categorie_regle {
        integer id PK
        text source
        text cle
        text valeur
        text categorie
        text condition
    }
    lieu_gare {
        bigint lieu_id PK,FK
        integer gare_id PK,FK
        integer distance_m
        smallint duree_marche_min
    }
    gare_stats {
        integer gare_id PK,FK
        text categorie PK
        integer nb_lieux
    }
    mobilite_locale {
        bigint id PK
        integer gare_id FK
        text type
        text source FK
        integer distance_m
        geography geom
    }

    commune |o--o{ gare : "située dans"
    commune |o--o{ lieu : "contient"
    trajet ||--|{ passage : "s'arrête"
    gare ||--o{ passage : "desservie par"
    service_jour }o..o{ trajet : "service_id"
    gare ||--o{ liaison_directe : "départ"
    gare ||--o{ liaison_directe : "arrivée"
    gare ||--o{ lieu_gare : "à pied de"
    lieu ||--o{ lieu_gare : "rattaché à"
    gare ||--o{ gare_stats : "compte"
    gare ||--o{ mobilite_locale : "proche de"
    source_donnees ||--o{ lieu : "fournit"
    source_donnees ||--o{ mobilite_locale : "fournit"
    source_donnees ||..o{ execution_etl : "source"
    lieu |o--o{ lieu : "doublon_de"
    categorie_regle }o..o{ lieu : "classe (ETL)"
```

| Table | Rôle | Remplie par | Prio |
|---|---|---|---|
| `commune` | Communes de France (nom, département), par code INSEE ; contour des communes de la région | ETL `communes`, `contours` | P0 |
| `gare` | Toutes les gares de France (petite table) | ETL `gares` | P0 |
| `trajet` | Trains (trips GTFS) touchant la région | ETL `gtfs_sncf` | P0 |
| `passage` | Arrêts de chaque trajet | ETL `gtfs_sncf` | P0 |
| `service_jour` | Jours de circulation, dépliés par date | ETL `gtfs_sncf` | P0 |
| `liaison_directe` | Paires de gares reliées sans correspondance, par date | ETL `liaisons` | P0 |
| `lieu` | Lieux de la région | ETL `datatourisme`, `osm`, `lieux_culturels`, `festivals` | P0 |
| `categorie_regle` | Règles de classement des lieux | Fichier versionné, chargé par l'ETL | P0 |
| `lieu_gare` | Lieux à distance de marche de chaque gare | ETL (calcul) | P0 |
| `gare_stats` | Nombre de lieux par catégorie autour de chaque gare | ETL (calcul) | P0 |
| `mobilite_locale` | Arrêts bus/tram, stations vélos près des gares ; parkings vélo (D097) | ETL `transport_local` ; parkings : ETL `osm` | P0 |
| `source_donnees` | Métadonnées et licences des sources | ETL | P0 |
| `execution_etl` | Journal des exécutions de l'ETL | ETL | P0 |
| `ligne_ferroviaire` | Tracés des lignes | ETL `lignes` | P1 |
| `amenagement_cyclable` | Pistes et voies vertes | ETL `cyclable` | P1 |

*Pourquoi toutes les gares de France et pas seulement la région :* un train régional peut aller jusqu'à Lyon ou Paris. Pour afficher ces destinations, leurs gares doivent exister. Seuls les **lieux** sont limités à la région.

---

## 3. Détail des tables

Conventions : `NN` = non nul · `PK` = clé primaire · `FK` = clé étrangère · `UQ` = unique.

### 3.1 `gare`
| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `id` | integer | PK, identity | |
| `uic` | char(8) | NN, UQ | Code UIC principal (le premier du fichier) ; peut changer d'un chargement à l'autre (D039) |
| `codes_uic` | char(8)[] | NN, CHECK `uic = ANY(codes_uic)` | Tous les codes UIC de la gare (`uic` compris) — rapprochement des arrêts GTFS (E03), D034 |
| `nom` | text | NN | Nom affiché (nom **de la gare** ; celui de la commune est dans `commune`) |
| `code_insee` | char(5) | FK → commune | Commune de la gare ; nul si le code du fichier est absent du COG (D038) |
| `dans_region` | boolean | NN, défaut false | Gare de la région pilote : département du code INSEE du fichier dans `parametres.region.departements`. Réglage du projet, pas une propriété de la commune : reste dans `gare` (D038). **Valeur calculée assumée** (elle se déduit de `commune.departement`) : gardée parce que presque toutes les requêtes filtrent sur la région, et vérifiée à chaque chargement par un contrôle bloquant (D040) |
| `geom` | geography(Point, 4326) | NN | |
| `maj` | timestamptz | NN, défaut now() | Dernier chargement |

Index : GIST(`geom`), (`dans_region`), GIN(`codes_uic`), (`code_insee`). Migrations `0003_gare_codes_uic`, `0005_table_commune`.

Le nom de la commune et le département se lisent par jointure : `JOIN commune c ON c.code_insee = g.code_insee` (`LEFT JOIN` pour garder les gares sans commune).

Mise à jour de la gare qui partage **au moins un code UIC** avec la ligne du fichier (`codes_uic && …`), sinon insertion ; jamais suppression puis réinsertion : `passage`, `lieu_gare`, `mobilite_locale` et `gare_stats` pointent vers `gare.id` (D034, D039). Deux gares ne partagent jamais un code : c'est un contrôle bloquant du chargement.

### 3.1 bis `commune`
| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `code_insee` | char(5) | PK | Code officiel (COG INSEE) : 5 chiffres, ou `2A`/`2B` + 3 chiffres |
| `nom` | text | NN | `LIBELLE` du COG |
| `departement` | char(3) | NN | `DEP` du COG |
| `contour` | geography(MultiPolygon, 4326) | | Contour de la commune (source `contours`), **rempli pour les communes de la région seulement** ; nul ailleurs (D041) |

Index : GIST(`contour`) (« dans quelle commune tombe ce point ? »).

Une ligne par code du COG : communes (`COM`), mais aussi arrondissements municipaux (`ARM`), communes déléguées (`COMD`) et associées (`COMA`), qui prennent **le nom et le département de leur commune de rattachement** (Paris 13ᵉ `75113` → « Paris », `75`) : une gare ou un lieu peut porter n'importe lequel de ces codes.

Mise à jour **par `code_insee`** (insertion ou mise à jour) ; un code disparu du COG n'est supprimé que si rien ne le référence (même règle que `gare`, D034). Migration `0005_table_commune`, D038. `contour` : chargé par `pnpm etl contours`, après `communes` ; une commune absente du fichier de contours perd le sien (migration `0008_lieux_contours_communes`, D041).

*Pourquoi le contour est ici :* il décrit la commune, pas le lieu. Rangé dans `commune`, il est stocké une fois et sert à tous ceux qui en ont besoin (lieux, plus tard gares ou arrêts) ; une table à part, liée une à une, n'apporterait qu'une jointure de plus pour une seule colonne.

*Pourquoi une table :* le nom et le département décrivent la commune, pas la gare. Recopiés dans `gare` puis `lieu`, ils seraient répétés et pourraient diverger ; ici, ils sont stockés une fois, et une information nouvelle sur les communes (fréquentation, § 7) s'ajoute en une colonne.

### 3.2 `trajet`
| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `id` | text | PK | `trip_id` GTFS |
| `service_id` | text | NN | |
| `type_train` | text | NN, CHECK in (`TER`,`INTERCITES`,`TGV`,`AUTRE`) | |
| `nom_ligne` | text | | Nom court de la ligne |
| `numero` | text | | Numéro du train si disponible |

Index : (`service_id`).

### 3.3 `passage`
| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `trajet_id` | text | PK (1/2), FK → trajet ON DELETE CASCADE | |
| `sequence` | smallint | PK (2/2) | Ordre de l'arrêt |
| `gare_id` | integer | NN, FK → gare | |
| `arrivee_s` | integer | | Secondes depuis minuit (peut dépasser 86 400) |
| `depart_s` | integer | | idem |
| `montee_interdite` | boolean | NN, défaut false | `pickup_type` = 1 : on ne peut pas monter à cet arrêt (D036) |
| `descente_interdite` | boolean | NN, défaut false | `drop_off_type` = 1 : on ne peut pas descendre à cet arrêt (D036) |

Index : (`gare_id`), (`trajet_id`, `sequence`) via la clé.
Un trajet A → B n'est valable que si l'on peut **monter** en A et **descendre** en B.

### 3.4 `service_jour`
| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `service_id` | text | PK (1/2) | |
| `date_service` | date | PK (2/2) | Jour où le service circule |

Index : (`date_service`).
Dépliage de `calendar.txt` + exceptions de `calendar_dates.txt`, limité à la fenêtre `parametres.fenetreJoursHoraires`.

### 3.5 `liaison_directe`
| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `gare_depart_id` | integer | PK (1/3), FK → gare | |
| `gare_arrivee_id` | integer | PK (2/3), FK → gare | |
| `date_service` | date | PK (3/3) | |
| `duree_min` | smallint | NN, CHECK > 0 | Durée du train le plus rapide |
| `nb_trains` | smallint | NN, CHECK > 0 | Trains directs ce jour-là ; trains en jumelage comptés une fois (D040) |
| `premier_depart_s` | integer | NN | |
| `dernier_depart_s` | integer | NN | Pour la liaison inverse, c'est le **dernier retour** |
| `premiere_arrivee_s` | integer | NN | Arrivée la plus tôt à la gare d'arrivée (D040) |
| `types_train` | text[] | NN | Types présents (TER, TGV…) |
| `distance_km` | numeric(6,1) | NN | Estimation (voir `04` § 4.3) |
| `faisable_journee` | boolean | NN | Règle `journee` de `parametres.json`, calculée par l'ETL (`04` § 4.3, D040) |

Contraintes : CHECK `gare_depart_id <> gare_arrivee_id`. Index : la clé (`gare_depart_id`, `gare_arrivee_id`, `date_service`) sert aussi à lire la liaison inverse ; (`gare_arrivee_id`) pour retrouver les liaisons vers une gare (protection des gares au chargement, clé étrangère : sans lui, le chargement des gares passe de 4 s à 60 s). Migrations `0006_liaison_directe`, `0007_liaison_directe_index_arrivee`.
Calculée quand la gare de départ **ou** d'arrivée est dans la région (les deux sens, D040), sur la fenêtre `[date du jour, + parametres.fenetreJoursLiaisons]`. Remplacée en entier à chaque calcul (suppression puis insertion) : aucune table ne pointe vers elle.

Le **dernier retour** n'est pas stocké : `LEFT JOIN liaison_directe r ON r.gare_depart_id = l.gare_arrivee_id AND r.gare_arrivee_id = l.gare_depart_id AND r.date_service = l.date_service`, puis `r.dernier_depart_s` (D040).

### 3.6 `lieu`
| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `id` | bigint | PK, identity | |
| `source` | text | NN, FK → source_donnees(code) | |
| `id_source` | text | NN | Identifiant dans la source |
| `cle` | text | NN, UQ, **générée** | Clé publique stable (D052) : `source-identifiant` lisible dans une URL — `osm-way-123456` (OSM `way/123456`), `datatourisme-<uuid>` (dernier segment de l'URI). Colonne générée par la base (`GENERATED ALWAYS … STORED`) : jamais écrite par l'ETL, collision refusée par l'index unique (migration `0011_lieu_cle`) |
| `nom` | text | NN | |
| `categorie` | text | NN, CHECK in (`enfants`,`nature`,`parcs`,`patrimoine`,`culture`) | |
| `sous_categorie` | text | | Libellé lisible (« aire de jeux »…) |
| `description` | text | | Courte, nettoyée |
| `adresse` | text | | |
| `code_insee` | char(5) | FK → commune(code_insee) | Commune dont le contour contient le lieu, quelle que soit la source (D041) ; nom de la commune par jointure |
| `url` | text | | Site officiel |
| `image_url` | text | | Photo telle que la source la donne (OSM : tag `image` ou fichier `wikimedia_commons`). L'application affiche `photo_lieu`, jamais cette colonne directement (D100) ; elle reste un signe d'intérêt pour la carte (D092) |
| `masque` | boolean | NN, défaut faux | Gardé en base mais caché de tous les écrans (`acces.sousCategoriesMasquees`, ou correction manuelle « retirer », D124 ; calculé à l'import ; « inclure » et « reclasser » passent avant), migration `0015` (D093) |
| `wikipedia` | text | | Article Wikipédia (OSM, tag `wikipedia`, migration `0014`) : signe d'intérêt pour le tri de la carte (D092) |
| `wikidata` | text | | Fiche Wikidata (OSM, tag `wikidata`, « Q1069718 », migration `0017`) : sert **seulement** à trouver une photo (D100) ; jamais un signe d'intérêt pour la carte (D092, confirmé le 17/11) |
| `horaires` | text | | Texte tel que fourni |
| `periode` | text | | Festivals : période de l'année |
| `qualite_tourisme` | boolean | NN, défaut false | |
| `doublon_de` | bigint | FK → lieu(id), ON DELETE SET NULL | Rempli si fusionné dans un autre lieu ; remis à nul si ce lieu disparaît au rechargement de sa source. Recalculé par `pnpm etl rattachements` (D043) |
| `site_de` | bigint | FK → lieu(id), ON DELETE SET NULL | Représentant du **site** dont le lieu fait partie (29 grottes d'Arcy-sur-Cure → 1 site) ; recalculé par `pnpm etl rattachements` (D043) |
| `fiche_ville` | boolean | NN, défaut false | Fiche décrivant une ville entière, recalculée par `pnpm etl rattachements` : jamais listée, absente de `lieu_gare` (D057) |
| `categories_secondaires` | text[] | NN, défaut `{}` | Le lieu apparaît aussi sous ces catégories quand on filtre ; `categorie` ne change pas (D060) |
| `geom` | geography(Point, 4326) | NN | Lieu en longueur : point de son tracé le plus proche de son centre |
| `trace` | geography(MultiLineString, 4326) | | Tracé d'un **lieu en longueur** (canal), tronçons de même nom réunis ; nul sinon (D043) |
| `maj` | timestamptz | NN, défaut now() | |

Contraintes : UQ(`source`, `id_source`), UQ(`cle`).
Index : GIST(`geom`), (`categorie`), GIN(`nom` gin_trgm_ops).
Chargement par source : mise à jour **par (`source`, `id_source`)**, puis suppression des lieux disparus de la source : l'`id` d'un lieu reste stable d'un chargement à l'autre (D041). Seuls les lieux situés dans un contour de commune de la région sont chargés.
Les requêtes de l'application ignorent les lignes où `doublon_de` **ou** `site_de` n'est pas nul (un site apparaît une fois, par son représentant).

### 3.6 ter `photo_lieu`
Une photo par lieu au plus (D100, D101), recalculée par `pnpm etl photos` sans recharger les lieux (migration `0017`). On ne garde que l'**adresse** de la vignette, jamais une copie.

| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `lieu_id` | bigint | PK, FK → lieu(id), ON DELETE CASCADE | Lieu gardé (jamais un doublon : la photo d'un doublon est rattachée au lieu qu'il double) |
| `source` | text | NN, FK → source_donnees(code) | `wikimedia_commons` ou `datatourisme_photos` |
| `origine` | text | NN, CHECK in (`osm`, `wikipedia`, `wikidata`, `datatourisme`) | D'où vient le fichier, dans l'ordre de priorité |
| `fichier` | text | NN | Nom du fichier Commons, ou adresse de l'original DATAtourisme : ce que désigne `regles/photos_exclues.csv` |
| `url_petite` | text | NN | Vignette demandée à `photos.largeurPetitePx` (400 px ; Commons sert sa taille standard, 500 px) : cartes, mini-fiche |
| `url_grande` | text | NN | Vignette demandée à `photos.largeurGrandePx` (800 px ; Commons : 960 px) : fiche lieu. Commons : adresse **renvoyée par l'API**, sur `thumb.wikimedia.org` (ou l'original sur `upload.wikimedia.org` s'il est plus petit), jamais construite à la main ; Tourinsoft : `?width=` |
| `auteur` | text | NN, CHECK non vide | Auteur (Commons) ou crédit (DATAtourisme), affiché avec la photo |
| `licence` | text | NN, CHECK non vide | « CC BY-SA 4.0 », « Licence Ouverte »… |
| `licence_url` | text | | Texte de la licence (Commons) |
| `page` | text | | Page du fichier (Commons) ; nul pour DATAtourisme |
| `droits_debut`, `droits_fin` | date | CHECK début ≤ fin | Droits d'utilisation (DATAtourisme) ; nuls = sans limite. **L'application ne montre la photo que si la date du jour (`dateDuJour()`) est entre les deux** |
| `maj` | timestamptz | NN, défaut now() | |

Chargement : table entièrement remplacée, dans la transaction de l'étape ; contrôle bloquant `controles.photosMin`.

### 3.6 quater `description_lieu`
Textes **ajoutés** à un lieu, une ligne par lieu et par **origine** (D123, migration `0018`). La description de la source du lieu reste dans `lieu.description` (DATAtourisme, OSM ; D105). **Priorité à l'affichage :** `wagoo`, puis `lieu.description` des sources de `lieux.descriptionsAvantWikipedia` (DATAtourisme), puis `wikipedia`, puis `lieu.description` des autres sources (OSM) ; la table garde tous les textes, l'application choisit. Chaque traitement ne remplace **que les lignes de son origine**.

| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `lieu_id` | bigint | PK (avec `origine`), FK → lieu(id), ON DELETE CASCADE | Lieu gardé (le texte d'un doublon est rattaché au lieu qu'il double) |
| `origine` | text | PK (avec `lieu_id`), CHECK in (`wikipedia`, `wagoo`) | D'où vient le texte. `wagoo` : nos propres textes, **préparé, pas encore rempli** (D123) |
| `texte` | text | NN, CHECK non vide | Texte brut, paragraphes gardés, coupé comme D105 (`lieux.descriptionMaxCaracteres`) |
| `credit` | text | NN, CHECK non vide | Affiché sous le texte : « Wikipédia », ou le nom de la marque pour nos textes |
| `licence` | text | | « CC BY-SA 4.0 » (Wikipédia) ; nulle pour nos textes |
| `lien` | text | | Article d'origine (Wikipédia), affiché avec le crédit |
| `maj` | timestamptz | NN, défaut now() | |

Rempli par `pnpm etl descriptions_wikipedia` (`04` § 4.6 quater) ; contrôle bloquant `controles.descriptionsWikipediaMin`. Les lieux étant rechargés par `datatourisme` et `osm` (cascade) et les doublons recalculés par `rattachements`, l'étape se relance après eux, comme `photos`.

### 3.6 quinquies `lieu_incontournable`
Rang d'un lieu dans la liste de Hardy des lieux les plus visités en 2024, pour la rangée « Les incontournables » de l'onglet Lieux (D129, migration `0019`). Table à part : recalculée **en entier** par `pnpm etl incontournables` depuis `etl/src/regles/incontournables.csv` (`04` § 4.6 quinquies), sans toucher aux fiches des lieux. Aucun chiffre de fréquentation n'est gardé.

| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `lieu_id` | bigint | PK, FK → lieu(id), ON DELETE CASCADE | Lieu montré (ni doublon, ni masqué, ni partie d'un site, ni fiche de ville : refusé par la commande) |
| `rang` | smallint | NN, UNIQUE, CHECK > 0 | 1 = le plus visité ; l'ordre de la rangée |
| `maj` | timestamptz | NN, défaut now() | |

36 lignes le 29/11 (dont 16 lieux sans gare à pied, gardés mais pas affichés). Les lieux étant rechargés par `datatourisme` et `osm` (cascade), la commande se relance après eux et après `rattachements`.

### 3.7 `categorie_regle`
| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `id` | integer | PK, identity | |
| `source` | text | NN | `datatourisme`, `osm`, `lieux_culturels`, `festivals` |
| `cle` | text | NN | Ex. `leisure`, ou `categorie` pour DATAtourisme |
| `valeur` | text | NN | Ex. `playground`, ou l'URI/libellé DATAtourisme |
| `categorie` | text | | Catégorie cible ; **nul = à exclure** |
| `sous_categorie` | text | | Libellé affiché |
| `priorite` | smallint | NN, défaut 100 | Plus petit = prioritaire si plusieurs règles s'appliquent |
| `condition` | text | CHECK in (`sans_nom`, `notable`) | OSM : nul = nom obligatoire ; `sans_nom` = gardé sans nom ; `notable` = nommé avec un signe de sortie (D041). Ignorée pour une règle d'exclusion |

Contrainte : UQ(`source`, `cle`, `valeur`).
Source de vérité : `etl/src/regles/categories.csv` (versionné, éditable sans code), chargé à chaque exécution.

### 3.8 `lieu_gare`
| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `lieu_id` | bigint | PK (1/2), FK → lieu ON DELETE CASCADE | |
| `gare_id` | integer | PK (2/2), FK → gare | |
| `distance_m` | integer | NN | Distance à pied estimée (≤ `acces.rayonPiedM` ; aires de jeux ≤ `acces.rayonAiresDeJeuxM`, D091) ; lieu en longueur : jusqu'au point de son tracé le plus proche (D043) |
| `duree_marche_min` | smallint | NN | |

Index : (`gare_id`, `distance_m`).

### 3.9 `gare_stats`
| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `gare_id` | integer | PK (1/2), FK → gare | |
| `categorie` | text | PK (2/2) | |
| `nb_lieux` | integer | NN | Lieux de cette catégorie principale dans le rayon de la gare |
| `nb_secondaires` | integer | NN, défaut 0 | Lieux dont c'est la catégorie secondaire : comptés seulement sous un filtre (D060) |

### 3.10 `mobilite_locale`
| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `id` | bigint | PK, identity | |
| `gare_id` | integer | NN, FK → gare | Gare de la région à moins de `rayons.mobiliteM` **à pied** ; une ligne par couple (arrêt, gare) : un arrêt entre deux gares apparaît pour les deux (D046) |
| `type` | text | NN, CHECK in (`BUS`,`TRAM`,`CAR`,`VELO`,`TROTTINETTE`,`AUTRE`,`PARKING_VELO`) | `CAR` : cars régionaux Mobigo (D046) ; `TRAM` si une ligne de tram dessert l'arrêt ; `PARKING_VELO` : parking vélo OSM à `acces.rayonParkingVeloM` **à vol d'oiseau** de la gare au plus, chargé par l'ETL `osm`, jamais renvoyé par `/api/mobilites` (D097, migration 0016) |
| `nom` | text | NN | Nom de l'arrêt ou de la station |
| `lignes` | text[] | | Numéros de lignes (bus/tram) |
| `operateur` | text | | Producteur du réseau (`source_donnees.producteur`) |
| `source` | text | NN, FK → source_donnees(code) | Code du réseau (`reseau_divia`, `reseau_mobigo`, `velos_besancon`…) |
| `id_source` | text | | Identifiant dans la source (`stop_id` GTFS du premier quai ; `station_id` GBFS, pour lire la disponibilité des vélos en direct) |
| `distance_m` | integer | NN | Distance à pied depuis la gare (vol d'oiseau × `acces.coefDetour`) |
| `geom` | geography(Point, 4326) | NN | Centre des quais regroupés |

Index : (`gare_id`, `distance_m`). Contrainte : UQ(`gare_id`, `source`, `id_source`) (migration `0010`, D046).

### 3.11 `source_donnees`
| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `code` | text | PK | Voir codes dans `02` |
| `nom` | text | NN | |
| `producteur` | text | NN | |
| `url` | text | NN | Page de la source |
| `licence` | text | NN | |
| `attribution` | text | NN | Texte à afficher |
| `date_telechargement` | timestamptz | | |
| `empreinte` | text | | SHA-256 du fichier téléchargé |
| `nb_lignes` | integer | | Lignes chargées |

### 3.12 `execution_etl`
| Colonne | Type | Contraintes | Description |
|---|---|---|---|
| `id` | bigint | PK, identity | |
| `source` | text | NN | |
| `debut` | timestamptz | NN | |
| `fin` | timestamptz | | |
| `statut` | text | NN, CHECK in (`EN_COURS`,`SUCCES`,`ECHEC`,`IGNORE`) | `IGNORE` = fichier inchangé |
| `nb_lignes` | integer | | |
| `message` | text | | Résumé ou erreur |

### 3.13 `ligne_ferroviaire` (P1)
| Colonne | Type | Contraintes |
|---|---|---|
| `id` | integer | PK, identity |
| `code_ligne` | text | |
| `nom` | text | |
| `geom` | geography(MultiLineString, 4326) | NN |

Index : GIST(`geom`).

### 3.14 `amenagement_cyclable` (P1)
| Colonne | Type | Contraintes |
|---|---|---|
| `id` | bigint | PK, identity |
| `id_source` | text | NN, UQ |
| `type` | text | NN (`VOIE_VERTE`, `PISTE`, `BANDE`, `AUTRE`) |
| `nom` | text | |
| `geom` | geography(LineString, 4326) | NN |

Index : GIST(`geom`).

---

## 4. Rôles et droits

| Rôle | Utilisé par | Droits |
|---|---|---|
| `proprietaire` | Migrations uniquement | Propriétaire du schéma |
| `etl_ecriture` | ETL | SELECT, INSERT, UPDATE, DELETE sur toutes les tables ; CREATE TEMP |
| `app_lecture` | Application web | **SELECT uniquement** |

*Pourquoi :* l'application ne peut rien modifier, même en cas de faille.

**Création :** les rôles `etl_ecriture` et `app_lecture` sont créés **avec leur mot de passe par un script** (`MDP_APP_LECTURE`, `MDP_ETL_ECRITURE`, voir `07-contrat-infra.md`), lancé par `pnpm db:migrer` avant les migrations. Les migrations ne contiennent que les droits (`GRANT`, `ALTER DEFAULT PRIVILEGES`), jamais de mot de passe. *Pourquoi :* une migration SQL ne lit pas les variables d'environnement, et un mot de passe écrit dans une migration serait versionné (D031).

---

## 5. Requêtes de référence

```sql
-- Gares les plus proches d'une position
SELECT id, nom, ST_Distance(geom, ST_MakePoint(:lon, :lat)::geography) AS distance_m
FROM gare
ORDER BY geom <-> ST_MakePoint(:lon, :lat)::geography
LIMIT :limite;

-- Lieux autour d'une position
SELECT id, nom, categorie, ST_Distance(geom, :point) AS distance_m
FROM lieu
WHERE doublon_de IS NULL
  AND categorie = ANY(:categories)
  AND ST_DWithin(geom, :point, :rayon_m)
ORDER BY distance_m
LIMIT :limite;

-- Destinations depuis une gare à une date
SELECT l.gare_arrivee_id, g.nom, l.duree_min, l.nb_trains, l.premier_depart_s, l.dernier_depart_s,
       r.dernier_depart_s AS dernier_retour_s, l.faisable_journee
FROM liaison_directe l
JOIN gare g ON g.id = l.gare_arrivee_id
LEFT JOIN liaison_directe r ON r.gare_depart_id = l.gare_arrivee_id
  AND r.gare_arrivee_id = l.gare_depart_id AND r.date_service = l.date_service
WHERE l.gare_depart_id = :gare AND l.date_service = :date AND l.duree_min <= :duree_max
ORDER BY l.duree_min;

-- Trains directs A → B à une date, à partir d'une heure
SELECT a.trajet_id, a.depart_s, b.arrivee_s, t.type_train, t.numero
FROM passage a
JOIN passage b ON b.trajet_id = a.trajet_id AND b.sequence > a.sequence
JOIN trajet t ON t.id = a.trajet_id
JOIN service_jour s ON s.service_id = t.service_id AND s.date_service = :date
WHERE a.gare_id = :depart AND b.gare_id = :arrivee AND a.depart_s >= :depuis_s
  AND NOT a.montee_interdite AND NOT b.descente_interdite
ORDER BY a.depart_s;
```

---

## 6. Données d'exemple

`db/echantillon/echantillon.sql` contient un **petit jeu cohérent** (16 gares aux codes UIC fictifs `EX…` dont Paris à deux gares et deux gares TGV, 10 trajets sur une date d'été et une date d'hiver, liaisons au départ de Dijon-Ville, `gare_stats`, 30 lieux dont un doublon, 3 transports sur place), rattaché à la source `echantillon`. Il est chargé uniquement dans la base de test `<base>_test` par `pnpm db:test:preparer` (lancé par `pnpm test:integration`). **Jamais** mélangé aux vraies données.

---

## 7. Plus tard (non créé en v1)

| Évolution | Tables |
|---|---|
| Connexion Google (Auth.js) | `utilisateur`, `compte`, `session`, `jeton_verification` (schéma Auth.js) |
| Favoris synchronisés | `favori` (utilisateur_id, gare_id ou lieu_id) |
| Pépite méconnue | colonne `frequentation` sur la table `commune` (§ 3.1 bis) |

---

## Historique

| Date | Version | Modification |
|---|---|---|
| 30/09/2026 | 1.0 | Création |
| 30/09/2026 | 1.1 | `mobilite_locale.id_source` (vélos disponibles, D019) |
| 05/10/2026 | 1.2 | Chemin des règles de catégories : `etl/src/regles/categories.csv` (D024) |
| 09/10/2026 | 1.3 | § 4 : rôles et mots de passe créés par script, droits seuls dans les migrations — D031 |
| 11/10/2026 | 1.4 | E01 : migrations personnalisées (extensions, droits), correction du type `geography` par `pnpm db:generer`, échantillon et base de test — D033 |
| 11/10/2026 | 1.5 | § 2 : diagramme Mermaid des 11 tables créées en E01 et de leurs liens |
| 19/10/2026 | 1.6 | § 3.1 : colonne `codes_uic` et mise à jour par `uic` (migration en E02) — D034 |
| 22/10/2026 | 1.7 | § 3.1 : migration `0003_gare_codes_uic` appliquée, contrainte `uic = ANY(codes_uic)` |
| 22/10/2026 | 1.8 | § 3.3 : `passage.montee_interdite`, `passage.descente_interdite` ; § 5 : requête « trains A → B » filtrée — D036 |
| 23/10/2026 | 1.9 | § 3.1 bis : table `commune` (code INSEE, nom, département) ; § 3.1 : `gare.commune` et `gare.departement` retirés, `gare.code_insee` → `commune` ; § 2 et § 7 — D038 |
| 23/10/2026 | 1.10 | § 3.1 : gare reconnue par un code UIC commun, plus par le seul `uic` — D039 |
| 01/11/2026 | 1.11 | § 3.5 : `liaison_directe` créée en E04 (deux sens, `premiere_arrivee_s`, `faisable_journee`, jumelage, dernier retour par jointure) ; § 3.1 : `dans_region` valeur calculée assumée et contrôlée ; § 2 et § 5 — D040 |
| 01/11/2026 | 1.12 | § 3.1 bis : `commune.contour` (communes de la région) ; § 3.6 : `lieu.commune` supprimée, `lieu.code_insee` → `commune`, `doublon_de` ON DELETE SET NULL, mise à jour par (`source`, `id_source`) ; § 3.7 : `categorie_regle.condition` ; § 2 — D041 |
| 02/11/2026 | 1.13 | § 3.6 : `lieu.site_de`, `lieu.trace`, requêtes qui ignorent aussi les membres d'un site ; § 3.8 : distance à pied au tracé ; migration `0009` (extension `unaccent`) — D043 |
| 02/11/2026 | 1.14 | § 3.10 : une ligne par couple (arrêt, gare), type `CAR`, rayon à pied, contrainte d'unicité (migration `0010`) — D046 |
| 03/11/2026 | 1.15 | § 3.6 : `lieu.cle`, clé publique générée et unique (migration `0011`) ; § 6 : échantillon complété (E08) — D052 |
| 04/11/2026 | 1.16 | § 3.6 : `lieu.fiche_ville` (migration `0012`) — D057 ; `lieu.categories_secondaires`, `gare_stats.nb_secondaires` — D060 |
| 13/11/2026 | 1.17 | `lieu_gare` : rayon `acces.rayonPiedM` (2 km), aires de jeux à 1 km — D091 |
| 13/11/2026 | 1.18 | `lieu.wikipedia` — D092 |
| 13/11/2026 | 1.19 | `lieu.masque` — D093 |
| 16/11/2026 | 1.20 | § 3.10 : type `PARKING_VELO` (migration 0016) — D097 |
| 17/11/2026 | 1.21 | § 3.6 `lieu.wikidata`, § 3.6 ter `photo_lieu` (migration 0017) — D100, D101 |
| 26/11/2026 | 1.22 | § 3.6 quater `description_lieu` (migration 0018) — D123 |
| 26/11/2026 | 1.23 | § 3.6 quater : ordre d'affichage précisé (OSM après Wikipédia) — D123 |
| 26/11/2026 | 1.24 | § 3.6 `lieu.masque` : aussi pour un lieu retiré à la main — D124 |
| 29/11/2026 | 1.25 | § 2 et § 3.6 quinquies `lieu_incontournable` (migration 0019) — D129 |
