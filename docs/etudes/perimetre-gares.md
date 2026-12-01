# Étude — Périmètre des gares : gare desservie, gare de la région la plus proche

> **Version** 1.0 · **Date** 01/12/2026 · **Statut :** décidé par Hardy le 01/12/2026, **à réaliser après la soutenance** (D134). Rien n'est codé.
> **Dépend de :** `02-sources-donnees.md` § 2.1 et § 2.2, `03-base-de-donnees.md`, `04-traitement-donnees.md` § 4.1 à § 4.6, `05-api.md` (`/api/gares/proches`, `/api/geocodage/inverse`), `06-interface.md` § 3, D008, D064, D093, D097, D102, D124, D132
> **Utilisé par :** les deux PR à venir (B puis A), `A-FAIRE.md` § 3
> **Mesures :** faites le 01/12/2026 sur la base du poste (mêmes données que la production 0.7.0), pour la date de service du 03/12/2026, en lecture seule. Horaires GTFS SNCF du 26/11/2026 (période du fichier : 26/11/2026 → 30/04/2027, 61 jours chargés : 30/11/2026 → 29/01/2027). Référentiel « Liste des gares » et « Gares de voyageurs » téléchargés le 01/12/2026. Ce qui n'a pas été mesuré est dit.

---

## 0. En bref

- **Le problème (Hardy, 01/12)** : sur la carte et dans les listes, des gares et des destinations inquiétaient Hardy. Il voulait être sûr que l'app montre les vraies gares de la région.
- **Ce que l'audit a trouvé** : les données sont justes (aucun lieu hors région, aucune gare française à train qui manque) ; deux défauts viennent des **règles de choix de la gare de départ** :
  - **A.** 146 communes de la région voient l'écran « hors région », parce que leur gare la plus proche est hors région ;
  - **B.** Corbigny et Flez-Cuzy – Tannay, sans aucun train, peuvent être proposées comme gare de départ, et 9 lieux renvoient vers Corbigny.
- **La solution choisie, sans rien supprimer** : une règle **calculée**, jamais une liste à tenir à la main.
  - **B (PR 1)** : une gare sans train sur la période chargée est **cachée**, pas supprimée ; elle revient seule si un import d'horaires lui redonne des trains.
  - **A (PR 2)** : si la position est **dans la région** (contour de sa commune), on propose **la gare de la région la plus proche où passe un train**, même loin, avec la règle d'accès actuelle.
- **Ce que ça coûte** : du code seulement, ni migration ni rechargement de données ; un Redeploy suffit. Estimation (pas une mesure) : 2 à 3 h pour B, 3 à 4 h pour A, tests, documents et PR compris, plus l'essai sur l'iPhone.

---

## 1. L'audit

### 1.1 Les gares

- **Origine** : la table `gare` contient les **2 792 gares** du fichier SNCF Gares & Connexions « Gares de voyageurs » (`pnpm etl gares`, D008 : toutes les gares de France, pour les destinations).
- **Règle « dans la région »** : `gare.dans_region` = le code INSEE de la gare est dans l'un des 8 départements de `parametres.region.departements` (`etl/src/sources/gares.ts`). Cela donne **196 gares**, et c'est exactement la région 27. Le contour de la région ne sert pas pour les gares.
- **Gares avec des trains** : 194 des 196 ont des passages et des liaisons directes. Les deux autres sont Corbigny et Flez-Cuzy – Tannay (problème B).

| Département | Gares | Avec des trains |
|---|---|---|
| 21 Côte-d'Or | 34 | 34 |
| 25 Doubs | 37 | 37 |
| 39 Jura | 21 | 21 |
| 58 Nièvre | 25 | 23 |
| 70 Haute-Saône | 7 | 7 |
| 71 Saône-et-Loire | 36 | 36 |
| 89 Yonne | 25 | 25 |
| 90 Territoire de Belfort | 11 | 11 |

- **Ce que montre la carte** : jamais les 196 gares en même temps. La gare de départ, puis les destinations en train direct sous la durée du filtre (180 min par défaut, `durees.trainMaxOptionsMin`), un point par commune (D047). Le 03/12 :

| Départ | Points en région | Points hors région |
|---|---|---|
| Dijon | 77 | 25 |
| Besançon Viotte | 48 | 4 |
| Belfort | 34 | 17 |
| Beaune | 33 | 9 |
| Chalon-sur-Saône | 29 | 14 |
| Dole | 25 | 1 |

- **Comparaison avec les sources officielles** :
  - le fichier « Gares de voyageurs » du 01/12 est le même que celui chargé le 01/11 (seul l'ordre des codes UIC change sur 8 lignes) ;
  - **codes UIC** : les 196 gares sont dans le référentiel « Liste des gares », sauf **Romanèche-Thorins** (87725739), absente du référentiel alors que 54 passages de TER y sont en base : le référentiel est incomplet ;
  - **noms** : 38 diffèrent, seulement par l'écriture abrégée du référentiel (« St-Vit », « Dijon-Ville », « Velars ») ; les nôtres sont les noms publics, aucune correction ;
  - **positions** : 3 gares à plus de 300 m du point du référentiel (Belfort 333 m, Pontarlier 312 m, Saint-Pierre-le-Moûtier 301 m) : le référentiel place le point sur la voie, le fichier des gares de voyageurs sur le bâtiment ;
  - **7 gares de voyageurs du référentiel absentes de la base** : Autun, Neuilly-lès-Dijon, Villers-les-Pots, Les Longevilles-Rochejean, Molinges, Brion-Laizy, Chèvremont. Les horaires n'y font passer que des cars TER, ou rien. Aucune ne manque comme destination en train.
- **Arrêts des horaires absents de la base** : sur les trajets qui touchent la région, 22 arrêts n'ont pas de gare en base, **tous à l'étranger** (Bâle, Zurich, Luxembourg, Vallorbe, Lausanne, Francfort, Milan, Turin, Le Locle, La Chaux-de-Fonds, Neuchâtel, Berne, Bruxelles…). Déjà écrit dans `02` (98,1 % des passages rapprochés). Dans le rectangle de la région, aucun arrêt de train français ne manque.

### 1.2 Les destinations hors région

- **Combien** : 155 gares hors région atteintes en direct depuis la région sur les 61 jours ; 139 le 03/12 sous 180 min, dans 33 départements (Rhône 22, Loir-et-Cher 11, Ain 10, Haut-Rhin 9…). Depuis Dijon : Lyon Part-Dieu (96 min, 22 trains), Paris Gare de Lyon (96 min, 15 trains), Mulhouse, Strasbourg, Nancy, Avignon TGV…
- **Pourquoi** : choix D008. **Ce que montre l'app** : un point sur la carte, une carte « Hors région · trains seulement », aucun lieu, aucun transport sur place, jamais en fin de liste (`regrouper.ts`).
- **En base, jamais montré** : 817 liaisons qui partent d'une gare hors région vers la région (depuis Lyon, Paris…) : Explorer affiche l'écran « hors région » pour une gare de départ hors région.
- **Défaut de la source** : la SNCF écrit « Belleville sur Sâone ».

### 1.3 Les lieux

- **Aucun lieu hors région** : les 12 242 lieux ont une commune de la région, et tous sont dans le contour.
- 10 597 lieux montrables (ni doublon, ni membre d'un site, ni fiche de ville, ni masqué) ; 2 242 à pied d'une gare de la région (`lieu_gare`). Les autres n'apparaissent qu'autour de la position (« Près de vous », carte autour de vous).
- 1 980 lieux à plus de 15 km de toute gare à train de la région ; les plus loin dans le Châtillonnais, vers 50 km (Château du Breuil, Vélorail des Minerons, château de Montigny-sur-Aube).

### 1.4 La « Côte-d'Or pilote »

- Le code ne la traite pas à part : la région pilote est toute la Bourgogne-Franche-Comté (D008).
- Seul écart : **23 des 36 incontournables** sont en Côte-d'Or (la source de la Côte-d'Or donne tous ses sites, celle de la région les 5 premiers par catégorie ; L97, sous-titre exact).
- Lieux montrables, avec photo, avec texte, incontournables : 21 (2 069, 712, 281, 23) · 71 (2 054, 646, 313, 3) · 25 (1 733, 393, 184, 5) · 39 (1 603, 410, 129, 1) · 89 (1 134, 436, 313, 3) · 58 (883, 330, 97, 1) · 70 (859, 338, 268, 0) · 90 (262, 56, 16, 0).

---

## 2. Les deux défauts

### A. 146 communes de la région voient l'écran « hors région »

- **Cause** : `gareConseillee` (`features/gares/conseil.ts`) garde la gare la plus proche si aucune gare de la région n'est à moins de `gareConseillee.distanceMaxM` (3 km). Si cette gare est hors région, `features/explorer/depart.ts` (état `hors_region`) affiche « Pour l'instant, Wagoo couvre la Bourgogne-Franche-Comté », alors que la personne y est.
- **Mesure** : un point par commune (`ST_PointOnSurface` du contour), en lisant le code ; **pas vu dans le navigateur**. 72 communes en Haute-Saône, 27 en Côte-d'Or, 17 dans le Jura, 15 dans le Territoire de Belfort, 12 dans l'Yonne, 2 en Saône-et-Loire, 1 dans la Nièvre. Exemples : Champlitte (gare la plus proche Culmont-Chalindrey), Saint-Fargeau (Briare), Arinthod (Oyonnax), Rougemont-le-Château (Thann), Montigny-sur-Aube (Bar-sur-Aube).

### B. Deux gares de la région sans aucun train

- **Corbigny** (87696617) et **Flez-Cuzy – Tannay** (87696633), Nièvre. Dans le fichier du 26/11 (jusqu'au 30/04/2027), leurs arrêts ne sont que des « Car TER », que l'import exclut (`etl/src/regles/types-train.ts`, `MODES_EXCLUS`). *`02` notait le 22/10 « cars seulement jusqu'au 26/12 » : ce n'est plus vrai dans le fichier actuel.*
- **Effet 1** : près d'elles, aucune autre gare à moins de 3 km : l'app propose Corbigny comme « votre gare », avec 0 destination.
- **Effet 2** : 9 lieux ne sont rattachés qu'à Corbigny (Abbaye de Corbigny, Abbaye du Jouïr, Église Saint-Seine, La Sphère de Vincent Mauger, La Salle Bleue, « Au Pays » de Lawrence Weiner, Monument de l'Émeraude, Square de Verdun, une aire de jeux). Leur fiche dit « Gare de Corbigny, à pied », et « Y aller en train » n'y trouve aucun train (état `aucun` de `features/y-aller/trajet.ts`).
- **Cause** : le rattachement des lieux (`rattachements.sql`) et le choix de la gare de départ ne vérifient pas qu'un train passe.

---

## 3. Options étudiées

| Option | Avantages | Risques | Choix |
|---|---|---|---|
| A1. Gare hors région la plus proche → gare de la région la plus proche, partout | Petit changement, fonction pure | Change aussi pour les gens hors région | Écartée |
| **A2. Position dans la région (contour de sa commune) → gare de la région la plus proche où passe un train** | Le vrai critère : où est la personne ; aucune liste | Gare parfois à 30–50 km ; une sous-requête de plus | **Retenue** |
| A3. Accepter une gare de départ hors région qui a des trains vers la région (817 liaisons déjà en base) | Le meilleur départ pour Champlitte (Culmont-Chalindrey) | Gros changement, hors D008 | Écartée (plus tard peut-être) |
| A4. Ne rien changer | Aucun risque | Message faux pour 146 communes | Écartée |
| B1 dans le traitement des données : ne pas rattacher les lieux aux gares sans train | Une seule règle à l'import | Relancer `rattachements`, données à envoyer en production | Écartée |
| **B1 dans l'app : cacher les gares sans train dans les requêtes** | Code seulement, recalculé à chaque import d'horaires | La règle s'applique à plusieurs requêtes : une seule écriture partagée | **Retenue** |
| B2. Garder ces gares, « desservie en car TER seulement » | Honnête | Les cars ne sont pas chargés | Écartée |
| Supprimer les gares sans train de la base | — | Contraire à la règle de Hardy (on ne supprime rien, D093, D124) ; une gare rouverte devrait être recréée | Écartée |

---

## 4. Décision de Hardy (01/12/2026)

> « Une règle calculée, pas une liste de communes : si la personne est dans la région (d'après la commune de sa position), on lui propose la gare de la région la plus proche où passe un train, même loin, avec la règle d'accès actuelle (à pied, à vélo avec parking, sinon distance à vol d'oiseau). Une gare ajoutée un jour au fichier SNCF doit être prise en compte toute seule au prochain import. »
>
> « Ne rien supprimer : garder Corbigny et Flez-Cuzy – Tannay en base, mais les cacher tant qu'aucun train n'y passe sur la période chargée, recalculé à chaque import. Elles doivent revenir seules si les trains reviennent. »

**Quand :** après la soutenance (Hardy, 01/12), dans l'ordre B puis A, une PR chacune (une PR, un sujet).

---

## 5. Questions posées et réponses

1. **Est-ce l'option A2 ?** Oui : A2, plus la règle de B (seulement des gares où passe un train). A réutilise la règle de B.
2. **Peut-on réutiliser la commune de « Autour de <commune> » (`/api/geocodage/inverse`) ?** Non, déconseillé :
   - c'est un service externe (API Adresse de l'IGN), appelé par une requête à part du téléphone : la recherche de la gare devrait l'attendre (cascade, premier affichage plus lent) ;
   - son repli est faux près de la limite : sans l'API, c'est la commune de la gare la plus proche (`communeDeLaGareLaPlusProche`), donc Culmont-Chalindrey pour Champlitte ;
   - la base sait le faire seule : contours des **3 685 communes** de la région (aucune hors région), index GiST `commune_contour_index` ; trouver la commune d'un point a pris **16 ms**.
   → Le calcul se fait **dans la requête de `/api/gares/proches`**, sans requête de plus côté téléphone. La position n'est toujours ni enregistrée ni écrite dans un journal (règle 5).
3. **La personne près de Corbigny se voit-elle proposer la gare à train la plus proche ?** Oui : depuis Corbigny, **Clamecy à 26,4 km** ; depuis Tannay, **Clamecy à 13,5 km** ; ligne d'accès « à vol d'oiseau » (D102).
4. **Cacher les gares cache-t-il les lieux ?** Non. Les 9 lieux de Corbigny restent en base, dans « Près de vous » et sur la carte autour de la personne (aucun n'est un lieu « pauvre » au sens de D092 : la carte n'en cache aucun). Leur fiche perd le bloc « Gare de Corbigny » (`GaresDuLieu` sans gare → rien) et le bouton « Y aller en train » (`actionYAller` sans gare → pas de bouton) ; il reste « Y aller » à pied si la personne est à moins de `acces.rayonPiedM`.

---

## 6. Architecture de la solution

### 6.1 B — Gare desservie (PR 1)

- **Définition (GLOSSAIRE « Gare desservie »)** : une gare d'où part au moins un train direct pendant la période chargée, c'est-à-dire qui a au moins une ligne dans `liaison_directe` comme gare de départ.
- **Une seule écriture** : un fragment SQL dans `apps/web/src/lib/db/requetes-partagees.ts`, par exemple `gareDesservie(alias)` → `EXISTS (SELECT 1 FROM liaison_directe ld WHERE ld.gare_depart_id = <alias>.id)`. Index existant : clé primaire de `liaison_directe` (`gare_depart_id` en premier).
- **Recalcul automatique** : `liaison_directe` est reconstruite par `pnpm etl liaisons` à chaque import d'horaires. Une gare qui retrouve des trains revient au prochain import ; une gare ajoutée au fichier SNCF entre par `gares`, puis par `gtfs_sncf` et `liaisons`.
- **Les requêtes qui l'appliquent (portes sœurs)** :
  1. `features/gares/server/requetes.ts`, `garesAutourDuPoint` : « Votre gare », la liste « Changer », le conseil (D064) ;
  2. `features/localisation/server/requetes.ts`, `garesParNom` : la recherche par nom (taper « Corbigny » trouve la commune par l'API Adresse, plus la gare sans train) ;
  3. `features/lieux/server/requetes-fiche.ts`, `garesDuLieu` : les gares de la fiche d'un lieu, donc aussi `actionYAller` ;
  4. la gare lue par son code dans une adresse (gare choisie, fiche destination) : répond 404, l'app redemande une gare (`raison: 'gare_inconnue'`).
- **Ce qui ne change pas** : `lieu_gare`, `gare_stats`, `mobilite_locale` (le traitement des données reste tel quel, rien à envoyer en production) ; `communeDeLaGareLaPlusProche` (elle ne sert qu'à nommer une commune) ; les destinations et l'onglet Lieux (ils partent déjà de `liaison_directe`).
- **Tests en paires** : gare sans train non proposée / sa voisine avec des trains proposée ; fiche d'un lieu sans gare sans train / avec sa gare à train ; recherche « Corbigny » sans la gare / « Clamecy » avec ; lien vers Corbigny → gare inconnue / vers Clamecy → gare.
- **Documents** : `03` (règle), `05` (`/api/gares/proches`, recherche, fiche d'un lieu), `06` § 3, `GLOSSAIRE`, `DECISIONS`, `CHANGELOG` (ligne visible).

### 6.2 A — Gare de la région la plus proche (PR 2)

- **La règle** : si la position est dans la région, on propose la gare **de la région** la plus proche **desservie**, même au-delà de `gareConseillee.distanceMaxM`. Seule cette limite est levée, et seulement dans ce cas. Sinon, la règle de D064 reste.
- **Requête** (`garesAutourDuPoint`, la même requête SQL, aucun appel de plus) :
  - `position_dans_region` : `EXISTS (SELECT 1 FROM commune c WHERE c.contour IS NOT NULL AND ST_Covers(c.contour, <point>))` (les contours chargés sont ceux de la région, `contours` dans `sources.json`) ;
  - les candidates reçoivent en plus la gare de la région desservie la plus proche : `OR g.id = (SELECT id FROM gare WHERE dans_region AND <desservie> ORDER BY geom <-> <point> LIMIT 1)`.
- **Fonction pure** : `gareConseillee(gares, limites, { positionDansRegion })` dans `features/gares/conseil.ts`. Si `positionDansRegion` et que la plus proche n'est pas en région → la gare de la région la plus proche parmi les candidates, sans limite de distance. Sinon, inchangée.
- **Ce qui ne change pas** :
  - hors de la région, l'écran « hors région » reste ;
  - quelqu'un juste hors de la région dont la gare la plus proche est dans la région (dans l'Ain près de Saint-Amour) reste servi comme aujourd'hui ;
  - la ligne d'accès : `ligneAcces` (à pied jusqu'à `acces.rayonPiedM`, à vélo avec un parking jusqu'à `acces.rayonVeloM`, sinon « à vol d'oiseau », D097, D102, D132) ;
  - le contrat de la route : la gare conseillée est déjà dans la réponse.
- **Évolutif** : aucune liste de communes ; une gare nouvelle est prise en compte au prochain import ; une autre région = ses contours et ses départements dans `parametres.json`.
- **Tests en paires** (`conseil.test.ts`, intégration de `/api/gares/proches`) : position dans la région, gare la plus proche hors région → gare de la région / position hors région, même gare → hors région ; gare de la région à 2 km → règle D064 inchangée / à 40 km → proposée quand même, avec « à vol d'oiseau ».
- **Données d'exemple** : vérifier que `db/echantillon/` a une gare sans liaison et une commune avec son contour près d'une gare hors région ; sinon les ajouter, signalées comme exemples.
- **Documents** : `05` (`/api/gares/proches`), `06` § 3 (« Votre gare »), `GLOSSAIRE` si un terme apparaît, `DECISIONS`, `CHANGELOG`.

### 6.3 Effet mesuré de A sur les 146 communes

Gare de la région desservie la plus proche, à vol d'oiseau : **médiane 30,6 km**, de 3,2 à **50,6 km** ; 3 communes à moins de 6 km.

| Commune | Gare proposée | Distance |
|---|---|---|
| Montigny-sur-Aube (21) | Nuits-sous-Ravières | 47,8 km |
| Champlitte (70) | Is-sur-Tille | 30,7 km |
| Saint-Fargeau (89) | Cosne-Cours-sur-Loire | 28,3 km |
| Arinthod (39) | Saint-Amour | 19,3 km |
| Rougemont-le-Château (90) | Bas-Évette | 13,5 km |
| Dornes (58) | Chantenay-Saint-Imbert | 12,7 km |

---

## 7. Risques et points ouverts

- **Une gare lointaine est honnête, pas toujours la meilleure** : pour Champlitte, Culmont-Chalindrey (hors région) est plus près qu'Is-sur-Tille. C'est l'option A3, à rouvrir si des utilisateurs du bord de la région le demandent.
- **La fiche des 9 lieux de Corbigny** ne dira plus comment y aller. Idée (non décidée) : « Gare avec des trains la plus proche : Clamecy, 26 km », proche de E19 (accès particulier).
- **Une gare desservie seulement certains jours** reste desservie ; un jour sans train, l'app dit déjà « aucun aujourd'hui ».
- **Le scénario de la démo** (Dijon) n'est pas touché.
- **Gares étrangères** (Bâle, Lausanne, Le Locle…) : toujours absentes ; les ajouter demanderait de les créer depuis les arrêts du GTFS, sans commune française (prix, CO₂, regroupement par commune à vérifier).

---

## 8. Refaire les mesures

Base du poste, rôle propriétaire, lecture seule.

```sql
-- Gares de la région sans train sur la période chargée
SELECT g.uic, g.nom FROM gare g
WHERE g.dans_region AND NOT EXISTS (SELECT 1 FROM liaison_directe l WHERE l.gare_depart_id = g.id);

-- Communes de la région dont la gare la plus proche est hors région, sans gare de la région à 3 km
WITH pts AS (SELECT nom, departement, ST_PointOnSurface(contour::geometry)::geography p
             FROM commune WHERE contour IS NOT NULL),
np AS (SELECT pts.*, (SELECT g.id FROM gare g ORDER BY g.geom <-> pts.p LIMIT 1) gid FROM pts)
SELECT np.departement, count(*) FROM np JOIN gare g ON g.id = np.gid
WHERE NOT g.dans_region
  AND NOT EXISTS (SELECT 1 FROM gare r WHERE r.dans_region AND ST_DWithin(r.geom, np.p, 3000))
GROUP BY 1 ORDER BY 1;

-- Commune d'un point (16 ms le 01/12)
SELECT code_insee, nom FROM commune
WHERE contour IS NOT NULL AND ST_Covers(contour, ST_SetSRID(ST_MakePoint(5.4127, 47.6261), 4326)::geography);
```

Arrêts des horaires sans gare en base : lire `stops.txt` et `stop_times.txt` du GTFS (`StopPoint:OCE<mode>-<UIC>`), garder les trajets qui passent par une gare `dans_region`, hors `MODES_EXCLUS`, et lister les UIC absents de `gare.codes_uic`.

---

## Historique

| Date | Version | Modification |
|---|---|---|
| 01/12/2026 | 1.0 | Création : audit du périmètre, options, décision de Hardy (D134), architecture de A et B, à réaliser après la soutenance |
