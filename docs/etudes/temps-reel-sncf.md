# Étude — Retards et suppressions des trains en temps réel (F18)

> **Version** 1.0 · **Date** 01/12/2026 · **Statut :** étude, **à réaliser après la soutenance** (Hardy, 01/12, D135) ; version (complète ou réduite) à choisir à ce moment-là. Rien n'est codé.
> **Dépend de :** `00-vision.md` (F18), `02-sources-donnees.md` § 3.2, `05-api.md` § 3.15 et § A.2, `06-interface.md` § 3 et § 4, `07-contrat-infra.md` § 3, D002, D021, D068, D071
> **Utilisé par :** la PR qui réalisera F18, `A-FAIRE.md`, le pitch (« prochaine étape »)
> **Mesures :** faites le 01/12/2026 à 10 h 47 (heure de Paris) sur le flux réel, en lecture seule, comparé à la base du poste (mêmes données que la production 0.7.0 : horaires GTFS du 26/11/2026, 2 993 trajets). Une seule mesure, à un seul moment : les chiffres du flux changent toutes les 2 minutes. Les durées de travail sont des **estimations**, pas des mesures.

---

## 0. En bref

- **Le besoin (F18, P1)** : dire si les prochains trains d'aujourd'hui sont à l'heure, en retard ou supprimés. Par défaut, l'app montre les horaires prévus, sans statut.
- **La source** : la SNCF publie un **flux GTFS-RT ouvert**, sans clé, sous licence ODbL, mis à jour toutes les 2 minutes, pour les trains des **60 prochaines minutes**. Il est meilleur pour nous que l'API SNCF (Navitia) prévue au départ, qui demande une clé et a un quota.
- **Mesuré** : 102 trains du flux passent par la région, et **98 (96 %) correspondent à un trajet de notre base**. 25 avaient 5 min de retard ou plus au moment de la mesure.
- **Coût** : environ **10 à 14 h** pour la version complète (trois écrans), **6 à 8 h** pour une version réduite (la page « Y aller » seule).
- **Quand** : après la soutenance (Hardy, 01/12). Avant le 03/12, il n'apporte qu'un argument au pitch : « prochaine étape, déjà étudiée et mesurée ».

---

## 1. Ce qui existe déjà dans le projet

- **F18** (`00` § 6, `BACKLOG`) : « statut des prochains trains d'aujourd'hui uniquement via l'API SNCF ; par défaut, horaires théoriques sans statut », P1.
- **D021** : statuts seulement pour les trains des **3 prochaines heures** d'aujourd'hui.
- **`05` § 3.15** : contrat de `GET /api/trains/temps-reel?depart&arrivee` → `{ trains: Array<{ departPrevu, retardMin, statut: "A_L_HEURE" | "RETARD" | "SUPPRIME" }> }`, cache serveur 30 s, `503` + `reessayable: true` en échec, horaires prévus gardés à l'écran.
- **`02` § 3.2** : source `api_sncf` (Navitia), clé gratuite à demander, adaptateur prévu `lib/external/sncf.ts`.
- **`07` § 3** : variable `SNCF_CLE_API` (facultative), `.env.example`.
- **`06` § 3 et § 4** : « À l'heure / +5 min / Supprimé », un train supprimé reste visible, barré ; jetons `warning` (retard) et `danger` (supprimé) déjà dans `globals.css`.
- **`A-FAIRE`** : « Étape P1 temps réel : flux GTFS-RT de la SNCF » (idée de Hardy, 05/11) ; « Demander une clé API SNCF » ; seuil « fenêtre du temps réel (3 prochaines heures) » écrit en dur.
- **Rien n'est codé** : pas d'adaptateur `sncf.ts`, pas de route `temps-reel`, pas d'entrée active dans `config/sources.json` (`api_sncf` : `verifie: false`, `affichee: false`).

---

## 2. Les sources possibles

| | **Flux GTFS-RT SNCF** (recommandé) | API SNCF (Navitia) |
|---|---|---|
| Adresse | Retards et suppressions : `https://proxy.transport.data.gouv.fr/resource/sncf-gtfs-rt-trip-updates` · Alertes : `https://proxy.transport.data.gouv.fr/resource/sncf-gtfs-rt-service-alerts` | `https://api.sncf.com/v1/` |
| Accès | Libre, sans clé ni inscription (aucune mention dans les pages officielles lues le 01/12) | Clé à demander |
| Quota | Aucun pour nous : **un seul téléchargement sert tous les utilisateurs** | Limité ; chiffre officiel non trouvé le 01/12 |
| Fraîcheur | Toutes les 2 minutes | À chaque appel |
| Horizon | Trains circulant dans les **60 prochaines minutes** | Plus large |
| Périmètre | TGV, Intercités, TER (y compris les sociétés TER dédiées) ; flux non filtré, garanti seulement pour TGV et Intercités | Réseau SNCF |
| Licence | ODbL (et conditions particulières de la page du jeu) | ODbL |
| Lien avec nos données | Mêmes `trip_id` que le GTFS que nous chargeons (`Export_OpenData_SNCF_GTFS_NewTripId.zip`) | À rapprocher à la main (numéro de train, gares) |
| Format | Protocol Buffers (binaire), 770 Ko le 01/12 | JSON |

**Pourquoi le flux** : pas de clé à gérer (ni secret dans Coolify), pas de quota, mêmes identifiants que nos horaires, fréquence suffisante. **Sa limite** : l'horizon de 60 minutes, au lieu des 3 heures de D021.

---

## 3. Mesures du 01/12/2026 (10 h 47)

| Mesure | Valeur |
|---|---|
| Courses dans le flux des retards | 1 150 : 1 009 prévues, 127 ajoutées, 14 supprimées |
| Courses qui passent par une gare de la région | **102** (0 ajoutée, 0 supprimée à ce moment-là) |
| … retrouvées dans notre table `trajet` | **98 sur 102 (96 %)** |
| … avec 5 min de retard ou plus | 25 |
| Toutes courses : `trip_id` présents dans notre GTFS du 26/11 | 959 sur 1 150 (83 %, les 127 ajoutées comprises) |
| Plus gros retard du flux (toute la France) | 200 min |
| Alertes (flux des alertes) | 373 entités, surtout des TER régionaux |
| Taille d'un téléchargement | 770 Ko (retards), 705 Ko (alertes) |

**Rapport du validateur officiel (MobilityData, 01/12, 8 h 05, sur transport.data.gouv.fr)** :
- retards : 893 erreurs et 5 495 avertissements. E015 (arrêt sans `location_type = 0` dans `stops.txt`) : 832 ; E003 (`trip_id` absent du GTFS sans `ADDED`) : 36 ; E022 (heures non croissantes) : 17 ; E002 (arrêts non triés) : 6 ; E009 : 1 ; E023 : 1. Avertissements : W009 (`schedule_relationship` absent) 3 553, W002 (`vehicle_id` absent) 1 941, W008 : 1 ;
- alertes : 1 erreur (E001, date de fin hors format), 7 671 avertissements (W009) ;
- sur 30 jours : E003 dans 93 % des validations, E015 dans 100 %.

**Ce que ça veut dire pour nous** : ces erreurs touchent surtout la description des arrêts. On ne lit que le **retard** et la **suppression** d'un trajet déjà dans notre base : un trajet absent est ignoré, l'écran garde l'horaire prévu.

**La correspondance baisse avec l'âge de nos horaires** : le flux suit le GTFS du jour ; la base, celui de son dernier import (26/11). Recharger les horaires une fois par mois (déjà prévu) la garde haute. Mesurer de nouveau au moment de la réalisation.

---

## 4. Architecture proposée

Couches habituelles (règle 9) : route → service → adaptateur ; aucune lecture du flux depuis l'interface.

1. **Adaptateur `lib/external/sncf-temps-reel.ts`**
   - télécharge le flux des retards (adresse dans `config/sources.json`, règle 3), **au plus une fois par période** de cache pour tout le serveur : nouveau réglage `parametres.cache.tempsReelS` (par exemple 120 s, à côté de `horairesPrevusS`, D068) ;
   - lit le format avec **une nouvelle dépendance**, `gtfs-realtime-bindings` (MobilityData) ou `protobufjs` : **entrée dans `DECISIONS` avant de l'installer** (règle du § 4 de `CLAUDE.md`) ;
   - garde seulement les courses qui passent par une gare `dans_region`, et pour chacune : `trip_id`, supprimée ou non, retard (secondes) au départ de chaque gare ;
   - valide ce qu'il lit avec Zod ; en panne (réseau, format) → « pas de statut », jamais d'erreur visible.
2. **Fonction pure `statutTrain(prevuS, retardS, supprime, seuils)`** (`features/trains/`) : « à l'heure », « +7 min », « supprimé ». Seuil d'affichage dans `parametres.json` (par exemple `tempsReel.retardMinAfficheMin: 5`) ; tests en paires (4 min → à l'heure / 5 min → « +5 min »). **On n'ajoute que le retard en secondes à l'heure GTFS** : jamais de conversion en `Date` UTC (règle 2 du § 3), et « aujourd'hui » vient de `dateDuJour()`.
3. **Route `/api/trains/temps-reel`** : contrat existant de `05` § 3.15, à revoir (paramètres : la liste des trajets affichés plutôt que `depart&arrivee` ?). Seulement pour **la date du jour à Paris** et l'horizon du flux. Cache court ; **jamais gardée hors ligne** par le service worker (`lib/pwa/routes-hors-ligne.ts`, D071).
4. **Interface** : une pastille « +7 min » (`warning`) ou « Supprimé » (`danger`, horaire barré), aux endroits choisis :
   - le « Prochain train » d'Explorer (`BilletProchainTrain`) ;
   - les horaires de la page « Y aller » (`horaires-aller.tsx`) ;
   - l'onglet Trains de la fiche destination.
   Sans statut (flux en panne, train au-delà de l'horizon, autre jour) : rien ne change à l'écran.
5. **Alertes** (373 le 01/12) : texte libre, rattaché à la course ; **hors de la première version**, à étudier si les utilisateurs le demandent.

**Ce qui ne change pas** : la base, les migrations, le traitement des données (le flux n'est jamais enregistré en base) ; la position de l'utilisateur n'est pas concernée.

---

## 5. Ce qu'il faudra mettre à jour à la réalisation

| Document | Changement |
|---|---|
| `02` § 1 (tableau) et § 3.2 | Source `api_sncf` remplacée par le flux GTFS-RT (adresse, licence, fréquence, horizon, sans clé) |
| `config/sources.json` | Entrée du flux, `verifie: true`, `affichee: true` : citée dans l'écran « Sources » (règle 8, ODbL) |
| `05` § 3.15 et § A.2 | Paramètres et horizon de la route (60 min au lieu de 3 h) |
| `06` § 3 et § 4 | Pastilles aux endroits choisis ; « si la clé API SNCF est disponible » retiré |
| `07` § 3, `.env.example` | `SNCF_CLE_API` retirée si le flux est retenu |
| `parametres.json` + schéma Zod | `cache.tempsReelS`, `tempsReel.retardMinAfficheMin`, `tempsReel.horizonMin` (le seuil de `A-FAIRE` § 2 bis) |
| `DECISIONS` | Nouvelle décision qui **remplace D021** pour l'horizon (D021 n'est pas réécrite) ; dépendance de lecture du format |
| `GLOSSAIRE` | « Statut temps réel », « GTFS-RT » |
| `A-FAIRE` | Supprimer « Demander une clé API SNCF », le seuil « fenêtre du temps réel », la ligne du § 3 |
| `00` (F18), `BACKLOG` (F18) | Source et horizon ; F18 ✅ une fois fusionnée |
| `CHANGELOG` | Ligne visible |

---

## 6. Tests prévus

- **Adaptateur** : un petit fichier de flux enregistré, **signalé comme donnée d'exemple** (dossier des tests, jamais mélangé aux vraies données) : trajet en retard, supprimé, absent de la base, flux illisible.
- **`statutTrain`** en paires : seuil (4/5 min), supprimé / non supprimé, horaire après minuit (« 25:10 »).
- **Date** : aujourd'hui → statut ; autre date → aucun appel. Une date d'été et une date d'hiver (règle 3 du § 3).
- **Route** : flux en panne → `503` `reessayable`, écran inchangé.
- **Parcours** : le flux est simulé (aucun appel réel dans les tests) ; `serviceWorkers: 'block'` pour intercepter la requête.

---

## 7. Durée (estimation)

| Morceau | Durée |
|---|---|
| Décision, dépendance, adaptateur, lecture du flux, cache, tests | 3–4 h |
| Route, contrat, tests d'intégration | ≈ 2 h |
| Interface aux 3 endroits, états, tests | 3–5 h |
| Sources, documents, `CHANGELOG`, essai sur l'iPhone, mise en ligne | 2–3 h |
| **Version complète** | **≈ 10–14 h (1,5 à 2 jours)** |
| **Version réduite** : la page « Y aller » seule | **≈ 6–8 h** |

---

## 8. Risques et questions ouvertes

- **Démo en direct** : un « Supprimé » qui tombe au mauvais moment peut troubler ; c'est une raison de le faire après la soutenance.
- **Horizon de 60 min** : un train à 14 h vu à 12 h n'a pas de statut ; il faut que l'écran ne le laisse pas croire « à l'heure ».
- **Qualité du flux** : erreurs du validateur (§ 3) ; trajets ajoutés (`ADDED`, 127 en France le 01/12) non montrés, puisqu'ils ne sont pas dans nos horaires.
- **Trafic du serveur** : 770 Ko par téléchargement, au plus un par période de cache, et seulement quand quelqu'un regarde ; à mesurer en production.
- **À décider par Hardy à la réalisation** : version complète ou réduite ; quels écrans ; seuil d'affichage du retard ; afficher ou non les alertes ; garder l'API Navitia en secours ou non.

---

## 9. Refaire les mesures

1. Télécharger les deux flux :
   `curl -sS -o tu.pb https://proxy.transport.data.gouv.fr/resource/sncf-gtfs-rt-trip-updates`
   `curl -sS -o sa.pb https://proxy.transport.data.gouv.fr/resource/sncf-gtfs-rt-service-alerts`
2. Lire le format GTFS-RT. Le 01/12, sans dépendance installée, un lecteur Protocol Buffers de 30 lignes en Python a suffi : `FeedMessage` (1 = en-tête, 2 = entités) → `FeedEntity` (3 = `trip_update`, 5 = `alert`) → `TripUpdate` (1 = `TripDescriptor` : 1 = `trip_id`, 4 = `schedule_relationship` ; 2 = `StopTimeUpdate` : 4 = `stop_id`, 2 et 3 = arrivée et départ, dont 1 = `delay` en secondes).
3. Garder les courses dont un `stop_id` (`StopPoint:OCE<mode>-<UIC>`) a un code UIC de gare `dans_region` ; compter celles dont le `trip_id` est dans `trajet.id` ; compter les retards ≥ 300 s et les `schedule_relationship` = 3 (supprimée) ou 1 (ajoutée).

---

## 10. Sources (lues le 01/12/2026)

- [Horaires SNCF — data.gouv.fr](https://www.data.gouv.fr/datasets/horaires-sncf) : description des flux, fréquence de 2 minutes, horizon de 60 minutes, périmètre
- [Horaires SNCF — discussions](https://www.data.gouv.fr/datasets/horaires-sncf/discussions) : flux non filtrés, périmètre plus large que TGV, Intercités et TER
- [Horaires SNCF — réutilisations et services](https://www.data.gouv.fr/datasets/horaires-sncf/reuses_and_dataservices)
- [Flux des retards (GTFS-RT Trip Updates) — transport.data.gouv.fr, ressource 83583](https://transport.data.gouv.fr/resources/83583) : adresse, rapport du validateur
- [Flux des alertes (GTFS-RT Service Alerts) — transport.data.gouv.fr, ressource 83196](https://transport.data.gouv.fr/resources/83196)
- [GTFS statique correspondant — `Export_OpenData_SNCF_GTFS_NewTripId.zip`](https://eu.ftp.opendatasoft.com/sncf/plandata/Export_OpenData_SNCF_GTFS_NewTripId.zip) (celui que charge `pnpm etl gtfs_sncf`)
- [API Théorique et Temps réel SNCF — data.gouv.fr](https://www.data.gouv.fr/fr/datasets/api-theorique-et-temps-reel-sncf/) : l'API Navitia à clé
- [API SNCF — numerique.sncf.com](https://numerique.sncf.com/startup/api/) (page citée dans `config/sources.json`, non relue le 01/12)

---

## Historique

| Date | Version | Modification |
|---|---|---|
| 01/12/2026 | 1.0 | Création : source comparée, mesures du flux, architecture, durée, à réaliser après la soutenance (D135) |
