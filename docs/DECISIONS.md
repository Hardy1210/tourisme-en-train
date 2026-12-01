# Journal des décisions

> **Rôle :** garder la trace de **pourquoi** chaque choix a été fait. `CLAUDE.md` dit ce qui est vrai aujourd'hui ; ce fichier dit comment on y est arrivé.
> **Règle :** on n'efface jamais une décision. Si elle change, on ajoute une nouvelle décision qui « remplace Dxxx », et on marque l'ancienne « Remplacée par Dyyy ».
> **Format :** numéro, date, **en clair** (une phrase sans jargon, depuis D041), décision, raison, alternatives écartées, impact (documents touchés).
> **Pour réviser ou préparer la soutenance :** le sommaire ci-dessous range les décisions par thème. Les leçons réutilisables dans d'autres projets sont dans `LECONS.md`.

## Sommaire par thème

| Thème | Décisions |
|---|---|
| **Produit et périmètre** (ce que l'application fait ou ne fait pas) | D135 temps réel après la soutenance, flux GTFS-RT recommandé · D134 gare desservie, gare de la région la plus proche (après la soutenance) · D001 trains directs · D003 sans compte · D008 région pilote · D010 CO₂ et prix calculés · D011 CO₂ honnête · D018 partage en P1 · D019 vélos en direct · D020 transport à la demande exclu · D022 nom de la commune de l'utilisateur · D047 destinations par ville · D048 CO₂ une seule source, prix calibré · D049 gare TGV, sa propre carte · D050 peu de lieux en fin de liste · D051 contrats de l'API complète · D052 identifiants publics stables · D056 onglet Lieux · D057 fiches de ville, piscines, aires de jeux, gares classées · D058 aucune position dans les liens · D059 balnéo hors de « enfants » · D060 catégorie secondaire · D061 corrections manuelles, « enfants » justifié · D121 onglet Lieux en rangées par gare |
| **Architecture et outils** | D111 règle ESLint des couches, seule exception : le fond de carte · D002 données en base, API pour le temps réel · D004 stack · D005 monorepo · D009 PostGIS `geography` · D024 TypeScript au lieu de Python · D028 Node 24 · D029 versions fixées · D030 port de la base · D033 mise en place de la base · D098 Next.js 16.4.5, correctif de sécurité de novembre 2026, compression de `/api/carte/lieux` par le proxy |
| **Données et traitement** (sources, gares, horaires, liaisons, lieux) | D124 « retirer » masque un lieu, ne le supprime plus · D123 descriptions ajoutées : table `description_lieu` par origine, Wikipédia d'abord, nos textes préparés · D102 coefficient de détour gardé à 1,3, distance à vol d'oiseau dite comme telle · D101 photos : exclusions par fichier, cartes postales, commune sur les cartes, noms vagues masqués · D100 photos des lieux : Wikimedia puis DATAtourisme, crédit obligatoire, droits datés · D013 sources retenues · D027 multi-région préparé · D034 gares · D035 socle du traitement · D036 horaires GTFS · D037 chargement GTFS · D038 table `commune` · D039 codes UIC · D040 liaisons directes · D041 lieux · D042 règles de catégories relues · D043 rattachements (doublons, sites, lieux en longueur) · D044 décisions manuelles sur les doublons, lieux fermés au public · D045 noms exclus, parc d'un château · D046 transports sur place (réseaux, cars, arrêt-gare) |
| **Règles et conventions** | D133 études d'architecture dans `docs/etudes/` · D006 nom de code et marque · D007 tout en français · D012 paramètres partagés · D031 conventions avant le code · D066 `CLAUDE.md` raccourci |
| **Interface** | D137 « Mon espace » : aperçu visuel de deux pages d'exemple · D136 textes du départ dans les barres, « Où allez-vous ? » · D132 « Y aller » à pied depuis vous, la position jamais dans l'adresse · D131 page « Y aller » : le trajet jusqu'au lieu, ouverte par « Y aller en train », adresse partageable · D130 un seul ordre d'affichage des catégories (patrimoine, nature, culture, enfants, parcs) · D129 « Les incontournables » en tête de Lieux, d'après la fréquentation 2024 · D128 catégories et temps de train communs à Explorer et à Lieux, distance propre à Explorer · D125 feuille d'Explorer d'après la maquette B-Max-2 (« Votre gare » en billet, « Vers ») · D103 affichage des photos : à la place de l'icône, limite de 4 s, crédit ⓘ · D104 lieux avec photo d'abord dans les listes (temporaire) · D106 surfaces de marque : fiche destination sur le fond de la marque, cartes de lieux en arc · D107 audit C mesuré sur l'iPhone, densité de la carte ×2 · D105 descriptions complètes de DATAtourisme (français, 2 000 caractères, paragraphes) · D108 horaires d’ouverture lisibles, « Aujourd’hui » quand c’est sûr · D109 fiche lieu de la maquette, barre du haut et pied communs · D112 écran de lancement en CSS seul, logo en texte · D113 premier lancement : bienvenue, position au toucher · D114 catégories aussi dans « Filtres » · D115 barre du trajet sur deux lignes · D116 date dans la page « Trajet » · D117 ⇅ dans la page « Trajet » · D118 gares en points de loin, en trains de près · D119 épingles des lieux en goutte · D120 feuille d’Explorer glissée au doigt · D122 feuille d’Explorer : 10 destinations, puis « Voir plus » · D017 maquette de référence · D021 carte et temps réel · D053 dépendances de l'interface · D054 design system centralisé et maquette mobile v3 · D062 carte : MapLibre 5, cadrage · D055 légende des temps de trajet · D063 fiche destination et billetterie · D064 gare de départ par défaut · D067 écran Lieux · D068 position gardée, durées de cache, train parti jamais affiché · D069 Explorer gardé en vie · D070 filtres gardés entre les onglets · D071 PWA : réseau d'abord, aucune position gardée · D072 carte sous les filtres, marges iPhone · D065 MapLibre 5 jusqu'au P0, risque accepté · D073 mention du fond de carte · D074 ligne du train à la sélection · D075 écran Sources, facteur CO₂ de la voiture · D081 recherche de ville : communes seules · D082 « TER Mobigo » selon les terminus du train · D083 guidage de la localisation selon l'appareil · D084 barre du trajet et recherche de destination, en-tête repliable · D085 page « Trajet » plein écran sur téléphone · D086 en-tête allégé, date dans « Filtres » · D087 cadrage de la carte : 16 min, centrage sur la destination · D088 bulle du nombre de lieux sur chaque gare · D089 « Près de vous » et mode destination · D090 lieux hors du périmètre des gares : c2 remplacée par un audit · D091 section `acces` : 2 km à pied, aires de jeux, piscines, « inclure » · D092 carte de tous les lieux en bulles, tri des lieux pauvres · D093 lieux masqués : gardés en base, cachés des écrans · D094 carte : lieux autour de soi et des gares de destination · D095 performance de la carte : JIT coupé, lieux demandés sans attendre la carte · D096 plus de vélo sans preuve vers la gare de départ, « Voir l’itinéraire » · D097 parkings vélo OSM : la preuve de la durée à vélo |
| **Équipe, calendrier, livraison** | D127 démo mobile de 5 minutes, trois personnes · D126 plan de secours de la soutenance : l'app sur l'ordinateur, sans tunnel · D099 priorités jusqu'à la soutenance : photos, audit C et A en E15, marge les 26–27/11 · D110 intégration continue GitHub Actions : trois vérifications bloquantes, parcours non bloquants, ensemble de règles sans contournement · D080 versions, CHANGELOG, intégration continue, test avant correction, design du 23 au 25/11 · D079 étapes prévues avant le design et la structure · D078 dates du P0 et du gel, essai avant fusion · D077 procédure de mise en ligne · D076 infrastructure confiée à Hardy, mise en ligne anticipée · D014 démo sous Docker · D015 indépendance vis-à-vis des SR · D016 pas de skills · D023 GitHub · D025 calendrier · D026 fichier maître des SR · D032 backlog |

---

## D001 — Périmètre : trains directs uniquement
- **Date :** 29/09/2026
- **Décision :** aucune recherche d'itinéraire avec correspondances.
- **Raison :** le défi l'identifie comme trop difficile ; un résultat faux serait pire que pas de résultat.
- **Écarté :** moteur d'itinéraire (Navitia en direct, OpenTripPlanner).
- **Impact :** `00`, `04` § 4.3, `05`.

## D002 — Architecture hybride : données préparées en base + API seulement pour le temps réel
- **Date :** 29/09/2026
- **Décision :** l'ETL prépare gares, horaires, trains directs, lieux et rattachements ; l'app lit la base. API externes uniquement pour la recherche de ville et le temps réel (P1).
- **Raison :** rapidité, fiabilité en démo, quotas des API, DATAtourisme non interrogeable à la volée.
- **Écarté :** approche « 100 % API » (Overpass et Navitia en direct à chaque ouverture).
- **Impact :** `01`, `04`.

## D003 — Application sans compte ni inscription
- **Date :** 29/09/2026
- **Décision :** aucune authentification en v1 ; Auth.js (Google) prévu plus tard.
- **Raison :** promesse « 30 secondes, zéro friction » ; RGPD simplifié.
- **Impact :** `00`, `01` § 9, `03` § 7.

## D004 — Stack
- **Date :** 29/09/2026
- **Décision :** Next.js 15 + TypeScript + Tailwind 4 + Zod + TanStack Query + MapLibre/OpenFreeMap + Serwist ; PostgreSQL 16 + PostGIS ; Drizzle ; Python 3.12 + pandas + Pydantic + psycopg ; Docker Compose ; pnpm, uv.
- **Raison :** stack maîtrisée (proche de Lexio), gratuite, adaptée à la géographie.
- **Impact :** `CLAUDE.md` § 4, `01` § 8.
- **Modifiée par :** D024 (traitement des données en TypeScript + SQL ; Python, pandas, Pydantic, psycopg et uv retirés).

## D005 — Monorepo simple et monolithe par fonctionnalité
- **Date :** 30/09/2026
- **Décision :** un dépôt, un dossier par partie (`apps/web`, `etl`, `db`, `infra`, `docs`) ; application découpée par fonctionnalité en 3 couches légères.
- **Raison :** un seul développeur, deux langages, 10 semaines ; les dossiers matérialisent la répartition Hardy / SR.
- **Écarté :** architecture hexagonale complète (sur-dimensionnée), Turborepo/workspaces (inutiles avec deux langages).
- **Impact :** `01`.
- **Modifiée par :** D024 (un seul langage → espace de travail pnpm avec `packages/commun`).

## D006 — Nom de code technique et marque séparés
- **Date :** 30/09/2026
- **Décision :** nom de code `tourisme-en-train` (définitif) ; marque « Wagoo » (provisoire) centralisée dans `apps/web/src/config/marque.ts`.
- **Raison :** le nom commercial n'est pas arrêté ; le changer ne doit toucher qu'un fichier.
- **Impact :** `CLAUDE.md` § 1, `06` § 9.

## D007 — Projet entièrement en français
- **Date :** 30/09/2026
- **Décision :** documents, interface, commits et vocabulaire métier du code en français (sans accents dans les identifiants).
- **Raison :** exigence du projet ; cohérence pour l'équipe et le jury.
- **Impact :** `GLOSSAIRE.md`, `08` § 4. Conséquence : tables `lieu`/`lieu_gare` (et non `poi`), route `/api/sante`.

## D008 — Région pilote Bourgogne-Franche-Comté
- **Date :** 29/09/2026
- **Décision :** données de lieux limitées à la région 27 ; toutes les gares de France chargées pour les destinations hors région.
- **Raison :** volume maîtrisé, région de l'équipe (Dijon), extension nationale par paramètre.
- **Impact :** `00` § 8, `03` § 2, `04` § 4.

## D009 — Géographie dans PostGIS, en `geography`
- **Date :** 30/09/2026
- **Décision :** calculs de distance et de proximité en SQL ; type `geography(…, 4326)`.
- **Raison :** distances directement en mètres ; pas de bibliothèque géographique côté Python.
- **Écarté :** geopandas, `geometry` + conversions.
- **Impact :** `03` § 1, `04`.

## D010 — CO₂ et prix calculés localement
- **Date :** 30/09/2026
- **Décision :** facteurs d'émission ADEME recopiés (avec source et date) dans `config/parametres.json` ; calcul par fonctions pures.
- **Raison :** démo fonctionnelle sans réseau ; valeurs stables.
- **Écarté :** appel à l'API Impact CO2 à chaque demande.
- **Impact :** `02` § 4, `04` § 6, `05` § 3.10.

## D011 — Comparaison CO₂ honnête
- **Date :** 30/09/2026
- **Décision :** afficher train, voiture seule, voiture partagée (et avion au-delà d'un seuil).
- **Raison :** pour une famille dans une seule voiture, l'écart avec le TER est faible ; le cacher serait trompeur. Le défi demande aussi la comparaison avec la voiture partagée et l'avion.
- **Impact :** `04` § 6, `06` § 4.

## D012 — Paramètres métier partagés dans un fichier unique
- **Date :** 30/09/2026
- **Décision :** `config/parametres.json`, validé par Zod (app) et Pydantic (ETL).
- **Raison :** deux copies d'un seuil divergent sans erreur visible.
- **Impact :** `04` § 2.
- **Modifiée par :** D024 (un seul schéma Zod, dans `packages/commun`).

## D013 — Sources retenues et écartées
- **Date :** 30/09/2026
- **Décision :** voir `02` § 1 et § 5. DATAtourisme en **CSV par région** (plus simple que le flux JSON) ; OSM via GéoDataMine en priorité.
- **Raison :** couverture, simplicité, alignement avec les exemples du défi (aménagements cyclables, isochrone).
- **Impact :** `02`.

## D014 — Démo en local sous Docker, mise en ligne optionnelle
- **Date :** 29/09/2026
- **Décision :** soutenance en local (`docker compose --profile demo up`) ; mise en ligne v1 par les SR si le temps le permet.
- **Raison :** coût nul, indépendance vis-à-vis du réseau et du serveur le jour J.
- **Impact :** `01` § 7, `07`, E16, E17.

## D015 — Le développeur ne dépend jamais des SR
- **Date :** 30/09/2026
- **Décision :** l'application complète tourne en local ; le lien avec l'infrastructure passe par `07-contrat-infra.md`.
- **Raison :** les retours d'équipe sont lents ; le travail doit avancer sans attente.
- **Impact :** `07`, `equipe/guide-SR.md`.

## D016 — Pas de skills Claude Code pour l'instant
- **Date :** 30/09/2026
- **Décision :** aucun skill installé au démarrage. Candidats identifiés pour plus tard : frontend-design, webapp-testing (Anthropic), vercel-react-best-practices, web-design-guidelines (Vercel), postgres-best-practices (Supabase).
- **Raison :** garder la méthode du projet (`CLAUDE.md`) comme seule référence au départ.
- **Impact :** `A-FAIRE.md`.

## D017 — Maquette Explorer validée comme référence d'aspect
- **Date :** 30/09/2026
- **Décision :** la maquette Claude Design « Explorer » (mobile + desktop, fiche destination intégrée) est la référence visuelle. Elle est écrite dans le format propre à Claude Design (gabarits + classe `DCLogic`) : **aucun code n'en est copié**, l'écran est reconstruit en React avec nos composants et nos tokens.
- **Raison :** la maquette correspond au périmètre demandé ; seuls quelques détails dépassent la v1.
- **Impact :** `06` § 3, § 4, § 4 bis.

## D018 — Partage et « Ce week-end » en P1
- **Date :** 30/09/2026
- **Décision :** bouton « Partager » (lien de la page) en P1 ; « Ce week-end » = début du week-end (samedi, ou aujourd'hui si samedi/dimanche) avec bascule Samedi / Dimanche dans la fiche.
- **Raison :** coût très faible (filtres déjà dans l'URL ; une fonction de date pure), gain d'usage réel.
- **Écarté :** recherche sur deux dates en une seule requête.
- **Impact :** `00` F21, F25 ; `05` § A.3, A.4 ; `06` § 3, § 4.

## D019 — Vélos disponibles en direct (P1)
- **Date :** 30/09/2026
- **Décision :** nombre de vélos disponibles lu en direct dans le flux GBFS `station_status` (cache 60 s), pour les villes qui le publient ; sinon station affichée sans nombre.
- **Raison :** donnée ouverte, gratuite, sans clé ; répond au frein « se déplacer sur place ».
- **Impact :** `00` F26 ; `02` § 3.3 ; `05` § A.1 ; `06` § 4 ; E07, E09, E12.

## D020 — Transport à la demande exclu
- **Date :** 30/09/2026
- **Décision :** pas d'information « transport à la demande » (présente dans la maquette).
- **Raison :** presque jamais publiée en données ouvertes ; une saisie manuelle serait vite fausse et contraire au principe open data.
- **Impact :** `00` § 9 ; `06` § 4.

## D021 — Carte : segments droits + étiquettes limitées ; temps réel limité à aujourd'hui
- **Date :** 30/09/2026
- **Décision :** liaisons dessinées en segments droits (P0), vrais tracés en P1 ; étiquettes pour les 5 destinations les plus proches, au survol et à la sélection. Statuts temps réel uniquement pour les trains des 3 prochaines heures aujourd'hui ; par défaut horaires théoriques sans statut.
- **Raison :** la maquette dessine des lignes idéales et des statuts sur tous les trains, impossibles à reproduire tels quels avec les vraies données.
- **Impact :** `05` § A.2 ; `06` § 3, § 4.

## D022 — Nom de la commune de l'utilisateur par géocodage inverse (API Adresse)
- **Date :** 02/10/2026
- **Décision :** la puce « Autour de <commune> » obtient le nom de la commune par la recherche inverse de l'API Adresse (route `/api/geocodage/inverse`) ; repli sur la commune de la gare la plus proche si l'API ne répond pas.
- **Raison :** le besoin existait dans la maquette mais n'était documenté nulle part ; l'API Adresse est déjà utilisée, gratuite, sans clé, officielle pour la France.
- **Écarté :** Nominatim (serveur public OpenStreetMap) : 1 requête par seconde maximum, saisie semi-automatique interdite, inutile pour une application limitée à la France.
- **Impact :** `02` § 3.1 ; `05` § 2, § 3.11 bis ; `06` § 3 ; E09, E11.

## D023 — Organisation de l'équipe sur GitHub
- **Date :** 02/10/2026
- **Décision :** un seul dépôt ; Hardy hors `infra/`, les SR uniquement dans `infra/` ; `main` protégée par un ruleset (pull request obligatoire, 1 approbation, relecture des Code Owners, suppression et force push interdits, contournement réservé à l'administrateur) ; `.github/CODEOWNERS` désigne Hardy comme relecteur de tout ; modèle de PR ; tableau GitHub Projects `tourisme-en-train` (nom de code, indépendant de la marque provisoire) ; point d'équipe hebdomadaire de 30 min. Dépôt public conseillé.
- **Raison :** l'équipe n'a pas d'expérience du travail à plusieurs sur un dépôt distant ; des dossiers séparés et une relecture obligatoire évitent les conflits sans ralentir Hardy, qui fusionne ses propres PR par contournement.
- **Écarté :** dépôts séparés pour l'infrastructure (contrat et code éloignés) ; approbation exigée pour les PR de Hardy (le bloquerait quand les SR sont indisponibles).
- **Impact :** `CLAUDE.md` § 6, § 15 ; `.github/` ; `docs/equipe/travail-en-equipe.md`, `demarrage-SR.md`, `guide-SR.md`.

## D024 — Traitement des données en TypeScript + SQL (Python retiré)
- **Date :** 05/10/2026
- **Décision :** le traitement des données (`etl/`) est écrit en **TypeScript** (Node 22, exécuté avec `tsx` ; Node 24 depuis D028) : téléchargement, lecture en flux (csv-parse, yauzl), validation Zod, chargement `COPY` (pg, pg-copy-streams). Les transformations lourdes (heures et calendrier GTFS, liaisons directes, rattachements, doublons, statistiques) sont faites **en SQL** dans PostgreSQL + PostGIS. Le dépôt devient un **espace de travail pnpm** : `apps/web`, `etl`, `packages/commun` (schéma Zod unique de `parametres.json`, `dateDuJour()` à Paris, types partagés). Commande : `pnpm etl <source|all>` ; Docker : `docker compose run --rm etl <source|all>`.
- **Raison :** un seul développeur, déjà à l'aise en TypeScript ; un seul langage, une seule validation (fin du double schéma Zod + Pydantic), un seul outil de tests (Vitest), un seul style (ESLint + Prettier) ; aucune différence de performance pour l'utilisateur (le traitement tourne en coulisse et le travail lourd est fait par PostgreSQL dans les deux cas) ; volumes suffisants pour une extension nationale. Décidé avant E00 : aucun code à réécrire.
- **Écarté :** Python (pandas, Pydantic, psycopg, httpx, uv, Ruff, pytest) : deuxième écosystème sans gain pour ce projet. Un éventuel besoin d'apprentissage automatique (prévision, recommandations entraînées) serait un programme Python **séparé**, lisant et écrivant dans la même base, sans toucher à ce traitement.
- **Impact :** `CLAUDE.md` § 2 (règle 3), § 4, § 5, § 6, § 11, § 12 ; `01` § 2, § 3, § 4, § 6, § 7, § 8 ; `03` § 3.7 ; `04` § 1, § 2, § 3, § 4.1, § 4.2, § 4.5 ; `07` § 1, § 3, § 4 (contrat : seule la commande de planification change pour les SR) ; `08` § 2, § 6, § 7, § 8, § 10 ; `GLOSSAIRE` ; fiches E00 → E07, E15 ; `equipe/guide-SR.md` (I15) ; `A-FAIRE`.
- **Remplace :** D004 (partie traitement des données), D005 (workspaces), D012 (double schéma).

## D025 — Calendrier recalé sur le démarrage réel
- **Date :** 05/10/2026
- **Décision :** démarrage réel le 05/10 (au lieu du 28/09) ; étapes regroupées par deux chaque semaine (S1 = 05/10 → S8 = 23/11, puis « Fin » = 30/11 → 02/12). Jalons : données en base le 01/11, API complète le 08/11, **P0 le 22/11** (au lieu du 15/11), décision de mise en ligne le 25/11, gel le 27/11, livraison le 30/11, soutenance le 03/12.
- **Raison :** une semaine perdue avant le démarrage ; le gel et le rendu sont fixes. Avec le traitement en TypeScript + SQL (D024), il reste 5 jours de marge entre le P0 et le gel pour les P1.
- **Écarté :** garder le P0 au 15/11 (irréaliste avec une semaine de moins) ; repousser le gel (plus de temps pour corriger et répéter).
- **Impact :** `CLAUDE.md` § 8 ; en-têtes de toutes les fiches E00 → E18 ; E15 ; `equipe/guide-SR.md` § 5 ; `equipe/travail-en-equipe.md` § 8–9 ; `A-FAIRE` ; `01` § 2.

## D026 — Fichier maître propre aux SR : `infra/CLAUDE.md`
- **Date :** 05/10/2026
- **Décision :** les SR ont leur propre fichier maître `infra/CLAUDE.md` (périmètre, règles de l'infrastructure, contrat résumé, état des tâches I01 → I22, organisation du dossier, protocole « garde le contexte » avec `infra/JOURNAL.md`). Le `CLAUDE.md` racine renvoie vers lui et précise que ses sections 8, 9, 10 et 14 ne concernent que Hardy. Exception de périmètre : les SR peuvent créer `.github/workflows/deploiement*.yml` (déploiement automatique, I16), seul emplacement possible pour ce fichier.
- **Raison :** les SR peuvent travailler avec un assistant de code ; sans fichier propre, celui-ci lirait seulement le `CLAUDE.md` racine, écrit pour le développement de l'application, et pourrait sortir de `infra/` ou suivre les étapes E00 → E18.
- **Écarté :** un seul `CLAUDE.md` pour tous (trop long, consignes contradictoires) ; dépôt séparé pour l'infrastructure (contrat et code éloignés, D023).
- **Impact :** `CLAUDE.md` (en-tête, § 6, § 15) ; `07` ; `equipe/guide-SR.md`, `demarrage-SR.md`, `travail-en-equipe.md` ; `.github/pull_request_template.md` ; nouveaux `infra/CLAUDE.md`, `infra/JOURNAL.md`.

## D027 — Préparer le multi-région sans le construire
- **Date :** 05/10/2026
- **Décision :** les adresses et licences de toutes les sources de données vivent dans `config/sources.json` (schéma Zod dans `packages/commun`), jamais dans le code. Le multi-région complet (dossier de configuration par région, une instance par client) est **reporté** (`A-FAIRE`).
- **Raison :** l'intérêt commercial d'une vente à plusieurs régions n'est pas encore validé ; mettre les adresses en configuration ne coûte rien maintenant (elles doivent de toute façon être écrites quelque part) et réduit le futur passage au multi-région à environ 1 jour. Le reste est déjà paramétré : périmètre (`parametres.json`), couleurs (tokens), nom (`marque.ts`).
- **Écarté :** construire maintenant le multi-région (temps pris sur le P0 pour une idée non validée) ; une base partagée par plusieurs clients (multi-locataire : plus complexe et plus risqué qu'une instance par client).
- **Impact :** `CLAUDE.md` § 2 (règle 3), § 6, § 12 ; `01` § 6 (code commun), § 9 ; `05` § A.1 ; `02` § 1 ; `04` § 2 bis ; fiches E02, E03, E05, E06, E07 ; `A-FAIRE`.

## D028 — Node.js 24 au lieu de 22
- **Date :** 07/10/2026
- **Décision :** Node.js **24 LTS** partout : poste de Hardy, images Docker (`apps/web/Dockerfile`, `etl/Dockerfile`), CI. Version fixée à la racine par `.nvmrc` (`24`) et `engines.node` (`>=24`) dans `package.json` (créés en E00).
- **Raison :** Node 24 est la version LTS active (Node 22 est en maintenance) ; c'est déjà la version installée sur le poste de Hardy (WSL, partagé avec d'autres projets) ; Next.js 15 et les outils du projet la prennent en charge. Une seule version en local et dans Docker évite les écarts invisibles.
- **Écarté :** rester en Node 22 avec nvm (deux versions à gérer sur le même poste sans bénéfice).
- **Impact :** `CLAUDE.md` § 4 ; `01` ; `07` ; fiches E00, E02 ; `A-FAIRE` ; `infra/CLAUDE.md` (résumé du contrat).

## D029 — Versions de la stack fixées au démarrage du code
- **Date :** 09/10/2026
- **Décision :** **Next.js 16** (App Router) **sous réserve d'un essai de Serwist de 30 minutes en E00** : s'il échoue, Next.js 15 (dernière 15.5.x). **Zod 4**. **TypeScript fixé en 5.9.3**. **pnpm fixé en 11.24.0** (`packageManager`). ESLint 10 (configuration « flat »), Vitest 5, Drizzle ORM 0.45 (pas de version candidate 1.0).
- **Résultat de l'essai Serwist (09/10, ~5 min) : réussi, Next.js 16 retenu.** App minimale Next.js 16.4.0 + `@serwist/turbopack` 9.5.13 : construction de production avec Turbopack (`10 precache entries`), `/serwist/sw.js` servi (200, `Service-Worker-Allowed: /`) en production et avec `pnpm dev` ; vérifié par Hardy dans le navigateur : service worker activé, page affichée hors ligne (servie par le service worker). Architecture retenue pour E14 : route `app/serwist/[path]/route.ts` (`createSerwistRoute`), `withSerwist()` dans `next.config.ts`, `SerwistProvider` côté client, esbuild natif. pnpm 11 : les autorisations se déclarent dans `allowBuilds` (`pnpm-workspace.yaml`) ; esbuild autorisé, `@swc/core` refusable sans effet sur la construction.
- **Raison :** au 09/10/2026, Next.js 16 est la version maintenue (la 15 ne reçoit plus que des correctifs) ; Serwist, nécessaire à la PWA (E14), dépend de l'outil de construction, d'où l'essai avant de s'engager. Zod 4 est la version actuelle. TypeScript 7 est sorti mais typescript-eslint exige TypeScript < 6.1 : sans version fixée, une installation casserait le lint. pnpm ≥ 10 bloque par défaut les scripts d'installation des dépendances : chaque autorisation est listée dans `pnpm-workspace.yaml`.
- **Écarté :** Next.js 15 par défaut (version en fin de vie pour un projet livré en décembre) ; Zod 3 ; TypeScript « dernière version ».
- **Impact :** `CLAUDE.md` § 4 ; `01` § 8 ; fiche E00 ; E14.
- **Modifie :** D004 (versions).

## D030 — Port de la base côté hôte réglable (développement local)
- **Date :** 09/10/2026
- **Décision :** le port **côté hôte** du service `db` est lu dans la variable `BDD_PORT_HOTE` (défaut `5432`) : `127.0.0.1:${BDD_PORT_HOTE}:5432`. Le conteneur écoute toujours sur 5432 ; les autres conteneurs utilisent `db:5432`. Les adresses de `.env.example` sont celles du poste (`localhost:<BDD_PORT_HOTE>`), utilisées par `pnpm dev`, `pnpm etl` et les migrations lancées sur la machine.
- **Raison :** un autre projet (Lexio) occupe déjà le port 5432 sur le poste de Hardy, qui utilisera 5433.
- **Écarté :** changer le port à l'intérieur du conteneur (touche toutes les adresses internes et la production) ; arrêter l'autre projet à chaque session.
- **Impact :** `07` § 3, § 4 (local uniquement) ; `.env.example` ; E01.

## D031 — Ajustements des conventions avant le code
- **Date :** 09/10/2026
- **Décision :**
  1. **`server-only`** : obligatoire dans `server/`, `lib/db/`, `lib/external/`, **sauf** `lib/db/schema.ts` et `lib/db/types-postgis.ts`, lus aussi par drizzle-kit hors de Next.js. Dans Vitest, `server-only` est remplacé par un module vide (alias).
  2. **`export default`** : autorisé dans les fichiers imposés par Next.js **et** dans les fichiers de configuration des outils (`next.config`, `postcss.config`, `eslint.config`, `prettier.config`, `vitest.config`, `drizzle.config`, `playwright.config`).
  3. **Horloge** : deux fonctions seulement lisent l'horloge, toutes deux dans `@tourisme/commun` : `dateDuJour()` et `maintenantParis()` (date du jour + heure actuelle en secondes depuis minuit, à Paris). Elles acceptent un instant en paramètre pour les tests.
  4. **Rôles de la base** : `etl_ecriture` et `app_lecture` sont créés **avec leur mot de passe par un script** (lisant `MDP_APP_LECTURE`, `MDP_ETL_ECRITURE`), lancé par `pnpm db:migrer` avant les migrations ; les migrations ne contiennent que les droits (`GRANT`, `ALTER DEFAULT PRIVILEGES`), jamais de mot de passe.
  5. **Journal** : un seul module de journal JSON, dans `@tourisme/commun` ; `apps/web/src/lib/journal.ts` le réexporte, l'ETL l'importe.
  6. **URL de l'application** : `config/marque.ts` ne contient plus d'URL. `URL_APP` est lue uniquement côté serveur (`lib/env.ts` : métadonnées, manifest) ; le bouton « Partager » utilise l'adresse de la page affichée.
  7. **Valeurs `null` de `parametres.json`** : un facteur CO₂ à `null` (pas encore relevé) est toujours accepté, et `/api/impact` renvoie alors `co2Kg.train: null` pour ce type de train ; un prix au kilomètre à `null` n'est accepté que tant que `prix.aCalibrer` est vrai.
- **Raison :** écarts relevés par l'audit du 09/10 : `server-only` lève une erreur hors de Next.js ; les fichiers de configuration exigent un export par défaut ; `/api/trains` et le temps réel ont besoin de l'heure, pas seulement de la date ; une migration SQL ne lit pas les variables d'environnement ; une variable `NEXT_PUBLIC_*` serait figée dans l'image Docker alors que l'URL change entre le local et la production ; les facteurs CO₂ manquants n'ont aucun lien avec le calibrage du prix.
- **Écarté :** mots de passe écrits dans une migration ; heure lue directement dans les routes ; deux modules de journal.
- **Impact :** `CLAUDE.md` § 1 ; `01` § 3 ; `03` § 4 ; `04` § 2 ; `05` § 3.10 ; `08` § 1, § 5, § 6 ; `GLOSSAIRE` ; fiches E00, E01.

## D032 — Backlog produit et lien fonctionnalités ↔ tickets
- **Date :** 11/10/2026
- **Décision :** `docs/BACKLOG.md` devient le document de référence pour les *user stories*, l'estimation (MoSCoW, points), les critères d'acceptation par fonctionnalité, le lien fonctionnalités ↔ tâches et la planification par sprint. `00-vision.md` § 6 reste la référence pour la liste et les priorités ; sa colonne « Étape » reprend la colonne « Tâches » du backlog. Chaque ticket GitHub (E00 → E18, I01 → I22) se termine par une ligne « Fonctionnalités : … » reprise de BACKLOG § 5. Le backlog est mis à jour au « garde le contexte » qui termine une étape. Les requêtes de référence de `03` § 5 sont exécutées sur les vraies données dès l'étape qui les charge (E02, E03, E04), temps mesuré. Les pull requests ferment leur ticket par `Closes #`.
- **Raison :** suivi par le tuteur et point d'équipe du lundi ; une seule correspondance tâches ↔ fonctionnalités au lieu de deux colonnes divergentes ; le risque « interroger la base » est vérifié au plus tôt, et non découvert en E08.
- **Écarté :** décrire les fonctionnalités uniquement dans GitHub Projects (pas versionné, pas lisible hors GitHub) ; recopier le backlog dans `00` § 6.
- **Impact :** `CLAUDE.md` § 6, § 7, § 14 ; `00` § 6 ; fiches E02, E03, E04 ; `.github/pull_request_template.md` ; `equipe/demarrage-SR.md` § 5, § 6 ; descriptions des 41 tickets.

## D033 — Mise en place de la base (E01) : geography, scripts lancés par Node, pilote unique
- **Date :** 11/10/2026
- **Décision :**
  1. **Type `geography` :** `customType` `geographyPoint` (lu en `{ lon, lat }` depuis le format EWKB). drizzle-kit 0.31 met tout type absent de sa liste interne entre guillemets (`"geography(Point, 4326)"`, refusé par PostgreSQL) : `pnpm db:generer` lance drizzle-kit puis retire ces guillemets dans `db/migrations/*.sql`, et échoue s'il en reste.
  2. **Migrations personnalisées :** `0000_extensions` (`IF NOT EXISTS` : l'image PostGIS crée déjà `postgis` dans la base principale) et `0002_droits` (`GRANT`, droits sur les séquences, `TEMPORARY` sur `current_database()`, `ALTER DEFAULT PRIVILEGES` pour les tables futures). Index GIST, GIN trigramme et CHECK : générés par Drizzle.
  3. **Scripts de base dans `apps/web/scripts/`**, exécutés par `node` (Node 24 retire nativement les types TypeScript, sans `tsx`) : `generer`, `migrer`, `reinitialiser`, `preparer-base-test`. Dans l'image web : `node scripts/migrer.ts` (au lieu de `.mjs` dans `07`).
  4. **`@tourisme/commun` importe ses fichiers avec l'extension `.ts`** (`allowImportingTsExtensions` dans `tsconfig.base.json`) : Node peut le lire directement, donc les scripts utilisent le journal commun.
  5. **Pilote `pg` (node-postgres)** dans l'application comme dans l'ETL : un seul pilote à connaître.
  6. **Base de test `<base>_test`** sur le même serveur, recréée à chaque `pnpm test:integration` ; ses adresses sont déduites des `BDD_URL_*` : aucune nouvelle variable.
  7. **Contrôle de cohérence des mots de passe :** les scripts refusent de démarrer si une adresse `BDD_URL_*` contient un mot de passe différent de sa variable (`POSTGRES_PASSWORD`, `MDP_*`), en nommant les variables et jamais les valeurs.
- **Raison :** essai sur PostGIS 16-3.4 (11/10) : le SQL généré tel quel ne s'applique pas. Le contrat `07` impose une commande de migration exécutable dans l'image web sans outil de développement. Un `.env` incohérent produisait seulement « password authentication failed », sans dire quoi corriger.
- **Écarté :** corriger chaque migration à la main (oubli assuré) ; domaine SQL autour de `geography` (plus caché, efficacité des index « au plus près » à revérifier) ; `postgres.js` dans l'application (deuxième pilote) ; une variable `BDD_URL_TEST` (une de plus à maintenir).
- **Impact :** `CLAUDE.md` § 4, § 6, § 16 ; `01` § 8 ; `03` § 1, § 6 ; `07` § 1, § 4 ; `08` § 8 ; `GLOSSAIRE` ; fiches E01, E16.

---

## Modèle pour une nouvelle décision

```
## Dxxx — Titre court
- **Date :** JJ/MM/AAAA
- **En clair :** une phrase sans jargon, à pouvoir dire devant le jury
- **Décision :**
- **Raison :**
- **Écarté :**
- **Impact :** documents et code touchés
- **Remplace :** Dyyy (si applicable)
```

## D034 — Gares : tous les codes UIC, nom de commune par le COG INSEE, mise à jour par `uic`
- **Date :** 19/10/2026
- **Point 2 remplacé par D038** (le COG remplit la table `commune`, plus `gare.commune`). **Point 3 précisé par D039** (gare reconnue par un code UIC commun, plus par le seul `uic`).
- **Décision :**
  1. **Colonne `gare.codes_uic` (char(8)[])** : tous les codes UIC du fichier ; `uic` reste le premier code et la clé de rapprochement des chargements.
  2. **Nouvelle source `communes`** (Code officiel géographique INSEE, Licence Ouverte) pour remplir `gare.commune` à partir du code INSEE.
  3. **Gares mises à jour par `uic`** (insertion ou mise à jour), jamais supprimées puis réinsérées ; une gare disparue n'est supprimée que si rien ne la référence.
  4. **Toutes les gares de France** sont chargées ; la région n'est qu'un filtre (`dans_region`).
  5. **Seuils et emprise des contrôles dans `parametres.json`** (`controles.garesFranceMin`, `controles.garesRegionMin`, `region.emprise`).
  6. **`config/sources.json` porte un champ `verifie`** : `false` tant que l'adresse et la licence n'ont pas été vérifiées sur la vraie source à son étape.
- **Raison :** audit du fichier réel (19/10). 11 gares ont plusieurs codes, et pour Paris Montparnasse le code principal est le dernier : garder seulement le premier ferait échouer le rapprochement des horaires (E03). Le fichier ne donne que le code de la commune, alors que `/api/gares` et le repli hors ligne (recherche de ville, « Autour de <commune> ») ont besoin du nom. Les tables d'horaires, de lieux et de mobilités référenceront `gare.id` : une suppression complète échouerait dès E03. Les destinations hors région (Paris, Lyon) doivent exister comme gares d'arrivée.
- **Écarté :** garder le seul premier code (rapprochement par distance seulement, risque d'erreur dans les grandes gares) ; `commune` laissée vide (repli hors ligne cassé) ; déduire la commune du nom de la gare (faux pour les gares TGV) ; gares de la région seulement (destinations hors région perdues, aucun gain : 2 792 lignes).
- **Impact :** `02` § 1, § 2.1, § 2.1 bis ; `03` § 3.1 (migration à faire en E02) ; `04` § 2, § 4.1 ; fiche E02 ; `A-FAIRE` § 2 bis.

## D035 — Socle du traitement des données (E02)
- **Date :** 22/10/2026
- **Décision :**
  1. **Un déroulé commun à toutes les sources** : `obtenirFichier` (téléchargement en flux vers un fichier `.partiel` renommé à la fin, SHA-256 au passage, `--hors-ligne`) → `charger` (CSV lu en flux et validé par Zod, `COPY` en table temporaire, contrôles, **fusion propre à chaque source**, empreinte enregistrée, le tout dans une transaction) → `executerSource` (ligne `execution_etl` écrite **hors** de la transaction, rapport Markdown, erreur relancée pour le code retour).
  2. **La fusion est fournie par la source** : suppression puis insertion pour la plupart, mise à jour par `uic` pour les gares (D034).
  3. **Durée d'une exécution mesurée par la base** (`clock_timestamp()`), date du rapport par `maintenantParis()` : aucune autre lecture de l'horloge (CLAUDE.md § 3).
  4. **Gares `IGNORE` seulement si les deux fichiers** (gares et COG) sont inchangés ; l'empreinte du COG est enregistrée dans la même transaction.
  5. **Contrôle bloquant « UIC principal en double »** en plus des trois de `04` § 4.1.
  6. **`DOSSIER_DONNEES` relatif lu depuis la racine du dépôt** (`pnpm --filter` lance le traitement depuis `etl/`) ; absolu (`/data` dans Docker) inchangé.
  7. **`.dockerignore` à la racine** : `.env`, `node_modules`, `data/`, `.git`, documentation et tests exclus du contexte de construction ; image `etl` lancée par `tsx` directement (pas `pnpm start`, qui ajouterait une ligne non JSON à la sortie), utilisateur `node`.
- **Raison :** un téléchargement interrompu ne doit jamais écraser le fichier que `--hors-ligne` réutilisera le jour de la soutenance ; un ECHEC doit rester visible après l'annulation de la transaction ; une source dont seul le fichier annexe change (nouveau millésime du COG) doit être retraitée ; sans `.dockerignore`, `.env` (mots de passe) partait dans le contexte de construction.
- **Écarté :** tout charger en mémoire (inutile pour les gares, impossible pour les horaires en E03) ; journal dans la transaction (un échec effacerait sa propre trace) ; durée par `Date.now()` (lecture de l'horloge hors des deux fonctions autorisées).
- **Impact :** `04` § 4.1 ; `07` § 1, § 3 ; `CLAUDE.md` § 16 ; fiche E02.

## D036 — Horaires GTFS SNCF : type de train par le `stop_id`, cars exclus, montée et descente
- **Date :** 22/10/2026
- **Décision :**
  1. **Source :** « Réseau SNCF TGV, Intercités et TER » (transport.data.gouv.fr), licence ODbL.
  2. **Type de train lu dans le mode du `stop_id`** (`StopPoint:OCE<mode>-<UIC>`) : TER (`Train TER`, `TramTrain`), TGV (`TGV INOUI`, `OUIGO`, `Lyria`, `ICE`), INTERCITES (`INTERCITES`, `INTERCITES de nuit`), AUTRE (tout autre mode, compté dans le rapport).
  3. **Cars et navettes exclus** (`Car TER`, `Car à réservation`, `Navette`), comptés dans le rapport.
  4. **`calendar.txt` pris en charge** bien qu'absent du fichier actuel.
  5. **Aucun rattrapage par distance** : un arrêt dont l'UIC n'est pas dans `gare.codes_uic` est ignoré et compté ; le seuil de 300 m disparaît.
  6. **`passage.montee_interdite` et `passage.descente_interdite`** (migration) ; les trains directs A → B exigent montée possible en A et descente possible en B.
  7. **Corbigny et Flez-Cuzy - Tannay** (cars seulement jusqu'au 26/12) restent sans train et sont nommées dans le rapport.
- **Raison :** audit du 22/10. `route_type` et l'agence classent des cars comme des trains, alors que le mode du `stop_id` est fiable (un seul par trajet). La promesse est « y aller en train ». Les seuls arrêts non rapprochés sont des gares étrangères à plus de 5 km de toute gare française : le rattrapage n'aurait rien apporté et pouvait rattacher une mauvaise gare. ~3 100 arrêts intermédiaires interdisent la montée ou la descente : sans ces colonnes, E04 proposerait des trajets impossibles.
- **Écarté :** type par `route_type` ou par l'agence (faux) ; cars classés AUTRE (présentés comme des trains) ; filtrer montée/descente au chargement en supprimant les passages (l'arrêt existe : un train peut y prendre des voyageurs sans en laisser).
- **Impact :** `02` § 2.2 ; `03` § 3.3, § 5 ; `04` § 4.2, § 4.3 ; `GLOSSAIRE` ; `A-FAIRE` § 2 bis ; `config/sources.json` ; fiches E03, E04.

## D037 — Chargement du GTFS (E03) : IGNORE du jour, règle en un seul fichier, GTFS miniature en dossier
- **Date :** 22/10/2026
- **Décision :**
  1. **`gtfs_sncf` est `IGNORE` seulement si le fichier est inchangé ET déjà chargé le jour même** (date à Paris de `source_donnees.date_telechargement`) ; sinon rechargé (~26 s).
  2. **Règle du type de train dans `etl/src/regles/types-train.ts`**, seul endroit où elle est écrite ; le SQL la reçoit en paramètres.
  3. **Le chargement reçoit une fonction « ouvre tel fichier »** : ZIP en production (`yauzl`), dossier en clair dans les tests (`etl/tests/donnees/gtfs_mini/`) ; lecture du ZIP testée sur un petit `mini.zip` versionné. Aucune nouvelle dépendance.
  4. **Fichiers SQL découpés en sections `-- @nom`**, paramètres `:nom` (comme `03` § 5), transformés en `$1`, `$2`… ; fonctions pures testées (`transformations/sql.ts`).
  5. **Colonnes GTFS lues par leur nom dans l'en-tête** (l'ordre peut changer), colonnes facultatives du standard créées vides si absentes.
  6. **Seuil `controles.rapprochementGtfsMinPct` (90)** dans `parametres.json` (règle 3).
- **Raison :** la fenêtre de 60 jours avance chaque jour : un fichier inchangé chargé la veille laisserait un jour manquant en fin de fenêtre. Un GTFS de test lisible se relit et se corrige sans outil. Un seuil métier n'a pas sa place dans le code.
- **Écarté :** `IGNORE` sur la seule empreinte (fenêtre figée) ; charger tout le fichier jusqu'au 31/03 sans fenêtre (contraire à `fenetreJoursHoraires`) ; dépendance `yazl` pour fabriquer des ZIP de test.
- **Impact :** `04` § 1, § 2, § 4.2 ; fiche E03.

## D038 — Table `commune` : le nom et le département quittent `gare`
- **Date :** 23/10/2026
- **Remplace :** D034, point 2 (nom de commune recopié dans `gare.commune`).
- **Décision :**
  1. **Table `commune`** (`code_insee` clé, `nom`, `departement`), remplie par une commande à part, **`pnpm etl communes`**, lancée avant `gares` ; une ligne par code du COG, arrondissements et communes déléguées compris (nom et département de la commune de rattachement). Mise à jour par `code_insee`, jamais de suppression d'une commune référencée.
  2. **`gare.code_insee` devient une clé étrangère vers `commune`** (indexée) ; `gare.commune` et `gare.departement` sont supprimés, on les lit par jointure.
  3. **Code de gare absent du COG** (8 gares, toutes hors région, communes fusionnées) : `gare.code_insee` vide, gare listée dans le rapport ; une gare **de la région** sans commune est un contrôle bloquant.
  4. **`dans_region` reste dans `gare`**, calculé au chargement : c'est un réglage du projet (région pilote de `parametres.json`), pas une propriété de la commune.
  5. **`lieu` n'est pas touché maintenant** : le lien vers `commune` sera décidé à l'audit de E05, selon que DATAtourisme et OSM donnent ou non le code INSEE.
  6. **Migration `0005_table_commune` complétée à la main** : communes des gares recopiées avant la clé étrangère, empreinte de `communes` oubliée pour forcer le premier chargement.
  7. **Seuil `controles.communesFranceMin` (34 000)** dans `parametres.json`.
- **Raison :** remarque du professeur sur le schéma (normalisation). Le nom et le département décrivent la commune, pas la gare : recopiés dans `gare` puis `lieu`, ils seraient répétés et pourraient diverger entre deux chargements. Une table à part les stocke une fois et accueille les futures informations sur les communes (fréquentation, `03` § 7). Fait avant E04, tant que `lieu` est vide.
- **Écarté :** garder les copies dans `gare` (redondance) ; mettre `dans_region` dans `commune` (mélange donnée officielle et réglage du projet, et perdu pour les 8 gares sans commune) ; lire le COG dans `gares` comme avant (deux sources dans une commande, `IGNORE` sur deux empreintes) ; table `departement` en plus (aucun besoin aujourd'hui).
- **Impact :** `03` § 2, § 3.1, § 3.1 bis, § 3.6, § 7 ; `02` § 2.1 bis ; `04` § 2, § 3, § 4.0, § 4.1 ; `GLOSSAIRE` ; fiche E02 ; `CLAUDE.md` § 16 ; `A-FAIRE` § 1.

## D039 — Gares reconnues par un code UIC commun, pas par le seul code principal
- **Date :** 23/10/2026
- **Précise :** D034, point 3 (mise à jour « par `uic` »).
- **Décision :**
  1. **Au chargement, une ligne du fichier met à jour la gare qui partage au moins un code UIC avec elle** (`codes_uic && …`, index GIN) ; `uic` (premier code) est recopié du fichier et peut donc changer. Aucun code commun → nouvelle gare.
  2. **Deux contrôles bloquants remplacent « UIC principal en double »** : aucun code dans plusieurs lignes du fichier ; aucune ligne du fichier correspondant à plusieurs gares en base.
  3. **Un doublon déjà en base se fusionne à la main**, jamais automatiquement : le contrôle bloque et le rapport le signale.
- **Raison :** le fichier SNCF du 23/10 a inversé les codes de Paris Gare de Lyon (`87686030;87686006`). Reconnue par son seul premier code, la gare a été recréée (id 27041) à côté de l'ancienne (id 1913, gardée car 530 passages la référencent), avec les mêmes codes. Au rechargement suivant, le GTFS aurait réparti ses trains entre les deux gares (chaque code vers la gare dont il est le code principal), et E04 aurait calculé des liaisons fausses. Les contrôles d'alors ne voyaient rien.
- **Écarté :** garder `uic` comme clé en le choisissant de façon stable (plus petit code) : le fichier peut aussi ajouter ou retirer un code ; fusionner automatiquement les doublons (déplacer les passages, lieux et mobilités) : rare, risqué, et mieux vu par un humain ; une contrainte d'exclusion en base sur les tableaux : extension supplémentaire pour un cas que les contrôles couvrent.
- **Impact :** `03` § 3.1 ; `04` § 4.1 ; fiche E02. Base locale : doublon 27041 supprimé (aucune référence), gare 1913 passée au code principal `87686030`.

## D040 — Liaisons directes : deux sens, faisable dans la journée, trains en jumelage
- **Date :** 01/11/2026
- **Décision :**
  1. **Liaisons calculées dans les deux sens** : une paire (gare A, gare B) est gardée si A **ou** B est dans la région. Dijon → Lyon et Lyon → Dijon existent tous les deux, ce qui donne les retours depuis une destination hors région.
  2. **`liaison_directe.premiere_arrivee_s`** (arrivée la plus tôt à la gare B ce jour-là) et **`liaison_directe.faisable_journee`** (booléen, non nul) calculé par l'ETL : première arrivée ≤ `journee.arriveeMaxAller` **et** dernier retour ≥ première arrivée + `journee.dureeVisiteMin`. Aucun retour → faux.
  3. **Le dernier retour n'est pas stocké** : c'est le `dernier_depart_s` de la liaison inverse (B → A, même date), lu par jointure sur la clé. Le stocker en plus en ferait une copie.
  4. **Trains en jumelage comptés une fois** : `nb_trains` compte les couples distincts (heure de départ, heure d'arrivée) d'une paire de gares, pas les trajets. `/api/trains` regroupe ces trajets en un train portant `numeros: string[]`, affiché « TGV 12177 / 5537 ».
  5. **`/api/destinations`** (E08) : `prochainDepart` calculé à la demande, en **une seule requête groupée** pour toutes les destinations (jamais un appel par carte) ; `dernierRetour` lu par la jointure du point 3 ; `faisableJournee` devient P0 et n'est plus jamais nul.
  6. **`gare.dans_region` reste dans `gare`** (D038, point 4) : valeur calculée assumée, utilisée par presque toutes les requêtes. Un contrôle bloquant du chargement des gares vérifie qu'elle correspond au département de la commune.
- **Raison :** l'interface (`06` § 3.4) affiche dernier retour, prochain train et « Faisable dans la journée » sur chaque carte de destination, que `/api/destinations` ne pouvait pas fournir. Fait avant la création de `liaison_directe` : le coût est faible (≈ 1 jour, choix A de Hardy). Jumelage relevé en E03 (139 départs en double le 26/10 ; 12 314 couples gare, date, heures en double au 01/11) : sans regroupement, un même train serait compté et affiché deux fois. `dans_region` : discutée après la remarque du professeur sur la normalisation (dépendance transitive gare → commune → département → région). La supprimer obligerait chaque requête à joindre `commune` et à recevoir la liste des départements en paramètre ; le contrôle garantit qu'elle ne diverge pas.
- **Écarté :** choix B (dernier retour seul, reste reporté) et C (retirer ces informations de la carte) ; `dernier_retour_s` stocké (copie de la liaison inverse) ; « prochain train » précalculé (dépend de l'heure) ou demandé carte par carte (60 requêtes) ; compter les trajets (`COUNT(DISTINCT trajet_id)`) ; supprimer `dans_region` et la calculer par jointure (≈ 2 à 3 h, un paramètre à ne pas oublier dans chaque requête, aucun effet visible).
- **Impact :** `01` § 5 ; `03` § 2, § 3.1, § 3.5, § 5 ; `04` § 4.1, § 4.3, § 6 ; `05` § 3.4, § 3.8 ; `GLOSSAIRE` ; fiche E04 ; `CLAUDE.md` § 16 ; `A-FAIRE` § 1. Migrations `0006_liaison_directe`, `0007_liaison_directe_index_arrivee` (index par gare d'arrivée : chargement des gares à 60 s sans lui).

## D041 — Lieux (E05) : Overpass seul, commune par contour, événements écartés
- **Date :** 01/11/2026
- **En clair :** on prend les lieux OpenStreetMap avec un seul outil (Overpass), on retrouve la commune de chaque lieu en regardant dans quel contour de commune il tombe, et on garde les lieux qu'on peut visiter, pas les événements datés.
- **Décision :**
  1. **OpenStreetMap par Overpass uniquement**, pour toutes les familles de lieux. Les requêtes sont **construites à partir des règles OSM de `categories.csv`** (une seule liste de tags), **une petite requête par règle** : une seule grosse requête dépassait le délai du serveur (306 s) le 01/11.
  2. **Contours des communes de la région** (geo.api.gouv.fr, nouvelle source `contours`), rattachés à la table **`commune`** (une colonne de contour, vide hors région), **pas à `lieu`**. La commune d'un lieu = le contour qui contient son point, quelle que soit la source. `lieu.commune` (texte) est supprimée, et `lieu.code_insee` devient une clé vers `commune`. Les lieux dont le point tombe hors des contours de la région sont écartés.
  3. **Événements DATAtourisme écartés en v1** (3 826 lignes datées), ainsi que les hébergements, la restauration et les commerces. Les circuits ne sont écartés que s'ils n'ont aucune autre catégorie de lieu.
  4. **Lieux culturels et festivals (P1) reportés** après le P0.
  5. **Photos en v1** : tags OSM (`image`, `wikimedia_commons`) quand ils existent, sinon une illustration par catégorie (E10–E12). Le flux complet DATAtourisme sera évalué plus tard, sans bloquer E05.
  6. **Patrimoine OSM** : seulement les éléments **nommés** qui sont un vrai lieu (château, ruines, site archéologique…), un Monument historique (`ref:mhs`) ou qui ont un lien Wikipédia.
  7. **Plans d'eau** : seulement ceux qui ont un signe de sortie (Wikipédia ou Wikidata, étiquette tourisme ou loisirs, baignade), 111 sur 3 035 au 01/11, dont le lac des Settons.
  8. **Mise en œuvre** : `lieu` mis à jour par (`source`, `id_source`) puis lieux disparus supprimés (l'`id` reste stable pour les futurs liens et favoris) ; empreinte = fichier + règles (une règle modifiée reclasse la source) ; un identifiant déjà lu dans le fichier est ignoré (même lieu publié par deux diffuseurs) ; Overpass saturé → jusqu'à 6 tentatives en doublant l'attente ; `doublon_de` remis à nul si le lieu visé disparaît.
  9. **Priorités des règles** : 10 exclusion forte, 15 lieu phare, 20 classement précis, 45–50 classement large, 150–200 règles OSM larges, 900 exclusion faible (`04` § 4.5) ; colonne `condition` ajoutée à `categorie_regle`.
  10. **Usage poli d'Overpass** : `osm` une fois par semaine au plus (jamais dans un chargement de chaque nuit), fichier `overpass.json` gardé entre-temps et relu par `--hors-ligne` ; requêtes envoyées une à une, jamais en parallèle ; en-tête `User-Agent` avec le nom du projet et l'adresse du dépôt, comme le demandent ses règles d'usage.
- **Raison :** l'audit du 01/11 montre que GéoDataMine ne couvre que 2 des 5 familles (aires de jeux, patrimoine) : il aurait fallu deux programmes et deux formats pour une même source. La commune arrive sous trois formes (code INSEE chez GéoDataMine, « code postal#nom » chez DATAtourisme, rien chez Overpass) ; le croisement code postal + nom laisse 8,4 % de DATAtourisme ambigu ou introuvable (communes déléguées, fusionnées, code postal d'un autre département). Le contour décrit la **commune**, pas le lieu : rattaché à `commune`, il sert une seule fois à tous ceux qui en ont besoin (lieux, plus tard gares ou arrêts), sans copie dans chaque lieu ; une table séparée, liée une à une, n'apporterait qu'une jointure de plus pour une seule colonne. Il donne aussi le filtre « dans la région » exact.
- **Écarté :** fichier régional Geofabrik (`.pbf`) en secours d'Overpass : nouvelle dépendance et deuxième programme pour une même source, pour un risque déjà couvert par le fichier gardé et `--hors-ligne` ; à reconsidérer seulement si Overpass reste inutilisable plusieurs semaines ; GéoDataMine + Overpass (deux adaptateurs) ; code postal + nom de commune (incomplet, ajoutait une colonne « commune parente » à `commune`) ; contour stocké dans `lieu` (copie de la commune) ou dans une table `commune_contour` à part ; garder tous les plans d'eau nommés (surtout des étangs) ou tous les écarter (perdre le lac des Settons) ; garder les événements (datés, ce sont des sorties ponctuelles, pas des lieux).
- **Impact :** `02` § 1, § 2.1 bis, § 2.3, § 2.4 ; `03` § 3.1 bis, § 3.6 ; `04` § 4.4, § 4.5 ; `GLOSSAIRE` ; `config/sources.json` ; `config/parametres.json` (longueur de description) ; fiche E05 ; `CLAUDE.md` § 16 ; `A-FAIRE`.

## D042 — Règles de catégories relues : attractions sans règle, compléments de destination écartés
- **Date :** 02/11/2026
- **En clair :** on ne classe pas un lieu juste parce qu'OpenStreetMap le dit « attraction », car cette étiquette ne trie rien ; et les cinémas, bibliothèques, aires de pique-nique ou caves ne sont pas des buts de sortie : ils serviront plus tard de compléments autour d'une destination.
- **Décision :**
  1. **`tourism=attraction` reste sans règle.** Sur les 241 éléments de l'extraction du 01/11, une règle « patrimoine, attraction » (priorité 50, condition `notable`) aurait : renommé **102 Monuments historiques** en « attraction » (sous-catégorie moins précise : Couvent des Ursulines, Viaduc de Fin, Église Saint-Georges) ; fait passer **3 plans d'eau** en patrimoine ; réintégré **5 éléments de petit patrimoine** écartés exprès (Statue Vierge Marie, Notre-Dame de Faucogney). La condition `notable` ne filtre rien ici : l'étiquette `tourism` est elle-même un signe de sortie. Presque tous ces éléments sont déjà gardés par une autre règle (château, abbaye, Monument historique…).
  2. **Éléments naturels et lavoirs : condition `notable`** (nom + Wikipédia/Wikidata, Monument historique, `tourism` ou `leisure`) : grottes, sommets, sources, observatoires d'oiseaux, canaux, barrages, lavoirs. Sans elle, la prochaine extraction ramènerait chaque grotte ou source nommée de la région. Effet au 02/11 (reclassement, aucun lieu en plus) : 32 grottes, 24 lavoirs, 9 sommets, 2 baignades, 2 observatoires, 1 canal, 1 barrage, 1 port de plaisance, 1 source.
  3. **Compléments de destination écartés des destinations** : OSM aire de pique-nique, cave, cinéma, pêche, écluse, bibliothèque (exclusion faible, 900) ; DATAtourisme **cinémas (59) et bibliothèques (156)** retirés (4 256 → 4 045 lieux ; 3 deviennent « théâtre », 1 « aire de jeux »). Pour DATAtourisme, **nouvelle priorité 40** : toutes les bibliothèques portent aussi `CulturalSite` (50) et resteraient sinon « site culturel » ; un théâtre ou un musée (20) l'emporte toujours. Leur réutilisation comme compléments est dans `A-FAIRE` § 3.
  4. Les autres valeurs non classées (lieux de culte, fontaines, bâtiments publics, petit patrimoine, étiquettes vagues) : **exclusion faible** (900), une vraie catégorie l'emporte (une église Monument historique reste gardée).
- **Raison :** relecture par Hardy des 59 valeurs non classées (`04` § 4.5) ; Explorer ne doit montrer que des buts de sortie, au même niveau.
- **Écarté :** règle « attraction » (chiffres du point 1) ; exclusion faible pour les bibliothèques DATAtourisme (restées « site culturel ») ; exclusion forte (10) pour les cinémas (un cinéma-théâtre serait perdu) ; 6ᵉ catégorie « complément » dans `lieu` (voir `A-FAIRE`).
- **Impact :** `etl/src/regles/categories.csv` ; `etl/tests/categories.test.ts` ; `04` § 4.5 ; `A-FAIRE` § 3.

## D043 — Rattachements (E06) : doublons en deux paliers, sites, lieux en longueur, rayon à pied
- **Date :** 02/11/2026
- **En clair :** un même lieu publié par DATAtourisme et OpenStreetMap n'apparaît qu'une fois ; 29 grottes voisines deviennent un seul site ; un canal est rattaché à chaque gare proche de son tracé ; et « à pied d'une gare » veut dire au plus 1,5 km de marche, pas 1,5 km à vol d'oiseau.
- **Décision :**
  1. **Doublons en deux paliers**, noms comparés sans accents ni ponctuation (extension `unaccent`, migration `0009`) : moins de 75 m et similarité ≥ 0,6 ; ou moins de 300 m, similarité ≥ 0,8, même catégorie et nom non générique. Paires entre 0,5 et 0,6 à moins de 75 m : rapport à relire, pas de fusion. DATAtourisme gardé, OSM marqué doublon (complète photo, site, horaires).
  2. **Sites** : liste fermée de sous-catégories avec leur distance (`regroupementSites` : grotte 500 m, site archéologique 300 m, aire de jeux 50 m) ; nouvelle colonne **`lieu.site_de`** vers un représentant (source prioritaire, puis le plus proche du centre). Les membres d'un site sont ignorés comme les doublons (Explorer, `lieu_gare`, `gare_stats`).
  3. **Lieux en longueur** : colonne **`lieu.trace`** ; tags de `lieux.enLongueurOsm` (`waterway=canal`) demandés en lignes avec leur tracé ; tronçons de même nom à moins de 1 km réunis ; `lieu_gare` mesure la distance au point du tracé le plus proche, une ligne par gare.
  4. **`rayons.lieuxGareM` est une distance à pied** (vol d'oiseau × 1,3) : 1 500 m de marche, soit 20 min au plus.
  5. **Qualité Tourisme** : lu dans DATAtourisme (60 lieux) ; fichier séparé de 2024 non utilisé.
- **Raison :** audit E06 du 02/11. Doublons : 616 paires à moins de 75 m avec similarité ≥ 0,6 ; « Le Scènacle » / « Le Scénacle » reconnus seulement sans accents ; de vrais doublons jusqu'à 300 m (« Château de Vaux-sur-Poligny », 294 m ; « Parc de la Verrerie », 119 m). Sites : un regroupement par distance seule enchaîne les centres historiques (92 monuments à Dijon à 150 m, 26 à Besançon) ; la liste fermée donne Arcy-sur-Cure 29 → 1, Bibracte 17 → 1. Rayon : mesuré à vol d'oiseau, 810 liens dépassaient 1,5 km à pied (jusqu'à 1,95 km, 26 min) alors que l'interface affiche une distance à pied. Résultat au 02/11 : 760 doublons, 296 sites, 2 187 lieux à pied d'une gare (au lieu de 3 026), 175 gares de la région sur 196 avec au moins un lieu.
- **Écarté :** un seul palier à 75 m (perd les grands lieux) ; similarité sans `unaccent` ; regroupement de toutes les sous-catégories (centres-villes) ; réutiliser `doublon_de` pour les sites (un site n'est pas un doublon) ; canal représenté par son seul point (rattaché à aucune gare ou à une seule) ; rayon à vol d'oiseau ; fichier Qualité Tourisme 2024 (plus ancien, rapprochement par nom incertain).
- **Impact :** migration `0009_sites_traces_unaccent` ; `config/parametres.json` et son schéma ; `etl/src/transformations/rattachements.sql`, `chargement/rattachements.ts`, `sources/rattachements.ts`, `transformations/osm.ts`, `chargement/lieux.ts` ; tests ; `02` § 2.8 ; `03` § 3.6, § 3.8 ; `04` § 4.6 ; `GLOSSAIRE` ; fiche E06 ; `CLAUDE.md` § 16.

## D044 — Doublons : décisions manuelles, même source prudente ; Monuments historiques fermés au public écartés
- **Date :** 02/11/2026
- **En clair :** quand le calcul hésite sur deux lieux, c'est Hardy qui tranche dans un fichier relu à chaque chargement ; deux lieux d'une même source ne sont fusionnés seuls que s'ils portent exactement le même nom ; et une école ou un hôpital classés Monument historique ne sont pas proposés comme sortie.
- **Décision :**
  1. **`etl/src/regles/doublons_manuels.csv`** (versionné, comme `categories.csv`) : une ligne par paire, lieux repérés par **source + identifiant** (jamais par le nom : plusieurs « Église Saint-Pierre ») ; colonne `decision` : `oui` = fusion, `non` = jamais fusionnée (y compris une paire que le calcul fusionnerait), vide = ignorée. Les rapports `doublons_a_relire.csv` et `doublons_fusionnes.csv` ont les mêmes colonnes : une ligne se recopie telle quelle. Une paire décidée sort de la liste à relire.
  2. **Seuil inchangé** (0,6) : la zone 0,5–0,6 mêle vrais doublons (« Atelier Courbet » / « Atelier de Gustave Courbet ») et faux (« Escape game au Château de Rosières » / le château).
  3. **Même source** : fusion automatique seulement pour un nom comparable **identique**, non générique, à moins de 75 m (108 au 02/11 : « Château de Vallery » ×2, « Abbaye de Jully-les-Nonnains » ×2) ; nom seulement semblable : à relire (86 paires). Noms génériques (« Aire de jeux ») : laissés au regroupement en site.
  4. **Rapport des fusions** : seulement la paire retenue pour chaque doublon (avant : 780 lignes pour 760 doublons, 20 lieux OSM ayant deux candidats, ex. « Château de Drée » et « Parc du Château de Drée »).
  5. **Lieux fermés au public** : `amenity=school, college, university, music_school, social_facility, hospital`, `office=government` à la priorité **140**, avant `ref:mhs` (150) ; un classement précis l'emporte (château qui abrite une école). 32 Monuments historiques écartés (EHPAD, lycées, préfecture, CHS) ; fontaines, halles, maisons et hôtels particuliers gardés.
- **Raison :** relecture des rapports E06 par Hardy. Dans une même source, à moins de 75 m, les noms semblables sont surtout des parties d'un lieu (« Château de Ray-sur-Saône » / « Parc du château… », « Fanum I et II » / « Fanum III ») : 53 paires DATAtourisme et 165 OSM auraient été fusionnées à tort au seuil 0,6. Les exemples de Hardy (« Parc Buffon » / « Musée et Parc Buffon », 131 m) n'auraient de toute façon pas été attrapés : ils relèvent d'une décision manuelle. MH : 249 ont un usage non touristique dans OSM, très mélangé (Abbaye de Pontigny, Halles de Sens à garder) ; seuls les usages clairement fermés sont écartés.
- **Écarté :** baisser le seuil à 0,5 ; dédoublonnage approximatif dans une même source ; paires repérées par nom ; écarter tous les MH à usage non touristique (perd des visites réelles).
- **Impact :** `etl/src/regles/doublons_manuels.csv`, `chargement/decisions-doublons.ts`, `chargement/rattachements-rapports.ts`, `rattachements.sql`, `categories.csv` ; tests ; `04` § 4.5, § 4.6 ; `A-FAIRE`.

## D045 — Lieux écartés par leur nom (activités, objets, fermés) ; parc d'un château dans le site du château
- **Date :** 02/11/2026
- **En clair :** une visite guidée, un escape game ou un retable ne sont pas des lieux à part, et un musée « fermé temporairement » n'est pas proposé ; le parc d'un château est montré avec le château, pas comme une deuxième destination.
- **Décision :**
  1. **`etl/src/regles/noms_exclus.csv`** (`motif;raison`), versionné, appliqué aux deux sources après le classement ; motif comparé sans majuscules ni accents, par mots entiers, partout dans le nom, ou **en début de nom** s'il commence par `^`. Motifs : fermé temporairement / définitivement ; visite guidée, visite commentée, offre groupe, escape game, chasse au trésor, jeu de piste, `^location de`, `^application` ; `^retable`, `^retables`, `^orgue`, `^trésor de`, `^vitrail`, `^vitraux`, `^cloche`, `^tapisserie`, `^cadran solaire`, `^chaire`, `^gisant`, `^reliquaire`, `^stalles`. Liste des lieux écartés : `traite/rapports/lieux_exclus_par_nom_<source>.csv`, relue par Hardy.
  2. **Parc d'un château** : nom commençant par parc, jardin(s), potager, verger, roseraie ou domaine et contenant le nom **complet** d'un « Château de … » à moins de 500 m (`regroupementParcChateau`) → partie du site du château.
- **Raison :** relecture des doublons par Hardy. Les classes DATAtourisme ne reconnaissent pas les activités : exclure `Visit`, `Product`, `Practice` (simulation) ne retire aucun lieu, car elles portent aussi une classe précise (« site industriel », « base de loisirs »). Objets : les rattacher au monument le plus proche se trompe (« Retable de l'église de l'Assomption » → « Lavoir de Montot »). « Trésor » seul aurait écarté « Musée du Pays Châtillonnais – Trésor de Vix » : motif en début de nom. Résultat au 02/11, après relecture de la liste par Hardy (statues gardées : certaines sont de vrais buts de promenade, comme la Statue Quand-Même ou la Statue du Mont Ardoux ; `^retables` et `^application` ajoutés) : 72 lieux écartés (71 DATAtourisme : 58 activités dont 2 applications, 2 fermés, 11 objets ; 1 cadran solaire OSM), 26 parcs rattachés à leur château (de 0 à 355 m).
- **Écarté :** exclusion par classes DATAtourisme ; objets rattachés au monument le plus proche ; règle large « nom contenu dans un autre » (182 liens dont « Aire de jeux » dans « Aire de jeux de l'Égalité ») ; motif « trésor » partout dans le nom.
- **Impact :** `etl/src/regles/noms_exclus.csv`, `transformations/noms-exclus.ts`, `chargement/noms-exclus.ts`, `sources/lieux.ts` (empreinte), `rattachements.sql` ; `config/parametres.json` et son schéma ; tests ; `04` § 2, § 4.5, § 4.6 ; `A-FAIRE`.

## D046 — Transports sur place (E07) : réseaux retenus, cars Mobigo, une ligne par couple arrêt-gare, rayon à pied
- **Date :** 02/11/2026
- **En clair :** à l'arrivée en gare, l'application montre les bus, trams, cars régionaux et vélos à moins de 800 m de marche, en citant chaque réseau avec sa licence ; un réseau sans licence n'est pas utilisé.
- **Décision :**
  1. **Réseaux** (audit transport.data.gouv.fr du 02/11) : 13 réseaux urbains GTFS — DiviaMobilités (Dijon), Ginko (Besançon), Optymo (Belfort), évolitY (Montbéliard), Zoom (Chalon-sur-Saône), TréMA (Mâcon), Léo (Auxerre), Tanéo (Nevers), Grandole (Dole), Côte&Bus (Beaune), ECLA (Lons-le-Saunier), MonRéZO (Le Creusot – Montceau), moova (Vesoul) ; **Mobigo** (cars régionaux, 7 fichiers départementaux) ; **vélos en libre-service** GBFS VéloCité (Besançon) et Optymo (Belfort), avec leur adresse `station_status` (disponibilité en direct, P1). Écartés : « ça roule » (Autun, aucun arrêt près d'une gare) ; homonymes hors région.
  2. **Licence obligatoire** : chaque réseau a sa licence (relevée réseau par réseau : Licence Ouverte 2.0, ODbL, Licence Ouverte) dans `config/sources.json` et `source_donnees` ; un réseau sans licence n'est pas chargé.
  3. **Type `CAR`** pour Mobigo. En E03, les cars sont **exclus des trajets** parce que la promesse est d'y aller **en train** ; en E07, ils servent à **se déplacer sur place**, et sont souvent la seule solution autour d'une petite gare (plus de 60 gares desservies par Mobigo, contre une vingtaine par les réseaux urbains). Transport à la demande (`route_type` 715) exclu (D020).
  4. **Une ligne par couple (arrêt, gare)** dans le rayon, comme `lieu_gare`, au lieu de la seule gare la plus proche : un arrêt entre Dijon et Dijon Porte Neuve apparaît pour les deux gares.
  5. **Rayon `rayons.mobiliteM` = 800 m mesurés à pied** (vol d'oiseau × `marche.coefDetour`), comme les lieux (D043). Quais de même nom regroupés à moins de `mobilite.regroupementQuaisM` (100 m).
  6. **P1 reporté après le P0** : tracés des lignes de train et aménagements cyclables ; les **aménagements cyclables en tête des pistes après le P0**, le défi citant les voies vertes comme premier exemple de livrable.
- **Raison :** audit E07 ; jalons « données en base » (01/11) et « API complète » (08/11) dépassés.
- **Écarté :** un seul réseau par grande ville ; cars rangés en `AUTRE` (indistincts dans l'interface) ou non chargés (petites gares sans rien) ; gare la plus proche seule ; rayon à vol d'oiseau ; P1 en même temps que le P0.
- **Impact :** `config/sources.json` et son schéma, `config/parametres.json` (`mobilite.regroupementQuaisM`), migration (`mobilite_locale`), `etl/src/sources/transport-local.ts`, `02` § 2.5, `03` § 3.10, `04` § 4.7, fiche E07, `A-FAIRE`.

## D047 — Destinations par ville (E08) : gare en tête, aucune durée minimale, destinations sans lieu en fin de liste, limite à 150
- **Date :** 03/11/2026
- **En clair :** une ville atteinte par plusieurs gares (Paris, Lyon, Besançon…) n'apparaît qu'une fois dans la liste, avec la gare qui a le plus de trains en tête ; la fiche reste celle d'une gare, parce qu'on arrive à une gare précise et qu'on marche depuis elle.
- **Décision :**
  1. **Une carte par ville** (commune de rattachement de `gare.code_insee` : nom + département ; les arrondissements comptent comme « Paris »), **une fiche par gare** (`/api/destinations/[gareId]`). La carte affiche le nom de la gare sous celui de la ville ; les autres gares de la ville sont listées (`autresGares`).
  2. **Gare en tête** = celle qui a **le plus de trains** ce jour-là ; à égalité, la plus rapide. Les valeurs de la carte (durée, trains, horaires, lieux, CO₂, prix) sont celles de la gare en tête ; le tri se fait sur sa durée.
  3. **Destinations de la même commune que le départ exclues** (Dijon → Dijon Porte Neuve, Nevers → Nevers Le Banlay : 16 liaisons au départ de 15 gares le 03/11).
  4. **Aucune durée minimale.** Mesure du 03/11 (3 562 cartes de ville au départ des 194 gares de la région) : 5 min retire 143 cartes, 10 min 434, 15 min 699 — et **même 5 min coupe de vraies sorties** (Mouchard → Arc-et-Senans et ses Salines royales, 4 min ; à 15 min, Belfort → Montbéliard). L'exclusion de la même commune et le classement en fin de liste des destinations sans lieu suffisent.
  5. *(Remplacé par D050 : seuil de 3 lieux.)* **Destination de la région sans aucun lieu à pied** : gardée, **en fin de liste** (20 gares de la région sur 194 ; 242 cartes de ville sur 2 852, 8,5 %). **Filtre des envies** : retire les destinations de la région sans lieu des catégories choisies ; les destinations **hors région** restent toujours (« trains seulement »).
  6. **`limites.destinations` = 150** (au lieu de 60) : à 60, **Paris (73ᵉ) et Lyon (74ᵉ) disparaissaient depuis Dijon** (119 villes atteintes ; 120 au plus pour une gare de la région). La limite reste un garde-fou ; c'est `dureeMax` qui réduit la liste.
  7. **CO₂ économisé, prix estimé et prochaine arrivée dans `/api/destinations`**, calculés par les fonctions pures de `lib/impact` que réutilisera `/api/impact` : une carte n'appelle pas une route de plus (60 à 150 appels évités). CO₂ comparé à la voiture seule, avec le facteur **le moins favorable** des types de train de la liaison.
  8. Le filtre « faisable dans la journée » de la maquette se fait **côté interface**.
  9. **Route `/api/sante`** dans `features/sante/` (une route ne peut pas importer `lib/db` directement).
  10. **Aucune URL de requête dans les journaux** : `next dev` écrivait `GET /api/autour?lat=…&lon=…` ; journal des requêtes de Next.js désactivé (`logging.incomingRequests: false`, règle 5). Positions acceptées : `parametres.empriseFrance` (règle 3).
  11. **Cache de `/api/destinations` : 300 s** au lieu de 3 600 (le prochain départ dépend de l'heure).
- **Raison :** relevé du 01/11 (Paris en deux cartes depuis Dijon) ; mesure du 03/11 : 13 villes concernées, 104 gares de départ sur 194 avec au moins un doublon, jusqu'à 4 cartes « Lyon » depuis Mâcon ; maquette Explorer desktop v2 (carte de destination). La gare en tête « la plus rapide » mettait en avant des haltes rattachées à la commune voisine (Danjoutin pour Belfort).
- **Écarté :** une carte par gare (Paris et Lyon en double, la moitié des listes touchées) ; tout par ville (la fiche réunirait des lieux à pied de gares différentes : un musée près de Bercy n'est pas à pied de Gare de Lyon) ; durée minimale de 5, 10 ou 15 min ; appel de `/api/impact` par carte.
- **Impact :** `05` § 3.4, `config/parametres.json` (`limites.destinations`), `GLOSSAIRE` (gare en tête), `CLAUDE.md` § 6 (`features/sante`), fiche E08, `A-FAIRE`.

## D048 — CO₂ : une seule source (ImpactCO2) ; prix au km calibré sur les tarifs TGV de la SNCF
- **Date :** 03/11/2026
- **En clair :** les émissions des Intercités et de l'avion viennent de la même page de l'ADEME que celles du TER et du TGV ; le prix affiché « ≈ » est calculé au kilomètre à partir des tarifs publiés par la SNCF.
- **Décision :**
  1. **Facteurs CO₂** relevés le 03/11/2026 sur ImpactCO2 (ADEME, Base Empreinte) : **Intercités 8,98 g CO₂e/km**, **avion court-courrier 225 g** (traînées de condensation comprises, trajets de 300 à 1 000 km). TER (27,7) et TGV (2,93) y ont été revérifiés : identiques. **Une seule source pour tous les types, pour une comparaison juste** : les valeurs de la SNCF (Intercités 4,9 g, méthode InfoGES) suivent une autre méthode.
  2. **Prix : option « prix au km calibré maintenant, grilles par trajet plus tard (P1) ».** Le fichier « Tarifs TER Bourgogne-Franche-Comté » a une **licence non spécifiée** sur data.gouv.fr et il est archivé (03/12/2025) : écarté. Calibrage sur **« Tarifs TGV INOUI et OUIGO » (SNCF, ODbL ; tarifs INOUI au 01/04/2026)**, 2ᵈᵉ classe, 2 211 couples de gares rapprochés par code UIC à 450 km au plus, distance calculée comme l'application (vol d'oiseau × `rail.coefDetour`) :
     - **TGV : 0,17 €/km** (médiane du milieu de la fourchette « Tarif Normal ») ;
     - **TER et Intercités : 0,22 €/km** (médiane du « Tarif Réglementé », le barème kilométrique national ; aucune grille ouverte pour les Intercités).
     - Fourchette **± 25 %** (`margeFourchette` inchangée) : environ 3 trajets sur 4 ont leur prix réel moyen dedans. Un modèle affine (part fixe + prix au km) ne fait pas mieux (erreur médiane 12,9 % contre 13,3 %) : contrat `parKm` gardé.
  3. Source et **date du calibrage** écrites dans `parametres.json` (`prix.source`, `prix.dateCalibrage`, nouveau champ obligatoire une fois calibré) ; source `tarifs_tgv` ajoutée à `config/sources.json` pour l'écran « Sources ». Le prix reste affiché **« ≈ »** avec le lien vers la billetterie (règle 7).
- **Raison :** deux trous relevés à l'audit E08 (`INTERCITES` et `AVION` à `null`, prix jamais affiché tant que `aCalibrer`), alors que la carte de destination de la maquette affiche CO₂ et prix.
- **Écarté :** valeurs CO₂ de la SNCF (méthode différente) ; grilles de prix par trajet tout de suite (deux sources de plus, rapprochement des gares, rien pour les Intercités : reporté en P1) ; fichier TER BFC (licence non claire).
- **Impact :** `config/parametres.json`, schéma `packages/commun/src/parametres.ts`, `config/sources.json`, `02` § 4.1 et § 4.2, `04` § 6, `05` § 3.4, `A-FAIRE`.

## D049 — Gare hors de la ville (TGV) : sa propre carte, au nom de la gare
- **Date :** 03/11/2026
- **En clair :** une gare TGV construite hors de la ville a sa propre carte, au nom de la gare (« Belfort - Montbéliard TGV »), avec sa commune en dessous (« à Meroux-Moval ») : le voyageur sait que le train n'arrive pas en ville.
- **Décision :**
  1. **Règle, pas une liste** : une gare dont le nom contient le mot `destinations.motGareHorsVille` (« TGV », en mot entier) est une **arrivée hors de la ville**. Sa carte prend le **nom de la gare** au lieu de celui de la commune ; la commune est affichée dessous (« à … »). Champs : `titre`, `commune`, `horsVille`.
  2. Elle forme **toujours sa propre carte**, même dans la commune d'une gare de ville (Mâcon Loché TGV, « à Mâcon », à côté de la carte « Mâcon ») : ce n'est pas la même arrivée.
  3. L'exclusion de la commune de départ s'applique aussi à elle.
- **Raison :** vérification d'E08 sur les vraies données (03/11) : depuis Dijon, Belfort n'est desservie en direct que par Belfort - Montbéliard TGV, rattachée à Meroux-Moval, et la carte s'appelait « Meroux-Moval ». Gares concernées dans la région : Belfort - Montbéliard TGV (Meroux-Moval), Besançon Franche-Comté TGV (Les Auxons), Le Creusot - Montceau - Montchanin TGV (Écuisses), Mâcon Loché TGV (Mâcon) ; hors région, Valence TGV (Alixan), Avignon TGV… **Honnête** (le train n'arrive pas en ville) et **sans entretien** si on élargit à d'autres régions.
- **Écarté :** table de correspondance gare → ville desservie (à tenir à jour région par région) ; garder le nom de la commune (« Meroux-Moval » : personne ne le reconnaît).
- **Impact :** `config/parametres.json` (`destinations.motGareHorsVille`) et son schéma, `05` § 3.4, `GLOSSAIRE` (gare hors de la ville), `features/destinations`, échantillon (deux gares TGV), fiche E08, `A-FAIRE`.

## D050 — Destinations avec peu de lieux à pied en fin de liste (seuil de 3)
- **Date :** 03/11/2026
- **En clair :** une destination de la région qui a moins de 3 lieux à pied de la gare passe en fin de liste, sans disparaître : Wagoo montre d'abord ce qui vaut un trajet en train, pas seulement ce qui est rapide.
- **Décision :**
  1. **Règle générale** (pas seulement pour les gares TGV) : destination de la région avec moins de `destinations.lieuxMinEnTete` = **3** lieux à pied (catégories demandées) → **en fin de liste**, triée par durée avec les autres, jamais supprimée. Champ `peuDeLieux` (remplace `sansLieu` ; **remplace le point 5 de D047**, qui ne visait que 0 lieu).
  2. **Filtre des envies** : 0 lieu des catégories choisies → destination **retirée** ; de 1 à N−1 → **en fin de liste** ; le seuil compte les lieux des catégories demandées, comme les pastilles.
  3. Hors région (lieux non chargés) : ni retirée, ni en fin de liste.
  4. **Pas d'exception** dans le classement pour les villages connus qui ont peu de lieux dans les données (Gevrey-Chambertin, Meursault : 1 lieu chacun) : c'est un problème de données, à corriger à la source (`A-FAIRE`).
- **Raison :** mesure du 03/11 depuis Dijon (76 cartes de la région) : N = 1 → 8 en fin de liste, **N = 3 → 30**, N = 5 → 45 (59 % de la région). Avec 3, les gares TGV (1 ou 2 lieux) et les haltes passent derrière les vraies villes (Les Auxons, 2 lieux, ne passe plus devant Besançon Viotte, 94 lieux), sans rejeter des petites villes comme Genlis (4 lieux, 27 trains).
- **Écarté :** N = 1 (une gare TGV à 2 lieux reste devant la ville), N = 5 (trop de destinations reléguées) ; règle réservée aux gares TGV ; exception pour Gevrey-Chambertin et Meursault.
- **Impact :** `config/parametres.json` (`destinations.lieuxMinEnTete`) et son schéma, `05` § 3.4, `GLOSSAIRE`, `features/destinations`, échantillon, fiche E08, `A-FAIRE`.

## D051 — Contrats de l'API complète (E09) : fiche destination, heures, impact, recherche inverse, sources
- **Date :** 03/11/2026
- **En clair :** la fiche d'une destination affiche exactement les mêmes chiffres que sa carte ; la recherche de la commune de l'utilisateur ne garde aucune position, même en mémoire ; l'écran « Sources » cite toutes les sources réellement utilisées, avec l'attribution que leur licence impose.
- **Décision :**
  1. **Routes P1 hors E09** (tracés des lignes, aménagements cyclables, temps réel, vélos disponibles) : le P0 passe d'abord (D046).
  2. **`/api/destinations/[uic]`** : gare (avec `titre`, `commune`, `horsVille`, D049), lieux par catégorie, et la liaison depuis `depuis` (durée, trains, horaires, faisable dans la journée, CO₂, prix) calculée comme la carte.
  3. **Heures `{ s, texte, lendemain }`** partout, `/api/trains` compris (départ **et** arrivée : un train de 23:50 peut arriver le lendemain).
  4. **`/api/impact`, type par défaut = le moins favorable** des types de la liaison (la base ne stocke pas la fréquence par type ; mêmes chiffres que la carte, D047). `404` sans liaison directe (règle 6).
  5. **Recherche inverse sans cache** (le « cache 24 h par position arrondie » est retiré) : la réponse prend ≈ 110 ms ; aucune position gardée, même en mémoire.
  6. **API Adresse de la Géoplateforme** (`data.geopf.fr/geocodage`) : l'ancien domaine `api-adresse.data.gouv.fr` est déclaré obsolète (en-tête `sunset` du 31/01/2026). Recherche inverse **sans filtre `type=municipality`**, qui ne renvoie rien (Talant). Adresse de l'API dans `config/sources.json` (champ `api`, règle 3).
  7. **Écran « Sources »** : champ `affichee` dans `config/sources.json` (faux pour les sources P1 non activées et les sources non utilisées) ; `/api/sources` renvoie nom, producteur, page, licence, **attribution** (ODbL : « © les contributeurs d'OpenStreetMap ») et date des données.
  8 bis. Précisions prises pendant le codage : `/api/trains` — **retours qui partent après l'arrivée du premier aller de la liste**, dans la limite de `limites.trains`, `dernierRetour` toujours indiqué (règle de Hardy le 03/11 : avec `depuis=16:00`, les retours commençaient à 14:37, avant l'arrivée à Beaune à 16:37 ; remplace « les derniers retours du jour », proposé au codage) ; `/api/geocodage` met les **gares de la base en tête** (une application de train), puis les résultats de l'API ; nombre de résultats dans `parametres.limites.geocodage`.
  8 ter. **Ce que couvre chaque chiffre** (remarque de Hardy) : le CO₂ est calculé pour un **aller-retour**, le prix pour un **aller simple** ; `/api/impact` le dit dans un champ `trajet: { co2: "aller-retour", prix: "aller-simple" }`. Un seul champ « aller-retour » aurait été faux pour le prix.
  8. **Trains de la veille après minuit** (aujourd'hui à 00:30, un train « 24:52 » du jour de service précédent) : **limite connue, documentée, non traitée** — très rare dans la région (Joigny).
- **Raison :** audit E09 du 03/11 (contrats § 3.5 et § 3.12 sans forme écrite, fréquence des types absente de la base, API Adresse déplacée, recherche inverse vide avec le filtre de type).
- **Écarté :** cache serveur des positions ; type « le plus fréquent » (exigerait une colonne de plus pour une différence invisible) ; liste des sources tirée de la base seule (la date y manque pour les réseaux et les valeurs locales).
- **Impact :** `05` § 1.8, § 3.5 → 3.12, `02` § 3.1, `config/sources.json` (`api`, `affichee`) et son schéma, fiche E09.

## D052 — Identifiants publics stables : code UIC pour les gares, clé de source pour les lieux
- **Date :** 03/11/2026
- **En clair :** un lien partagé vers une destination ou un lieu marche toujours, même sur une autre base (production, démo de la soutenance), parce qu'il utilise l'identifiant officiel de la gare ou du lieu, pas un numéro interne.
- **Décision :**
  1. **Gare : code UIC** (`uic`, ex. `87713040`). Les routes l'acceptent et le cherchent parmi **tous** les codes de la gare (`codes_uic`, index GIN) : le code principal peut changer d'un chargement à l'autre (D039), la gare non. Aucun code n'appartient à deux gares (vérifié le 03/11, contrôle bloquant de l'ETL).
  2. **Lieu : clé de source** (`cle`) = `source-identifiant`, lisible dans une URL : `osm-way-123456` (OSM `way/123456`), `datatourisme-49c77017-…` (dernier segment de l'URI DATAtourisme). **Colonne générée** `lieu.cle` + **index unique** (migration) : calculée par la base, toute collision est refusée.
  3. **Lien vers un doublon ou un membre de site** : la route renvoie le lieu gardé (ou le représentant du site), avec `demande` = la clé suivie ; `404` seulement si la clé est inconnue (remplace le « 404 si doublon » de `05` § 3.7).
  4. L'`id` interne n'apparaît plus dans les réponses ni les URL : E08 ajustée (`/api/destinations?gare=<uic>`, `uic` dans les gares, `cle` dans les lieux).
- **Raison :** l'`id` d'un lieu est stable d'un chargement à l'autre (mise à jour par source et identifiant, `04` § 4.4), mais **pas** quand la base est recréée (production des SR, données figées de E16, `pnpm db:reinitialiser`), ni pour un lieu qui disparaît de sa source puis revient ; un lieu devenu doublon renverrait `404`. Question de Hardy (liens partagés, favoris).
- **Écarté :** garder l'`id` numérique ; clé construite par l'application (deux endroits pour une même règle) ; identifiant interne de la gare.
- **Impact :** migration (`lieu.cle`), `03` § 3.6, `05` § 1.8 bis, § 3.2 → 3.10, `GLOSSAIRE` (clé de lieu, code UIC), `features/gares`, `features/lieux`, `features/destinations`, échantillon, fiches E08 (modifié après coup) et E09.

## D053 — Dépendances de l'interface : composants écrits à la main, sans l'installation automatique de shadcn
- **Date :** 04/11/2026
- **En clair :** on écrit nos composants nous-mêmes sur des briques accessibles (Radix), en suivant la façon de faire de shadcn/ui, sans son outil d'installation qui écraserait notre design system.
- **Décision :** `lucide-react` (icônes), `radix-ui` (paquet unique : comportement et accessibilité), `vaul` (feuille glissante), `@tanstack/react-query` (données client), `clsx` + `tailwind-merge` (fonction `cn`) et `class-variance-authority` (variantes des composants). Pas de `npx shadcn` ; pas de `next-themes` : si le mode sombre (P1) est fait, ce sera par un petit script.
- **Raison :** l'outil de shadcn réécrit `globals.css`, et son `--accent` entre en conflit avec notre palette (règle 1). React 19 est accepté par les sept paquets (vérifié le 04/11).
- **Écarté :** `npx shadcn init` ; `next-themes` (une dépendance pour une bascule de classe, en P1).
- **Impact :** `CLAUDE.md` § 4, `01` § 3, `06` § 2, fiche E10.

## D054 — Design system centralisé en 3 niveaux, palette et navigation de la maquette mobile v3
- **Date :** 04/11/2026
- **En clair :** tout l'aspect de l'application (couleurs, tailles, police, arrondis, animations) se règle dans un seul fichier, pour pouvoir adapter le produit à un client ; on reprend les couleurs et les 4 onglets de la maquette de Hardy.
- **Décision :**
  1. **`globals.css` en 3 niveaux :** réglages → rôles → composants. Une couleur se règle sur une ligne en clair et une en sombre ; une échelle (`--echelle-texte`) agrandit tous les textes. Le chargement d'une police reste dans `app/polices.ts` (imposé par `next/font`).
  2. **Palette prune et ocre** de `tokens-v3.css`, sans teinte de marque calculée. Les noms de tokens espagnols passent en français.
  3. **`--action` reste prune** (« Acheter mon billet ») ; « Voir la sortie » a son propre token de composant, ocre (`--sortie-*`). Ainsi, l'écran reste celui que Hardy a validé, sans couleur en dur.
  4. **Catégories en une seule couleur** par défaut, distinguées par l'icône et le nom ; chacune garde ses tokens.
  5. **Navigation : Explorer, Lieux, Mon espace, Menu.** Lieux montre des données réelles (nouvelle route à prévoir). Mon espace, favoris et récompenses sont **fictifs, marqués « Aperçu · bientôt »** : aucune fonctionnalité réelle derrière en v1.
- **Raison :** Hardy veut pouvoir tout changer à un seul endroit, dans l'optique de proposer le produit à une région ou à la SNCF. Il a jugé les couleurs de sa maquette bonnes et a demandé une solution aux contradictions plutôt qu'un changement d'aspect.
- **Écarté :** `--action` ocre (aurait changé « Acheter mon billet ») ; sombre calculé depuis le clair (moins lisible) ; deux onglets au lieu de quatre.
- **Impact :** `apps/web/src/styles/globals.css`, `06` § 2 et § 3, fiche E10, `GLOSSAIRE`, `A-FAIRE`.

## D055 — Légende des temps de trajet : 30, 60, 90 min, limite comprise
- **Date :** 04/11/2026
- **En clair :** sur la carte, quatre couleurs : jusqu'à 30 min, 1 h, 1 h 30, puis plus de 1 h 30 ; un train de 60 min tombe dans « jusqu'à 1 h », comme le lit l'utilisateur.
- **Décision :** `durees.tranchesTempsMin` = 30, 60, 90 ; `trancheTemps` compare avec `<=` et renvoie `<=30`, `<=60`, `<=90` ou `>90`. La dernière tranche couvre tout le reste, jusqu'à la limite de 3 h du filtre (`trainMaxOptionsMin`) : Paris (94 min depuis Dijon) a donc une couleur. La tranche ne filtre rien ; au-delà de 3 h, c'est `dureeMax` qui écarte la destination de la liste.
- **Raison :** pour une sortie à la journée, surtout avec des enfants, 1 h 05 et 2 h de train ne demandent pas le même effort. La répartition des liaisons ne départage pas (31, 25, 17, 28 % contre 31, 25, 28, 17 % avec 2 h). Choix de Hardy.
- **Écarté :** 30, 60, 120 (premier choix de Claude Code, contraire à la maquette) ; 5 tranches (trop de couleurs à distinguer).
- **Impact :** `config/parametres.json`, `lib/dates/tranche-temps`, tests, `04` § 2 et § 6, `05` § 3.4, `GLOSSAIRE`, fiche E08 (modifié après coup).

## D056 — Onglet Lieux : tous les lieux atteignables en train direct depuis la gare de départ
- **Date :** 04/11/2026
- **En clair :** l'onglet Lieux montre où l'on peut aller à pied depuis une gare, en train direct depuis la sienne ; chaque lieu n'apparaît qu'une fois, du plus rapide au plus long, 30 à la fois.
- **Décision :** nouvelle route `GET /api/lieux` (`05` § 3.6 bis). (1) Un lieu proche de plusieurs gares apparaît une fois, par la gare au temps total le plus court. (2) `limites.lieuxParPage` = 30, avec « Voir plus ». (3) Tri par temps total, train + marche. (4) Les lieux de la ville de départ sont écartés, y compris à côté d'une autre gare de la même commune : pas besoin de train, et ils sont déjà dans « À deux pas de vous ».
- **Raison :** depuis Dijon, près de 1 000 lieux sont atteignables : la limite de 40 de la maquette en rendrait la plupart inaccessibles. Validé par Hardy.
- **Écarté :** assembler les lieux gare par gare côté interface (une requête par destination, doublons à gérer dans l'écran).
- **Impact :** `05`, `config/parametres.json`, `04` § 2, `features/lieux`, échantillon, fiche E11, `GLOSSAIRE`, `A-FAIRE`.

## D057 — Ce qui est listé : fiches de ville, piscines, aires de jeux, gares classées
- **Date :** 04/11/2026
- **En clair :** une fiche qui décrit une ville entière ou une gare n'est pas une sortie ; une piscine municipale ou une aire de jeux sans nom ne vaut pas un trajet en train, mais reste utile une fois sur place.
- **Décision :**
  1. **Fiches de ville** (DATAtourisme, « Ville de … » ou nom de la commune) : colonne `lieu.fiche_ville`, calculée par `pnpm etl rattachements` depuis `lieux.fichesVille` ; gardées en base, ouvertes par leur lien, **jamais listées ni comptées**, jamais fusionnées avec un autre lieu. Exceptions : « Village du Livre », « Lac des Rouges-Truites ». 57 fiches.
  2. **Onglet Lieux seulement** (`lieux.ongletLieux`) : retire les piscines ordinaires et les aires de jeux dont le nom n'est que « Aire de jeux ». Elles restent dans « À deux pas de vous » et sur la fiche destination, parce que les familles sont notre point fort.
  3. **Piscines thermales ou de balnéo** : classe calculée `SwimmingPool+BalneotherapyCentre` → « centre aquatique », gardées dans l'onglet (spas : voir D059).
  4. **`building=train_station`** : écarté (exclusion forte), même classé monument historique. 2 lieux.
- **Raison :** mesures du 04/11 et choix de Hardy. Un essai a écarté une règle sur `BalneotherapyCentre` seul : sur 137 fiches brutes de ce type, elle aurait fait entrer plus de 100 spas d'hôtel et cabinets de massage.
- **Résultat (Dijon, 10/11) :** onglet Lieux de 867 à 697 lieux ; enfants de 181 à 18.
- **Écarté :** supprimer ces lieux de la base ; afficher les labels (après le P0, `A-FAIRE`).
- **Impact :** migration `0012`, `03` § 3.6, `04` § 2, `05` § 3.3 et 3.6 bis, `GLOSSAIRE`, `A-FAIRE`, `categories.csv`, `parametres.json`, échantillon.

## D058 — Aucune position dans les liens : `?gare=<uic>` à la place de `?lat&lon`
- **Date :** 04/11/2026
- **En clair :** un lien partagé ne doit jamais révéler où se trouve la personne qui l'a envoyé.
- **Décision :** l'état de l'écran Explorer dans l'URL utilise `?gare=<uic>` (`date`, `categories`, `rayon`, `dureeMax` inchangés), jamais `lat` ni `lon`. **La gare n'y est écrite que si l'utilisateur la choisit** (recherche, « Changer de gare ») : la gare la plus proche, calculée depuis sa position, en dit trop sur l'endroit où il est. Sans `gare`, l'écran redemande la position.
- **Raison :** règle 5 ; un lien se copie, s'envoie et finit dans des historiques. Demandé par Hardy.
- **Écarté :** `?lat&lon` (fiche E11 d'origine) ; écrire d'office la gare la plus proche.
- **Impact :** fiche E11, `06`.

## D059 — La balnéo n'est pas classée « enfants »
- **Date :** 04/11/2026
- **En clair :** un spa n'est pas une sortie pour enfants ; on garde les centres aquatiques, on écarte les spas.
- **Décision :** les noms commençant par « Spa » sont écartés (`noms_exclus.csv`), comme les autres spas d'hôtel déjà écartés par `BalneotherapyCentre` : Spa NUXE au Vertigo, Spa Les Rives Sauvages, Spa Alaena, SPA Thermal Valvital. Les 8 restants deviennent « centre aquatique » (bassins, pataugeoire), catégorie `enfants`. Complète D057.
- **Raison :** demande de Hardy. Aucune des 5 catégories ne convient à un spa ; SPA Thermal Valvital n'est pas un spa d'hôtel et suit la même règle, à revoir si Hardy veut le garder.
- **Écarté :** classer les spas en « nature » ou « patrimoine » (faux).
- **Impact :** `noms_exclus.csv`, `categories.csv`, échantillon, `A-FAIRE`.

## D060 — Catégorie secondaire : un lieu peut apparaître sous une autre envie, sans changer pour les autres visiteurs
- **Date :** 04/11/2026
- **En clair :** un parc animalier reste « nature » pour tout le monde, et apparaît aussi quand on cherche une sortie pour enfants. Wagoo s'adresse à tous : sans filtre, la liste reste la même.
- **Décision :** colonne `lieu.categories_secondaires`, remplie au chargement des lieux depuis `regles/categories_secondaires.csv` (classes DATAtourisme, tags OSM, mots du nom). Filtre : catégorie principale **ou** secondaire ; sans filtre, aucune condition. `gare_stats.nb_secondaires` les compte à part : les destinations ne les ajoutent que sous un filtre, pour qu'un lieu ne compte qu'une fois et que l'ordre sans filtre ne bouge pas.
- **Raison :** demande de Hardy. Simulation du 04/11 : ordre sans filtre identique (Dijon, 697 lieux). L'effet reste faible (Dijon de 18 à 20 lieux) : les vraies sorties pour enfants sont déjà en `enfants`, mais peu sont à pied d'une gare.
- **Écarté :** changer la catégorie principale (changerait la liste de tout le monde) ; élargir le rayon à pied (5 km à pied avec des enfants serait trompeur).
- **Limite :** avec plusieurs envies choisies, un lieu peut compter dans deux d'entre elles sur le compteur d'une destination.
- **Impact :** migration, `03` § 3.6, `04` § 4.5, `05`, `GLOSSAIRE`, échantillon.

## D061 — Corrections manuelles, et un lieu n'est marqué « enfants » que si une source le justifie
- **Date :** 04/11/2026
- **En clair :** on n'affirme pas qu'une sortie convient aux enfants sans preuve : une fiche, un âge indiqué ou un public famille.
- **Décision :** `regles/corrections_manuelles.csv`, relu ligne par ligne par Hardy, s'applique à chaque chargement (lignes « oui »). Validé : Médiathèque Henri Vincenot retirée ; Dolescapegame, Les Secrets du Heurtoir, jeu holographique de Tournus et HalluCiné en culture / jeu d'aventure, seul Dolescapegame gardant « enfants » (salle dès 8 ans, enquête 6-11 ans, relevé par Hardy) ; Amphélia en centre aquatique.
- **Règle :** un lieu n'est marqué « enfants » que si une source le justifie. La classe DATAtourisme `LeisureComplex` seule ne prouve donc rien sur un escape game : les autres jeux restent à relire (`A-FAIRE`).
- **Raison :** choix de Hardy ; chaque filtre doit donner un résultat fiable.
- **Impact :** `etl/src/chargement/corrections.ts`, `04` § 4.5, `A-FAIRE`.

## D062 — Carte : MapLibre 5, premier cadrage sur les destinations proches
- **Date :** 04/11/2026
- **En clair :** on garde la version de la carte qui fonctionne avec notre outil de construction, et la carte s'ouvre sur les destinations à moins d'une heure pour rester lisible.
- **Décision :** `maplibre-gl` fixé en version 5. Premier cadrage et « Recentrer » : le départ et les destinations à moins de `carte.dureeCadrageMin` (60 min), toutes s'il y en a moins de 3. Étiquettes en couche MapLibre, qui gère leurs collisions (`06` § 3), sur les 5 destinations avec le plus de trains : les plus proches se serraient toutes autour de la gare (choix de Hardy). Épingles de lieux à partir du zoom `carte.zoomMinLieux`.
- **Raison :** essai du 04/11 : MapLibre 6 charge un module de travail séparé que Next.js ne sert pas (« Worker failed to load »), et le fond de carte reste vide. Depuis Dijon, cadrer les 101 destinations jusqu'à Paris et Lyon entassait tout.
- **Écarté :** servir à la main le module de MapLibre 6 (une pièce de plus à maintenir, y compris pour la PWA).
- **Impact :** `apps/web/package.json`, `config/parametres.json`, `features/carte`, E14 à vérifier hors ligne.

---

## D063 — Fiche destination : une vraie page, billetterie SNCF Connect, fiche lieu dans E12
- **Date :** 04/11/2026
- **En clair :** la fiche est une page avec sa propre adresse (plein écran sur mobile, panneau et carte sur grand écran), le bouton « Acheter mon billet » mène à SNCF Connect, et la fiche d'un lieu est faite en même temps, sinon les lieux ne seraient pas cliquables.
- **Décision :** routes `(app)/destinations/[uic]` et `(app)/lieux/[cle]` ; `parametres.billetterie.url` = SNCF Connect ; l'onglet ouvert et la date sont dans l'URL, sans entrée d'historique pour que « Retour » ramène à l'écran d'avant.
- **Raison :** choix de Hardy. SNCF Connect couvre aussi les TGV et les destinations hors région, ce que le site TER régional ne couvre pas. Une page reste partageable, et elle est plus simple qu'une feuille posée sur Explorer.
- **Écarté :** feuille interceptant la navigation par-dessus Explorer (routes parallèles de Next.js : plus de code, à l'œil le même plein écran) ; lien TER Bourgogne-Franche-Comté de la maquette.
- **Impact :** `config/parametres.json`, `06` § 4, fiche E12. La liste de l'onglet Lieux montre nom, durée, sous-catégorie et Qualité Tourisme : description et horaires restent dans la fiche lieu, car `LieuResume` (`05` § 3.6) ne les contient pas.

---

## D064 — Gare de départ par défaut : à pied, nettement mieux desservie, sans destination perdue
- **Date :** 05/11/2026
- **En clair :** quelqu'un qui habite à Dijon part par défaut de la gare de Dijon, même si la petite gare de Porte Neuve est un peu plus près de chez lui. On ne change de gare que si l'autre se rejoint à pied, a nettement plus de trains et ne fait disparaître aucune destination.
- **Décision :** par défaut, la gare la plus proche. Elle n'est remplacée que par une gare de la région qui, le même jour, remplit trois conditions : à `gareConseillee.distanceMaxM` (3 km) au plus de la position ; au moins `gareConseillee.ratioTrainsMin` (1,5) fois plus de trains ; desserte d'au moins toutes les destinations de la plus proche (la gare remplaçante elle-même mise à part). S'il y en a plusieurs, celle qui a le plus de trains, à égalité la plus proche. Si la plus proche est hors région, aucune destination n'y est affichée : il n'y a rien à préserver, seules la région et la distance comptent. Même règle pour une ville choisie dans la recherche. « Changer de gare » reste libre, et un choix de l'utilisateur prime toujours.
- **Mesure des trains :** somme des `nb_trains` de chaque destination, utilisée seulement pour comparer des gares et jamais exposée par l'API : un train y est compté une fois par arrêt desservi. Le 05/11, Dijon : score 1 035 pour 148 départs réels ; Porte Neuve : score 97 pour 20 départs.
- **Raison :** constat de Hardy : Beaune et tout le sud absents depuis Dijon Porte Neuve (aucun train vers Beaune dans les horaires), alors que Dijon est à 2,1 km. Mais le critère « le plus de trains » dans 5 km posait trois problèmes mesurés : des destinations perdues (Belfort-Montbéliard TGV → Méroux : 26, dont Paris), des changements pour un seul train (Bretigny-Norges → Ruffey), et des gares qu'on ne rejoint pas à pied (Santenay → Chagny, Mesvres → Étang-sur-Arroux, Liesle → Arc-et-Senans, choix de Hardy : prendre une voiture pour rejoindre la gare va contre le but de Wagoo).
- **Mesure de la distance (05/11, seuil de 1,5) :** route appelée sur les 194 gares de la région ayant des trains et 8 points autour de chacune, soit 1 746 positions, dont 2 hors région. Aucune destination perdue et aucun cas sous le seuil pour les trois distances.

| Distance | Marche (`dureeMarcheMin`) | Positions où la gare change | Sur la position exacte d'une gare | Porte Neuve → Dijon, position sur la gare |
|---|---|---|---|---|
| 1,5 km | 26 min | 6 | 1 | non |
| 2 km | 35 min | 14 | 2 | non |
| 3 km | 52 min | 48 | 8 | **oui** (2 092 m, 37 min) |

  3 km retenus : seule valeur mesurée qui garde Porte Neuve → Dijon sur la position de la gare. Besançon Mouillère → Viotte (1 166 m, 21 min) est corrigé dans les trois cas.
- **Condition de Hardy pour garder 3 km (05/11) :** quand la gare proposée n'est pas la plus proche, l'écran affiche le temps à pied jusqu'à elle et la gare la plus proche, avec « Changer de gare » en un geste. Fait : bouton « Partir de <gare la plus proche> » sur « Votre gare » ; `dureeMarcheMin` ajouté à `/api/gares/proches`.
- **Limite connue, gardée pour l'instant (choix de Hardy) :** la comparaison se fait sur le jour même. Si l'utilisateur choisit ensuite une autre date, la gare proposée ne change pas. Mesuré sur les couples du 05/11, jusqu'au 31/12 : seul Nevers Le Banlay → Nevers perd une destination (Les Perrières, sur 6 jours entre le 07/11 et le 12/12).
- **Écarté :** garder la plus proche et afficher une suggestion (l'utilisateur tombe d'abord sur la liste pauvre) ; réunir les destinations de plusieurs gares (le départ deviendrait flou) ; 1,5 km et 2 km (voir la mesure).
- **Impact :** `config/parametres.json`, `05` § 3.2, `features/gares/conseil.ts`, `features/gares/server/requetes.ts`, `features/explorer/depart.ts`. La carte reste honnête : « Votre gare » affiche la vraie distance.

## D065 — MapLibre reste en 5 jusqu'au P0 : risque de sécurité accepté
- **Date :** 05/11/2026
- **En clair :** une faille de sécurité de la carte n'est corrigée que dans une version qui, aujourd'hui, vide notre carte. On garde la version actuelle jusqu'au P0, car l'application n'utilise pas le code touché, puis on passe à la nouvelle version.
- **Décision :** `maplibre-gl` reste en 5.24.0, dernière 5.x publiée (vérifié le 05/11). PR Dependabot #58 fermée ; `.github/dependabot.yml` exclut `maplibre-gl` à partir de la 6.0.0 et ne crée aucune PR de mise à jour de version (`open-pull-requests-limit: 0`). Passage en 6.4.1 ou plus prévu après le P0, sur une branche dédiée (`A-FAIRE` § 3).
- **Risque accepté :** `CVE-2026-85061`, classée critique par Dependabot (alertes n° 11 et 12) : contournement du filtre XSS de `DOM.sanitize`, versions touchées jusqu'à 6.4.0, corrigée en 6.4.1. Dans le code de la 5.24.0, `DOM.sanitize` n'est appelé que par le contrôle d'attribution, que les deux cartes désactivent (`attributionControl={false}`) ; l'application n'utilise ni `Popup` ni `setHTML`. Constat par lecture du code : aucune attaque n'a été essayée. Les alertes restent ouvertes.
- **Raison :** la PR #58 (MapLibre 6.16.0) vide la carte sur mobile et desktop, cause déjà établie par D062 ; corriger cela maintenant retarderait le P0.
- **Écarté :** fusionner la PR #58 (plus de fond de carte) ; une 5.x corrigée (aucune n'est publiée) ; `update-types` dans `ignore` : la documentation de GitHub ne dit pas si ce filtre s'applique aux mises à jour de sécurité, alors qu'elle dit que `ignore` les couvre.
- **Impact :** `.github/dependabot.yml`, `A-FAIRE` § 3, `CLAUDE.md` § 6. Annule D062 sur un point seulement si le passage en 6 aboutit.

## D066 — `CLAUDE.md` raccourci : historique et arborescence détaillée déplacés
- **Date :** 05/11/2026
- **En clair :** le fichier lu à chaque session reste court ; l'historique et le plan détaillé des dossiers sont déplacés tels quels dans `docs/`, sans retirer de règle.
- **Décision :** historique dans `docs/HISTORIQUE-CLAUDE.md` ; arborescence complète dans `01` § 3 bis, résumé gardé en `CLAUDE.md` § 6. Numéros de sections inchangés, car d'autres documents y renvoient.
- **Raison :** demande de Hardy : `CLAUDE.md` dépassait 350 lignes (400 au 05/11).
- **Écarté :** résumer les règles ou fusionner des sections (risque de perdre une règle ou de casser les renvois « `CLAUDE.md` § n »).
- **Impact :** `CLAUDE.md` § 6 et historique, `01` § 3 bis, `HISTORIQUE-CLAUDE.md`.

## D067 — Écran Lieux : liste d'après la maquette mobile, sans favoris ni récompenses
- **Date :** 05/11/2026
- **En clair :** l'onglet Lieux suit la maquette mobile. La gare choisie et la date suivent quand on passe d'Explorer à Lieux. Les boutons favoris et récompenses de la maquette ne sont pas repris, car ils ne feraient rien.
- **Décision :** liste seule pour le moment (carte à décider pour le P0, choix de Hardy) ; filtres réduits à ceux de `/api/lieux` (catégories, temps de train, date) ; `gare` et `date` gardées dans les liens Explorer et Lieux, les autres filtres restent à leur écran ; illustration de catégorie sur toutes les cartes, comme « À deux pas de vous » ; « Parcs · parc » affiché « Parcs ».
- **Raison :** maquette `Explorer Mobile v3` (`design/maquettes/`), référence d'aspect et non de comportement. Photos : 126 lieux sur 12 242 ont une image en base (mesuré le 05/11), et le crédit de chaque photo n'est pas encore prévu à l'écran.
- **Grand écran :** maquette `Explorer Desktop v3` : contrôles dans le panneau de gauche, titre et grille de cartes à droite, à la place de la carte. La colonne de gauche ne reprend pas la liste d'Explorer que la maquette y laisse.
- **Choix confirmés par Hardy (05/11) :** favoris et récompenses gardés pour Mon espace ; photos après les objectifs principaux (`A-FAIRE` § 1) ; maquettes HTML hors du dépôt (2,5 Mo chacune, `.gitignore`).
- **Écarté :** boutons favoris et récompenses (message « bientôt » seulement) ; la limite de 40 cartes de la maquette (`limites.lieuxParPage` et « Voir plus », D056).
- **Impact :** `06`, `features/explorer/ui/ecran-lieux.tsx`, `controles-depart.tsx`, `features/lieux/ui/liste-lieux-accessibles.tsx`, `app/(app)/nav-basse.tsx`, `A-FAIRE`, fiche E11.

## D068 — Position gardée entre les écrans, durée de cache par type de données, train parti jamais affiché
- **Date :** 05/11/2026
- **En clair :** passer d'Explorer à Lieux ne relance plus la recherche de position ni les appels récents, et un train déjà parti disparaît de l'écran, même si la réponse enregistrée l'annonce encore.
- **Décision :**
  1. **Position** gardée au-dessus des écrans (`FournisseurPosition`), en mémoire seulement : ni stockage du navigateur, ni base, ni journal (règle 5). Redemandée au rechargement de la page ou avec « Ma position ». Compromis accepté par Hardy : elle ne suit pas un déplacement pendant que l'application reste ouverte.
  2. **Durées par type de données** dans `parametres.cache` : `horairesPrevusS` (60 s : réponses avec le prochain train, navigateur, réutilisation et rafraîchissement) ; `donneesStablesS` (600 s : lieux, gares, sources, réutilisation pendant la navigation) ; `horlogeTrainsS` (10 s : voir 3). Le temps réel (P1) aura sa propre durée, sans toucher aux autres.
  3. **Train parti :** la durée de cache n'est pas ce qui protège. L'écran compare l'heure de chaque train à l'heure actuelle (`trainParti`, en secondes de la date de service, y compris après minuit), relue toutes les `horlogeTrainsS` et au retour sur l'onglet. Un train parti disparaît donc en 10 s au plus, quel que soit l'âge de la réponse. La carte annonce « Prochain train : mise à jour… » et non « Plus de train », qui serait faux. Une autre date, choisie exprès, montre sa journée entière.
- **Raison :** constat de Hardy : rechargement à chaque changement d'onglet, mesuré aussi en production. Avant cette décision, le cache du navigateur gardait `/api/destinations` 5 min et `/api/trains` 15 min : un train parti pouvait déjà rester affiché aussi longtemps.
- **Limite :** l'heure vient de l'appareil de l'utilisateur : une horloge fausse fausse la comparaison.
- **Écarté :** une durée de cache plus courte, seule (ne protège ni d'un cache plus ancien, ni du futur cache hors ligne, E14).
- **Impact :** `config/parametres.json` et son schéma, `05` § 3.4 et § 3.8, `06`, `features/localisation/fournisseur-position.tsx`, `lib/dates/heures.ts`, `lib/dates/use-maintenant.ts`, `A-FAIRE`, E14 à vérifier.

## D069 — Explorer gardé en vie entre les écrans, sans aucun appel quand il est caché
- **Date :** 05/11/2026
- **En clair :** une fois ouvert, Explorer reste caché quand on va ailleurs : au retour, la carte et ses points sont déjà là, sans rien recharger.
- **Décision :** `ExplorerPersistant` dans la mise en page de `(app)`, créé à la première visite, caché ensuite (`features/explorer/ui/explorer-persistant.tsx`). Conditions de Hardy : caché, il ne fait aucun appel (`useEcranVisible`, et `useUrlEcran` garde son adresse) ; au retour, il ne se met à jour que si les filtres ou la date ont changé, ou si la durée de réutilisation est dépassée. Un train parti pendant qu'il était caché disparaît dès le retour (D068).
- **Mesure de la mémoire (05/11, production, 390 px, 5 allers-retours, 3 essais, sans carte graphique) :** tas JavaScript après ramassage. Sur Lieux : de 12,6 à 21,2 Mo, et de 1 654 à 12 170 nœuds. Sur Explorer : de 19 à 20,7 Mo. Mémoire de tous les processus du navigateur : sur Lieux, de 710-721 à 725-738 Mo ; sur Explorer, de 841-850 à 761-788 Mo, car la carte n'est plus recréée. La mémoire réelle d'un téléphone n'est pas mesurée : essai de Hardy.
- **Écarté :** `reuseMaps` de react-map-gl seul : 0 tuile, mais retour de 666 à 2 334 ms ; `cacheComponents` de Next.js, qui préserve les écrans avec `<Activity>` d'après sa documentation : non essayé.
- **Limite :** les liens de navigation ne gardent que la gare et la date (D067) : des catégories choisies sur Explorer sont perdues au retour.
- **Impact :** `app/(app)/layout.tsx`, `app/(app)/page.tsx`, `lib/ecran-visible.tsx`, `01` § 3 et § 3 bis, `06`, `A-FAIRE`, parcours `explorer-en-vie.e2e.ts`.

## D070 — Chaque écran retrouve ses filtres quand on revient sur son onglet
- **Date :** 05/11/2026
- **En clair :** les filtres choisis sur Explorer ou sur Lieux sont encore là quand on revient sur cet onglet, sans passer d'un écran à l'autre.
- **Décision :** chaque lien de la navigation retient les filtres de son écran, en mémoire (`filtresDeLUrl`, `lienAvecDepart`). La gare choisie et la date restent communes aux deux écrans. Remplace la limite notée dans D067 et D069.
- **Raison :** demande de Hardy. Aucune position dans les liens (D058) : seuls les filtres connus sont repris.
- **Écarté :** partager les filtres entre les écrans : un filtre choisi sur Lieux changerait Explorer sans qu'on le voie.
- **Impact :** `app/(app)/nav-basse.tsx`, `features/explorer/filtres.ts`, `06`, parcours `explorer-en-vie.e2e.ts`. Aucun changement d'apparence. Perdus au rechargement de la page, car ils sont en mémoire et dans l'adresse de l'écran seulement.
- **Modifié après coup (29/11/2026) :** les catégories et le temps de train sont maintenant communs aux deux écrans ; seuls la distance, « faisable » et la destination restent propres à Explorer — D128.

## D071 — PWA : réseau d'abord, liste explicite des routes gardées, dernière gare pour le hors-ligne
- **Date :** 05/11/2026
- **En clair :** l'application s'installe sur Android et iPhone et reste lisible sans réseau, avec les dernières réponses. Elle ne garde jamais une adresse contenant la position, et sert toujours les données fraîches quand le réseau répond.
- **Décision :**
  1. `@serwist/turbopack` et `serwist` 9.5.13, avec `esbuild` natif (essai de D029). `@swc/core` n'a pas besoin de ses scripts d'installation : refusés dans `allowBuilds`.
  2. **Liste explicite** des routes gardées (`lib/pwa/routes-hors-ligne.ts`), au lieu du cache par défaut de Serwist, qui garde tout `/api/*`. `/api/autour`, `/api/gares/proches`, `/api/geocodage` et toute adresse avec `lat` ou `lon` : jamais (règle 5).
  3. **Réseau d'abord** (`NetworkFirst`, `cache.reseauMaxS` = 4 s), et non `StaleWhileRevalidate` comme le prévoyait `06` § 7 : celui-ci afficherait d'anciens horaires même en ligne, contre D068. Copies : `cache.horsLigneS` (24 h) et `cache.horsLigneEntrees` (50 par cache).
  4. **Dernière gare gardée sur l'appareil** (`localStorage`) : code, nom, commune et coordonnées de la gare, jamais la position de l'utilisateur. Sans elle, Explorer ne saurait pas quoi afficher hors ligne, puisque `/api/gares/proches` n'est pas gardée.
  5. TanStack Query en `networkMode: 'offlineFirst'` : sinon, hors ligne, les requêtes attendent le réseau et n'atteignent jamais le service worker.
  6. **Message de secours** si les scripts ne se chargent pas (`SecoursChargement`) : dans le HTML de départ, visible après 8 s seulement, retiré au démarrage de l'application. Cause : écran blanc du 05/11 sur l'iPhone de Hardy, dû à un `.next` reconstruit pendant que son serveur tournait.
  7. **Icônes provisoires** tirées du logo actuel (`design/icone-provisoire.svg`, `public/icones/`) : Hardy fera le design à la fin.
  8. **Page jamais ouverte, sans réseau :** page « Pas disponible hors ligne » servie par le service worker, avec la navigation et un bouton vers Explorer, au lieu de la page d'erreur du navigateur qui laissait l'application sans issue (gel constaté par Hardy sur iPhone). **Réseau revenu :** cette page interroge `/api/sante` toutes les `cache.verificationReseauS` (5 s) et se recharge quand le serveur répond (l'événement `online` part trop tôt), les données sont redemandées et une position introuvable est redemandée.
- **Vérifié le 05/11 (Chromium) :** aucune erreur d'installabilité d'après le navigateur (Lighthouse n'a plus de catégorie PWA dans les versions récentes : non utilisé) ; mode hors ligne simulé : liste, fiche ouverte et bandeau affichés ; aucune adresse gardée avec une position ; train parti absent hors ligne ; deux builds successifs : la page ouverte continue, et l'ouverture suivante prend la nouvelle version sans erreur de fichier.
- **Non vérifié :** vrai iPhone, vrai Android, autorisation de la position dans l'application installée. La carte n'a pas de fond hors ligne : ses tuiles ne sont pas gardées.
- **Reporté :** invitation discrète à installer (`A-FAIRE`) : ni dans les critères d'acceptation de E14, ni utile tant que l'adresse n'est pas fixe.
- **Écarté :** le cache par défaut de Serwist (garderait la position) ; garder `/api/gares/proches` (règle 5).
- **Impact :** `06` § 7, `05` § 4, `01` § 3 et § 3 bis, `config/parametres.json`, fiche E14, `A-FAIRE`, parcours `pwa.e2e.ts`.

## D072 — Explorer sur mobile : carte sous les filtres, marges des téléphones
- **Date :** 05/11/2026
- **En clair :** sur téléphone, la carte occupe tout l'écran, derrière le logo et les filtres, et plus rien ne touche les bords de l'iPhone. Le grand écran ne change pas.
- **Décision :**
  1. `viewportFit: 'cover'` : la carte peut passer sous l'heure. En haut, `safe-top` respecte la caméra. **En bas, `safe-bottom` ne vaut que `--espace-bas` (5 px), partout** : choix de Hardy, après un premier essai avec toute la marge de l'iPhone (34 px), jugé trop haut. `--hauteur-app` corrige la hauteur annoncée par iOS dans l'application installée, qui laissait une bande vide en bas. Le bandeau hors ligne descend sous la caméra.
  2. Sur mobile, l'en-tête d'Explorer flotte sur la carte, sans fond ; le logo reste sans fond (choix de Hardy). La carte reste utilisable entre les boutons.
  3. `statusBarStyle: 'black-translucent'` : la carte passe sous l'heure et la batterie sur iPhone, avec un léger dégradé (`degrade-statut`) pour les garder lisibles. Android garde sans doute sa barre colorée : à voir sur un vrai téléphone.
  4. Cadrage : la carte centre ses points sous l'en-tête (`masqueEnHaut`), et ses boutons passent en dessous.
  5. Feuille repliée : seule la poignée dépasse, posée sur le menu.
- **Raison :** essai de Hardy sur iPhone. Réversible : retirer `flottant` et `masqueEnHaut` rétablit l'ancien affichage.
- **Vérifié le 05/11 :** Chromium, marges d'iPhone simulées (haut 59 px, bas 34 px), 390 px ; grand écran comparé. **Non vérifié :** vrai iPhone, vrai Android.
- **Impact :** `app/layout.tsx`, `globals.css`, `components/ui/en-tete.tsx`, `features/explorer`, `features/carte`, `06`.
- **Modifié après coup, 06/11/2026 :** choix de Hardy après essai : `--espace-bas` passe de 5 à 16 px ; 24 px sous le pied de la fiche destination (`pb-6`, sans `safe-bottom`).

## D073 — Mention du fond de carte : une ligne, trois liens discrets
- **Date :** 05/11/2026
- **En clair :** la mention de la carte passe sur une ligne, avec des liens qui ne se voient pas, et la mini-fiche se rapproche de la feuille.
- **Décision :**
  1. Texte : `OpenFreeMap © OpenMapTiles © OpenStreetMap`. Les trois restent : OpenFreeMap, OpenMapTiles et OpenStreetMap demandent chacun une mention.
  2. Chaque morceau est un lien (`attributionLiens` de `config/sources.json`) : OpenMapTiles exige le sien, et celui d'OpenStreetMap signale la licence ODbL. Sans couleur ni soulignement, taille inchangée : choix de Hardy, pour ne pas alourdir la carte.
  3. Le schéma refuse des liens qui ne redisent pas exactement `attribution` : deux copies ne peuvent pas diverger.
  4. Mini-fiche à 2 rem de la feuille au lieu de 3 : la mention prend moins de place.
- **Raison :** pages de licence relues le 05/11 (conditions d'OpenFreeMap, licence d'OpenMapTiles, règles d'attribution d'OpenStreetMap). C'est une lecture de ces pages, pas un avis juridique.
- **Écarté :** mention derrière un bouton (i) : OpenMapTiles demande un crédit visible dans un coin de la carte.
- **Impact :** `config/sources.json`, `packages/commun/src/sources.ts`, `features/carte`, `features/explorer`, `02`, `06`. L'écran Sources relit la base : `pnpm etl sources` y met le nouveau texte.

## D074 — Ligne du train à la sélection d'une destination
- **Date :** 06/11/2026
- **En clair :** quand on touche une carte de la liste ou un point, une ligne relie les arrêts du prochain train jusqu'à la destination. Elle est droite entre deux arrêts : ce n'est pas le vrai tracé des rails.
- **Décision :**
  1. La ligne suit **le prochain train direct, celui de la carte** ; le premier du jour s'il n'en reste plus. Autant de segments que d'arrêts réels (demande de Hardy, pour ne pas faire croire à des arrêts qui n'existent pas).
  2. Aucune donnée nouvelle : `passage` donne déjà les arrêts dans l'ordre. Route `/api/trains/arrets`.
  3. Segments droits vers toutes les destinations cachés, à l'essai. Le comportement des points ne change pas.
  4. La ligne peut passer sous la feuille ou la mini-fiche : accepté par Hardy, la carte ne se recentre pas.
  5. Toucher une carte de la liste referme la mini-fiche ouverte : sinon elle montre une autre destination que la ligne (demande de Hardy).
  6. Les couches de la carte ne sont recalculées que si leurs données changent (`useMemo`) : la ligne attendait les autres couches. Mesuré le 06/11, Chromium sans carte graphique, avant / après : premier toucher 2 469 / 1 250 ms, téléphone simulé 3 641 / 2 798 ms. **Non mesuré :** vrai téléphone.
- **Écarté :** le train qui a le plus d'arrêts : la ligne ressemblait plus aux rails, mais pouvait montrer des arrêts que le train proposé ne fait pas. Vrais tracés : données absentes, reportés (`A-FAIRE`).
- **Mesuré le 06/11 :** base locale, depuis Dijon : 121 destinations, dont 50 servies par des trains aux arrêts différents ; tous les arrêts intermédiaires sont déjà des destinations sur la carte.
- **Impact :** `features/trains`, `features/carte`, `features/explorer`, `05` § 3.8 bis, `06`.

---

## D075 — Écran Sources : thèmes, licence des facteurs CO₂ ; Impact CO2 gardé après comparaison
- **Date :** 06/11/2026
- **En clair :** les 26 sources sont rangées en quatre thèmes. Les facteurs CO₂ de l'ADEME ne sont pas en Licence Ouverte comme on l'écrivait : leur réutilisation est permise sans usage commercial, en citant l'ADEME. L'écran le dit, et ne parle plus de données « ouvertes » pour toutes les sources. Après comparaison avec la Base Carbone et les applications du marché, on garde les chiffres d'Impact CO2 : 14 kg contre 2,8 kg pour 100 km, vérifiables par n'importe qui sur le site de l'ADEME.
- **Décision :**
  1. Champ `groupe` obligatoire dans `config/sources.json` (`trains`, `lieux`, `transports`, `carte_calculs`), renvoyé par `/api/sources` : choix de Hardy, 16 des 26 sources sont des réseaux de transport.
  2. `facteurs_co2` : licence « Réutilisation non commerciale », attribution « ADEME — Impact CO2 », `verifie` à vrai. Lu le 06/11 dans les mentions légales d'impactco2.fr (mises à jour le 29/05/2024) : « réutilisation non commerciale et pédagogique », à condition de citer l'ADEME ; pour un usage commercial, « une licence de réutilisation ». C'est une lecture de cette page, pas un avis juridique. **Non trouvé :** la licence de la Base Empreinte elle-même.
  3. Introduction : « construit avec des données publiques », au lieu de « uniquement avec des données publiques ouvertes » de la maquette, devenu faux à cause du point 2.
  4. Date affichée « Relevé le », et non « Mis à jour le » de la maquette : c'est notre chargement ou relevé, pas la mise à jour du producteur.
  5. L'attribution exigée est affichée sur chaque carte de source ; la maquette ne la prévoyait pas (D051).
  6. Adresse `/sources`, séparée de `/a-propos`. Grand écran : à côté du rail, deux colonnes, **sans carte**, contrairement à la maquette (panneau gauche devant la carte) : rien à y montrer et un fond de carte à charger pour rien.
  7. Critère de la fiche E13 aligné sur D051 : sources marquées `affichee`, et non toutes celles de `source_donnees`.
  8. **Facteurs inchangés : Impact CO2 reste la source (choix de Hardy, 06/11).** Le 142 g/km est sa valeur par défaut : voiture thermique moyenne, diesel, usage et fabrication, une personne à bord, modèle 2025 (`Moyenne - Diesel` = 14,23 kg pour 100 km sur son API). À écrire ainsi partout.
  9. **Règle d'honnêteté** (`00` § 2) chiffrée : 14,2 kg seul, 3,6 kg à quatre, 2,8 kg en TER, pour 100 km et par personne.
  10. **Page `/a-propos` construite avant la fin du pitch (Hardy optimisera les textes à la fin) :** seules les sections déjà écrites sont affichées. La comparaison voiture et TER est calculée depuis `parametres.json`. 97 Mt et 69 % restent masqués (`confirme: false`). « Une à deux heures d'organisation » est retiré, faute de source. Les liens des chiffres sont des citations, pas des sources de données de l'application : ils restent dans le fichier de contenu.
- **Comparé le 06/11 :** même calcul partout où la méthode est publiée, distance × facteur moyen par personne. Voiture par personne : SNCF 119 g (TER, usage seul, 1,6 passager) et 108 g (longue distance, 2,2 passagers), Google 148 g, Trainline 116 g (Royaume-Uni). Détail et sources : `LECONS.md`, dossier CO₂.
- **Écarté :**
  - Lien « Sources » dans la mention de la carte (prompt 6) : alourdit la ligne validée en D073. Liste simple sans thèmes : longue à parcourir.
  - **Base Carbone V23.6** (ADEME, Licence Ouverte 2.0) : meilleure licence, mais voiture à 256 g par véhicule (43791) ou 160 g par passager à 1,6 personne (43809), Intercités à 7,50 g au lieu de 8,98 g (archivé dans cette base) et deux tranches pour l'avion. Le jury verrait 25,6 kg dans le pitch et 14,2 kg sur le site de l'ADEME ; tout changer demandait aussi un nouveau calcul et un sélecteur, sans utilité pour la démo. **À reprendre pour commercialiser** (`A-FAIRE`).
  - Page Datagir de l'ADEME (« Licence Ouverte Etalab ») comme justification : elle ne nomme ni Impact CO2, ni version, ni date.
- **Limites :** lecture de pages, pas un avis juridique. Écart entre 142 g et 256 g seulement en partie expliqué : diesel moyen d'un côté, moyenne du parc de l'autre ; la note de méthode d'Impact CO2 n'a pas pu être lue.
- **Impact :** `config/sources.json` et son schéma, `00` § 2, `01` § 3, `02`, `05` § 3.12, `06` § 5, `equipe/pitch.md`, fiche E13, `A-FAIRE`, `LECONS`.

---

## D076 — L'infrastructure passe à Hardy, sur un VPS géré par Coolify ; mise en ligne anticipée
- **Date :** 06/11/2026
- **En clair :** Hardy porte seul l'application et l'infrastructure. Le site part sur un petit serveur géré par Coolify, à l'adresse `wagoo.hardylino.com`, avant la fin du P0. La démo locale reste le filet de sécurité de la soutenance.
- **Décision :**
  1. **Rôles :** l'infrastructure passe des SR à Hardy. `07` écrit des rôles (« responsable infrastructure : Hardy ») et non des noms, pour qu'un coéquipier puisse reprendre le rôle. Le contrat est gardé.
  2. **Hébergement :** un VPS séparé du serveur Coolify des clients, en Docker Compose (`infra/compose.prod.yml`) : 2 cœurs, 4 Go, 40 Go. Mesures : fiche E17.
  3. **Domaine :** `wagoo.hardylino.com`, sous-domaine du portfolio, enregistrement A chez Vercel. Il ne dépend que d'`URL_APP` et du réglage Coolify, pour en changer quand la marque sera validée à l'INPI. L'application n'est pas hébergée sur Vercel.
  4. **Phase 1 anticipée, sans nouvelle étape :** E17 est découpée en phase 1 (en cours) et phase 2 (après le P0). **Pourquoi avancer :** une adresse HTTPS fixe pour tester sur téléphone et la PWA, sans réinstaller à chaque tunnel, et une adresse pour le jury.
  5. **Dockerfile web fait pendant E17 phase 1**, réutilisé par E16. La sortie `standalone` n'est activée que dans l'image (`SORTIE_NEXT`), et `outputFileTracingIncludes` y ajoute ce que lit `migrer.ts` : pas d'étape de copie à maintenir, et `next start` reste utilisable ailleurs.
  6. **Premier chargement depuis un export** plutôt qu'un ETL complet : procédure essayée, `infra/README.md`.
  7. **Ménage :** `guide-SR.md`, `demarrage-SR.md`, `infra/CLAUDE.md` et `infra/JOURNAL.md` supprimés (ils restent dans l'historique Git) ; `travail-en-equipe.md` réduit à GitHub ; tickets I01 à I22 fermés, remplacés par ceux des deux phases.
- **Raison :** l'équipe est réduite à une personne ; Coolify couvre HTTPS, secrets, déploiement automatique et tâches planifiées.
- **Écarté :** héberger l'application sur Vercel ; utiliser le serveur des clients ; un ETL complet pour le premier chargement ; une nouvelle étape dans le plan.
- **Trouvé par l'audit :** la position pouvait entrer dans les journaux quand une requête échouait (règle 5), corrigé en phase 1 ; construction impossible sans variables ; `pg_restore --clean` seul qui plante ; journal d'accès du proxy à laisser coupé. Détail : fiche E17.
- **Impact :** `CLAUDE.md` § 1, § 2, § 6, § 8, § 9, § 12, § 15 ; `01` ; `04` ; `05` ; `07` ; `08` ; `BACKLOG` § 3 et § 6 ; fiches E16, E17 ; `A-FAIRE` ; `infra/README.md` ; `.github/`.

---

## D077 — Chaque mise à jour suit une seule procédure de mise en ligne
- **Date :** 07/11/2026
- **En clair :** l'application est en ligne et le développement continue. Quand Hardy écrit « mets en ligne », Claude Code suit une procédure écrite : il vérifie, publie et contrôle ; Hardy fusionne, clique sur Redeploy et essaie sur l'iPhone.
- **Décision :**
  1. **Référence unique :** `infra/README.md`, section « Mettre en ligne une mise à jour » ; `CLAUDE.md` § 15 n'en garde que l'ordre.
  2. **Déploiement manuel :** une fusion ne change rien en ligne tant que Hardy n'a pas cliqué sur Redeploy (réglage confirmé le 07/11). Les documents seuls ne demandent aucun Redeploy.
  3. **Contrôle scripté :** `infra/scripts/controler-production.sh`, en lecture seule, depuis l'extérieur.
  4. **Retour en arrière :** Revert sur GitHub puis Redeploy ; sauvegarde sur le VPS avant toute migration ou tout chargement de données, car un Revert ne défait pas une migration.
- **Raison :** une personne seule, un site réel, et plusieurs oublis possibles entre GitHub, Coolify et le VPS (D076).
- **Écarté :** déploiement à chaque fusion (une construction sur le VPS même pour un document, et aucune pause avant la mise en ligne) ; bouton *Rollback* de Coolify, jamais essayé sur ce compose ; intégration continue, absente du dépôt, à revoir si le temps le permet.
- **Limites :** retours en arrière et mise à jour avec migration pas encore essayés en production.
- **Impact :** `CLAUDE.md` § 10, § 15, § 16 ; `infra/README.md` ; `07` ; `BACKLOG` ; fiches E13, E14, E17 ; `_MODELE` ; `A-FAIRE`.

---

## D078 — P0 et gel aux dates fixées par Hardy ; essai avant fusion pour tout changement visible
- **Date :** 07/11/2026
- **En clair :** le P0 est fini au plus tard le 22/11 et plus aucune nouvelle fonctionnalité n'entre après le 27/11. Les corrections, le design et les déploiements continuent jusqu'à la soutenance. De gros changements restent à venir, y compris de structure : Hardy les valide avant toute fusion.
- **Décision :**
  1. **Dates :** P0 au plus tard le 22/11, gel des nouvelles fonctionnalités au plus tard le 27/11. Une avance éventuelle va aux P1.
  2. **Après le gel :** corrections, retouches de design et déploiements jusqu'à la soutenance. La démo locale d'E16 doit suivre la dernière version retenue.
  3. **Changement de structure ou de présentation :** plan court validé d'abord, essai sur téléphone avant la fusion, renvoi depuis toute adresse de page changée.
  4. **Réglages Coolify :** déploiement manuel, mises à jour automatiques coupées (elles tournaient chaque nuit à 0 h 24 UTC) jusqu'à la soutenance.
  5. **97 Mt et 69 % affichés**, séparés des 11 %. Formulation : « en 2022 », pas « par an », car le bilan porte sur une seule année.
- **Raison :** le site est réel et Hardy veut garder la main sur chaque mise en ligne ; une mise à jour de Coolify la nuit pourrait casser une démonstration.
- **Source :** communiqué de l'ADEME, texte copié par Hardy (`equipe/pitch.md`) ; `ademe.fr` refuse la lecture automatique. La page du ministère n'est pas citée sur le site : elle rapproche à tort les 11 % des 97 Mt.
- **Remplace en partie :** la « décision de mise en ligne le 25/11 » de `CLAUDE.md` § 8, devenue sans objet (D076).
- **Impact :** `CLAUDE.md` § 8, § 9, § 15 ; `infra/README.md` ; `BACKLOG` § 8 ; fiches E13, E15, E16 ; `equipe/pitch.md` ; `LECONS` ; `A-FAIRE`.

---

## D079 — Finir les étapes prévues avant le design et la structure UI/UX
- **Date :** 07/11/2026
- **En clair :** on termine d'abord tout ce qui est déjà au plan. Hardy enverra ensuite ses changements de design et de structure, pour ne rien abîmer et ne pas refaire une fonctionnalité peut-être déjà prévue.
- **Décision :** ordre : partie fonctionnelle d'E11 et E12, E13, E14, puis E15, E16, E18. Les retouches de design et les changements de structure UI/UX viennent après, à la demande de Hardy. Aucune nouvelle liste ne lui est réclamée d'ici là.
- **Raison :** une nouveauté ajoutée trop tôt risque de casser l'existant ou de doubler ce qui est déjà prévu.
- **À surveiller :** les dates de D078 restent valables. Un gros changement de structure après E15 et E16 obligerait à refaire les contrôles de qualité, l'image et l'export de la démo. Hardy choisira le moment.
- **Impact :** `CLAUDE.md` § 9 ; `BACKLOG` § 8 ; `A-FAIRE` § 1.

---

## D080 — Travailler comme sur un produit : versions, CHANGELOG, intégration continue, test avant correction
- **Date :** 10/11/2026
- **En clair :** Wagoo pourrait être financé par la Région ou repris ; on garde donc la trace de chaque nouveauté, on numérote les mises en ligne, et les tests tourneront tout seuls sur GitHub avant chaque fusion.
- **Décision :**
  1. **Branches :** `main` + une branche par ticket + pull request. Pas de branche `production` : Coolify ne déploie que sur un clic de Hardy (D077, D078).
  2. **`CHANGELOG.md`** à la racine : chaque pull request visible y ajoute une ligne sous « Non publié ». Avant chaque mise en ligne, Hardy relit cette rubrique et décide.
  3. **Versions** MAJEUR.MINEUR.CORRECTIF. **0.1.0** = la mise en ligne du 07/11 (`d1f0206`), marquée après coup par l'étiquette Git `v0.1.0`. Chaque mise en ligne avec nouveautés : mineur suivant. **1.0.0 = le jour du premier client** (Région ou autre), pas la soutenance.
  4. **Avant le P0 du 22/11 :** intégration continue GitHub Actions sur chaque pull request (`pnpm verifier`, tests d'intégration avec un service PostgreSQL + PostGIS, parcours Playwright si possible), fusion bloquée si un test échoue ; règle ESLint qui interdit les imports entre couches. Choix des actions et de la règle : nouvelle décision avant l'installation.
  5. **Règle permanente :** tout bug commence par un test qui le reproduit (et échoue), puis la correction.
  6. **Retouches de design du 23 au 25/11**, après le P0 et avant E15 : l'accessibilité, la performance et les captures du pitch portent ainsi sur l'interface finale. Précise D079.
- **Raison :** Hardy maintient seul l'application ; les tests doivent tourner sans dépendre de Claude Code, et la liste des nouveautés doit pouvoir être montrée à un financeur.
- **Écarté :** branche `production` ou `develop` (une étape de plus à chaque mise en ligne pour une seule personne ; à revoir si une équipe arrive) ; pull requests laissées ouvertes jusqu'au déploiement (conflits entre elles, relecture difficile) ; 1.0.0 à la soutenance.
- **À surveiller :** Hardy fusionne aujourd'hui avec *bypass rules* ; une fois l'intégration continue en place, le contournement sauterait aussi le blocage. À régler avec elle.
- **Impact :** `CHANGELOG.md` ; `CLAUDE.md` § 11, § 15 ; `infra/README.md` § 2 ; `08` § 7 ; `BACKLOG` § 8 ; `A-FAIRE` § 3, § 4.

---

## D081 — Recherche de ville : communes seules
- **Date :** 10/11/2026
- **En clair :** taper « Beaune » ne propose plus que des communes, et plus des rues ou des hameaux du même nom à l'autre bout de la France.
- **Décision :** `/api/geocodage` interroge l'API Adresse avec `type=municipality`, et garde seulement les communes de la réponse. Les gares viennent toujours de la base, en tête. Aucun filtre par région : on peut partir de Paris. La recherche inverse reste sans filtre (D051).
- **Mesure (API réelle, 10/11) :** sur les 10 premiers résultats de « beaune », seuls 2 sont des communes : 6 sont des **rues** homonymes (« Beaune 19290 Sornac ») et 2 des lieux-dits. Retirer les lieux-dits seuls, comme prévu dans `A-FAIRE`, n'aurait donc presque rien changé. Avec le filtre : Beaune, Beaune-la-Rolande, Beaune-d'Allier, Beaune-sur-Arzon, Bligny-lès-Beaune.
- **Écarté :** lieux-dits seuls (rues homonymes conservées) ; communes d'abord, puis le reste (les rues homonymes restaient visibles).
- **Limite acceptée :** on ne peut plus chercher une adresse précise ; la position du téléphone reste précise, et la gare la plus proche de la commune est proposée.
- **Impact :** `lib/external/adresse.ts` et ses tests ; `02` § 3.1 ; `05` § 3.11 ; `A-FAIRE` ; `CHANGELOG.md`.

---

## D082 — « TER Mobigo » seulement si les deux terminus du train sont dans la région
- **Date :** 10/11/2026
- **En clair :** un TER s'appelle « TER Mobigo » quand il part et finit sa course en Bourgogne-Franche-Comté ; sinon on écrit « TER », qui n'est jamais faux.
- **Décision :** `/api/trains` renvoie `terminusEnRegion` : premier **et** dernier arrêt du train entier (pas du trajet demandé) dans la région, calculé en base à partir de `gare.dans_region` (lui-même issu de `region.departements`, contrôlé par l'ETL). Faux si un seul des trajets jumelés sort de la région. L'interface affiche alors `region.nomTer` (`config/parametres.json`, « TER Mobigo ») au lieu de « TER » ; TGV et Intercités ne changent pas.
- **Raison :** les visiteurs reconnaissent le nom affiché sur SNCF Connect (remarque de Hardy du 03/11). Afficher le nom d'une autre région sur son train serait faux ; « TER » ne l'est jamais.
- **Mesures (10/11, base locale, horaires chargés le 31/10) :** 2 553 TER en base : 1 104 « TER Mobigo », 1 449 « TER ». Les horaires SNCF ne donnent pas la région : 2 291 de ces trains sont sous l'exploitant générique « SNCF VOYAGEURS » (`1187`), 262 sous « SNCF Voyageurs BO » (`5733`, lignes de Bourgogne, dont 57 vers Lyon ou Moulins). Dijon → Beaune le 12/11 : K6 et C15 « TER Mobigo », K7 (Lyon – Dijon – Paris) « TER ». Requête : quelques millisecondes, sans écart mesurable sur un essai.
- **Écarté :** gares du trajet demandé (Dijon → Chalon sur un Dijon → Lyon serait devenu Mobigo) ; tout TER partant de la région (Belfort → Mulhouse, sans doute TER Grand Est) ; l'exploitant du fichier (trop peu de trains sous un exploitant régional).
- **Limite acceptée :** les trains Paris ↔ Bourgogne (P15, P31, P34…), très probablement Mobigo, restent « TER ». Pistes dans `A-FAIRE`.
- **Impact :** `config/parametres.json` et son schéma (`region.nomTer`) ; `features/trains` (requête, contrat, libellé) et leurs tests ; `05` § 3.8 ; `A-FAIRE` ; `CHANGELOG.md`.

---

## D083 — Guidage de la localisation refusée, selon l'appareil
- **Date :** 10/11/2026
- **En clair :** si la position est refusée, l'écran explique où l'autoriser, avec les vrais menus de l'iPhone, d'Android ou de l'ordinateur ; le guide s'ouvre tout seul si le second essai échoue aussi.
- **Décision :**
  1. Sous « Autoriser la localisation », un lien repliable « Comment autoriser la localisation ? » ; ouvert tout seul quand une nouvelle demande est encore refusée, avec « La localisation est toujours bloquée ».
  2. Huit cas : iPhone Safari (avec, en plus, le bouton aA), iPhone application installée, iPhone Chrome, Android Chrome, Android application installée (chemin officiel de Google : Chrome › ⋮ › Paramètres › Paramètres des sites › Position, `support.google.com/chrome/answer/142065`), autre navigateur de téléphone (Firefox, Samsung Internet, Edge…), ordinateur, appareil inconnu (texte générique, **jamais** celui de l'ordinateur).
  3. Appareil reconnu **dans le navigateur** (signature, mode installé, écran tactile pour l'iPad qui se dit Mac) par une fonction pure testée ; rien n'est envoyé au serveur ni enregistré.
  4. Tous les textes dans un seul fichier, `features/localisation/contenu-guidage.ts`, pour les corriger sans toucher la logique. « À gauche de l'adresse », jamais « en haut » : sur Android, la barre peut être en bas.
- **Raison :** le 05/11, sur l'iPhone de Hardy, « autorisez-la dans les réglages de votre navigateur » ne suffisait pas : il fallait aussi le service de localisation du téléphone.
- **Écarté :** un seul texte pour tous (le cas de l'iPhone ne passait pas) ; le texte « ordinateur » pour un appareil inconnu.
- **Limites :** noms des menus écrits pour iOS 18 et Android 14, sans Android pour essayer ; textes iPhone vérifiés par Hardy avant la fusion, textes Android pendant E14 (`A-FAIRE`).
- **Impact :** `features/localisation` (`appareil.ts`, `contenu-guidage.ts`, `ui/guidage-localisation.tsx`, `ui/ecran-sans-position.tsx`) et leurs tests ; parcours `explorer.e2e.ts` ; `06` § 3 ; `A-FAIRE` ; `CHANGELOG.md`.

---

## D084 — Barre du trajet et recherche de destination ; en-tête repliable à suivre
- **Date :** 11/11/2026
- **En clair :** en haut d'Explorer, une barre d'une ligne, « Autour de Dijon → Où aller ? », ouvre une feuille pour choisir d'où l'on part et chercher une destination. On ne voit alors que les destinations trouvées. Ensuite, l'en-tête se repliera pour laisser la place à la carte.
- **Décision :**
  1. **Barre du trajet** (variante C, après comparaison sur maquette des variantes A, en haut, et B, dans la liste) : un seul bouton, deux parties, **une seule ligne** (règle de Hardy). Le départ se coupe avec « … », la destination reste entière.
  2. *Remplacé sur téléphone le 12/11 par D085 (page « Trajet » plein écran) ; ordinateur inchangé.* **Deux feuilles, comme sur la maquette** (essai de Hardy sur téléphone le 11/11) : le départ ouvre « D'où partez-vous ? », celle d'avant ; la destination ouvre « Où allez-vous ? », sans clavier tant que le champ n'est pas touché. *Modifié le 11/11 après l'essai de Hardy :* elle n'est plus ouverte à sa hauteur maximale mais se comporte comme « D'où partez-vous ? » : hauteur de son contenu, posée sur le clavier (une hauteur fixe, essayée, faisait monter la feuille vide en haut de l'écran avec le clavier), et « Afficher » suit la liste au lieu d'être collé en bas (il l'écrasait) ; un indicateur de défilement, dans toutes les feuilles, signale les résultats cachés sous le clavier ; le choix d'une destination s'applique une fois la feuille sortie de l'écran (le filtrage bloquait le téléphone ~0,7 s pendant la glissade, mesuré dans le parcours). Les destinations trouvées s'affichent sous le champ pendant la frappe, triées par temps de trajet, et « Afficher les x destinations » reste collé en bas. Ensuite, la feuille de résultats monte au plus haut, sous les catégories, et défile jusqu'à la première destination trouvée, centrée. Une feuille unique « Votre trajet » (De / À), essayée d'abord, a été écartée : clavier ouvert d'emblée, résultats à faire défiler, titre différent de la maquette.
  3. **Recherche** : sans accents ni majuscules, début de mot, sur la ville, la commune et toutes les gares ; parmi les résultats des filtres actuels ; jamais de nouvel appel à l'API ; jamais de changement de la gare de départ. **Texte tapé** (`?recherche=`) : tous les noms qui commencent par lui. **Destination touchée** (`?destination=<UIC>` en plus) : elle seule. Une règle « nom exact » a été essayée puis écartée : avec elle, « besancon » perdait Besançon Franche-Comté TGV, et « Afficher les 2 » n'en aurait montré qu'une.
  4. *Remplacé le 12/11 par D086 (en-tête allégé, date dans « Filtres ») : il n'y a plus d'en-tête repliable ni de bouton sur la carte.* **En-tête repliable**, PR suivante : sur téléphone, seule la rangée des catégories reste ; un bouton sur la carte, au-dessus de « Recentrer », fait redescendre le reste, avec une pastille ; sur ordinateur, l'en-tête reste ouvert.
  5. **Fait maintenant**, et non du 23 au 25/11 (D080) : la recherche en dépend, et Hardy l'a choisi le 11/11.
- **Raison :** une sortie trouvée vite, sans prise de tête ; les réglages fins pour qui les veut. Pour une application de train, la recherche de destination est attendue en haut (SNCF Connect, Trainline).
- **Écarté :** variante A (départ et destination côte à côte, sur deux lignes en 390 px) ; variante B (champ dans la liste, découvert tard) ; une loupe dans le titre de section (trop discrète).
- **Impact :** `features/explorer` (`recherche-destination.ts`, `contenu-trajet.ts`, `liste-destinations.ts`, `filtres.ts`, `defilement-destination.ts`, `ui/barre-trajet.tsx`, `ui/feuille-destination.tsx`, `ui/trajet-explorer.tsx`, `ui/ecran-explorer.tsx`, `ui/resultats-explorer.tsx`) ; `features/destinations/ui/section-destinations.tsx` ; `features/localisation/ui/feuille-depart.tsx` (`ChoixDepart`) ; `components/ui/feuille.tsx` (`apresFermeture`) ; `components/ui/indicateur-defilement.tsx` et `lib/defilement.ts` ; jetons `--indicateur-defilement-*` de `globals.css` ; `features/destinations/ui/carte-destination.tsx` (`data-destination`) ; `06` § 3 ; `GLOSSAIRE` ; `A-FAIRE` ; `design/prompts-ecrans.md` (prompts 11 et 12) ; `CHANGELOG.md`.

## D085 — Page « Trajet » plein écran sur téléphone, à la place des deux feuilles du trajet
- **Date :** 12/11/2026
- **En clair :** sur téléphone, « Autour de Dijon » et « Où aller ? » ouvrent une seule page qui couvre tout l'écran, avec les deux champs en haut. Le clavier ne bouscule plus rien : il passe par-dessus le bas de la liste. La barre du trajet ne change pas.
- **Décision :**
  1. **Contenant** : `components/ui/page-plein-ecran.tsx`, une couche fixe superposée (portail dans `body`), sans route. Toujours montée, cachée (`inert`, transparente) quand elle est fermée : le champ peut ainsi prendre la main **dans** le toucher qui l'ouvre, seule façon d'ouvrir le clavier de l'iPhone (`ouvrirPage`). **Fondu** à l'ouverture et à la fermeture, rien ne glisse ; la hauteur suit la zone que le clavier ne cache pas (`visualViewport`). *Modifié le 12/11 après l'essai de Hardy sur iPhone :* le fond couvre toujours tout l'écran, seul le contenu se cale sur cette zone (`placement-page.ts`). iOS annonce la hauteur finale du clavier dès le début de sa montée : quand la page entière se raccourcissait, l'écran du dessous se voyait sous elle, à la place du clavier, jusqu'à son arrivée (même défaut, plus discret, sur SNCF Connect). Aucun calcul lourd : deux valeurs de style recalculées à chaque `resize` ou `scroll` du `visualViewport`, rien pendant la frappe.
  2. **Page fixe** : un geste qui n'a rien à faire défiler (hors de la liste, liste trop courte, liste déjà en haut ou en bas dans le sens du doigt) est annulé (`touchmove` en `passive: false`), et le fond ne défile plus. Décision dans une fonction pure testée (`lib/blocage-geste.ts`).
  3. **Contenu** (maquette Explorer mobile v4) : « ← Retour », champs Départ et Destination reliés par la ligne du logo, zone du bas selon le champ actif. Départ : « Ma position », gares proches, villes tapées (D081). Destination : « En train direct depuis… », « Voir toutes les destinations » (ferme sans choisir), « Les plus proches en train » (`parametres.recherche.destinationsProchesMax`), compteur puis « Afficher » sous le champ, résultats triés par temps.
  4. **Enchaînement** (`enchainement-trajet.ts`) : un choix dans un champ fait passer le curseur à l'autre s'il est vide (dans le même toucher : le clavier reste ouvert) ; les deux remplis, la page se ferme ; « Retour » garde ce qui est choisi. Un nouveau départ sans train direct vers la destination choisie l'efface et le dit dans la page. Le filtrage de la liste et de la carte s'applique après le fondu (D084).
  5. **Hors champ** : ordinateur inchangé (feuilles de D084) ; écran Lieux : *ajouté le 12/11*, le bouton de départ ouvre la même page, réduite au champ Départ (`ui/page-depart.tsx`, `ChampsTrajet` sans destination) ; un départ choisi la ferme ; barre, feuilles « Date » et « Filtres » inchangées ; position refusée : l'écran actuel d'Explorer reste.
- **Raison :** une feuille partielle avec un champ et une liste qui se remplit se dispute l'écran avec le clavier de l'iPhone : feuille poussée en haut, liste coupée, sortie saccadée. Trois essais sur feuille (hauteur fixe à 250 px du haut, hauteur fixe aux filtres avec `repositionInputs` coupé, feuille agrandie à tout l'écran) ont échoué le 11/11 : `vaul` suit le clavier et recalcule pendant la glissade. Google Maps et SNCF Connect ouvrent une page entière.
- **Écarté :** une vraie route Next.js (animation de sortie et retour à Explorer plus compliqués, pour le même écran) ; le champ invisible qui « amorce » le clavier (inutile quand le vrai champ existe déjà).
- **Impact :** `components/ui/page-plein-ecran.tsx`, `components/ui/placement-page.ts` ; `lib/blocage-geste.ts`, `lib/use-zone-visible.ts` ; `features/explorer` (`use-page-trajet.ts`, `enchainement-trajet.ts`, `recherche-destination.ts` : tri par temps et `plusProches`, `contenu-trajet.ts`, `ui/page-trajet.tsx`, `ui/champs-trajet.tsx`, `ui/zone-depart.tsx`, `ui/zone-destination.tsx`, `ui/trajet-explorer.tsx`, `ui/ecran-explorer.tsx`) ; `config/parametres.json` et son schéma (`recherche`) ; `06` § 3 ; `GLOSSAIRE` ; `CHANGELOG.md`.

## D086 — En-tête allégé : la date passe dans « Filtres »
- **Date :** 12/11/2026
- **En clair :** sur téléphone, l'en-tête d'Explorer et de Lieux n'a plus que deux rangées : le trajet (ou « Autour de… » sur Lieux), puis les catégories avec « Filtres ». Le logo et le bouton date disparaissent ; la date se choisit dans « Filtres ». Quand ce n'est pas aujourd'hui, une pastille le montre devant les catégories.
- **Décision :**
  1. **En-tête** (`components/ui/en-tete.tsx`) : la rangée du logo est cachée sur téléphone, gardée sur ordinateur (seule place de la marque). Le bouton date est retiré partout, ordinateur compris (choix de Hardy : une seule façon de choisir la date ; l'ordinateur pourra être revu plus tard).
  2. **« Filtres »** (`ui/feuille-filtres.tsx`, maquette « Explorer Mobile v5 ») : section **« Quand ? »** en premier, 4 cases sur 2 colonnes (libellé et date en petit) : Aujourd'hui, Demain, Ce week-end, Choisir une date (icône calendrier). « Choisir une date » montre le calendrier **dans la même feuille**, titre « Choisir une date » et « Retour » ; une date validée revient aux filtres. Sur Lieux : « Quand ? » et la durée seulement. Logique de date et calendrier inchangés (`date.ts`, `ui/calendrier.tsx`).
  3. **Date autre qu'aujourd'hui, visible à trois endroits** : pastille avant « Tout » (icône, date, ✕, style d'une catégorie active ; la toucher revient à aujourd'hui ; nom « Date : Demain. Revenir à aujourd'hui ») ; +1 au compteur de « Filtres », et « Réinitialiser » remet la date ; fin des titres « En train direct depuis Dijon-Ville · ce week-end » et, sur Lieux, « … en train direct depuis Dijon-Ville · demain. » (`dateChoisie`, `suffixeDate`).
  4. **Inchangé :** la barre du trajet et la page « Trajet » (D085), les filtres gardés entre les onglets (D070, la date en fait partie), la feuille « Quand ? » et la bascule Samedi / Dimanche de la fiche destination, le texte « Voir les sorties » (la maquette dit « Afficher N sorties » : pas repris, à revoir avec Hardy).
- **Raison :** moins de bruit à l'arrivée, sans cacher le départ ni ajouter un bouton caché sur la carte. Le plan « en-tête repliable » de D084 aurait caché la barre du trajet et demandé un bouton de plus pour la retrouver. Maquette demandée par Hardy, appliquée aussi à Lieux (oubli de la maquette).
- **Écarté :** l'en-tête repliable de D084 (point 4) ; garder le bouton date sur ordinateur (deux façons de faire la même chose).
- **Impact :** `components/ui/en-tete.tsx` ; `features/explorer` (`date.ts`, `filtres.ts`, `ui/feuille-filtres.tsx`, `ui/rangee-filtres.tsx`, `ui/ecran-explorer.tsx`, `ui/ecran-lieux.tsx`, `ui/resultats-explorer.tsx`) ; `features/destinations/ui/section-destinations.tsx` ; `features/lieux/ui/liste-lieux-accessibles.tsx` ; parcours `date-filtres.e2e.ts`, `explorer-en-vie.e2e.ts`, `lieux.e2e.ts` ; `06` § 3 ; `A-FAIRE` ; `BACKLOG` ; `CHANGELOG.md`.

## D087 — Cadrage de la carte : 16 minutes de train au départ, centrage sur la destination choisie
- **Date :** 12/11/2026
- **En clair :** à l'ouverture, la carte montre les environs proches de la gare de départ (depuis Dijon : de Mâlain à Genlis) au lieu de toutes les destinations à moins d'une heure. Quand on choisit une destination, la carte se centre sur sa gare ; en effaçant la recherche, elle revient au cadrage de départ.
- **Décision :**
  1. **Premier cadrage :** `carte.dureeCadrageMin` passe de 60 à **16** min (mesuré le 12/11 dans les vraies données, depuis Dijon le 18/11 : Genlis 10 min, Mâlain 16 min ; 56 destinations sur 121 étaient à moins d'une heure). Garde-fou inchangé : moins de 3 destinations dans ce temps, la carte les cadre toutes.
  2. **Destination choisie** (recherche ou toucher dans la liste, `filtres.destination`) : la carte se centre sur sa gare, au zoom `carte.zoomDestination` (**13**, réglé à l'œil par Hardy sur iPhone). Effacer la recherche revient au premier cadrage ; « Recentrer » ramène sur la destination tant qu'elle est choisie (préférence de Hardy).
  3. **Marges du cadrage** (`margesVerticales`) : limitées à la place de la carte, au moins `2 × MARGE_PX` de carte visible ; remises à zéro avant chaque cadrage. *Bug trouvé par Hardy sur iPhone :* feuille des résultats montée, les marges dépassaient la carte et MapLibre ne cadrait plus, sans erreur ; `easeTo` gardait aussi ses marges en mémoire.
- **Raison :** une carte d'arrivée trop éloignée montre beaucoup de points et peu de lieux ; les environs proches donnent envie d'une sortie tout de suite. La première étape de la carte de la maquette v6 (`A-FAIRE` : badges et section « À deux pas » ensuite).
- **Écarté :** cadrer par un rayon en kilomètres (le temps de train s'adapte à chaque ville de départ).
- **Impact :** `config/parametres.json` et son schéma (`carte.zoomDestination`) ; `features/carte/geometrie.ts` (`centreDestination`, `margesVerticales`) ; `features/carte/ui/carte-explorer.tsx` ; `features/explorer/ui/resultats-explorer.tsx` ; parcours `carte-cadrage.e2e.ts` ; `CHANGELOG.md`.

## D088 — Bulle du nombre de lieux à pied sur chaque gare de la carte
- **Date :** 13/11/2026
- **En clair :** sur la carte d'Explorer, chaque gare de destination a une petite bulle avec le nombre de lieux à voir à pied depuis la gare, dans les catégories choisies. Toucher la gare détaille ce nombre par catégorie.
- **Décision :** bulle **à côté** du point de la gare, sans le recouvrir ni changer son style (demande de Hardy) ; nombre = somme de `lieuxParCategorie`, déjà filtré par l'API selon les catégories (avec un filtre, un lieu peut compter dans deux catégories, D060) ; pas de bulle à 0 ; nom accessible « …, 12 lieux à pied depuis la gare » ; mini-fiche : « 12 lieux à voir à pied depuis la gare » et les pastilles par catégorie (composant partagé `PastillesCategories`). Carte principale seulement. Design des bulles à affiner plus tard.
- **Raison :** montrer l'attrait de chaque destination sans rien chercher (maquette v6, point b).
- **Écarté :** remplacer le point par la bulle (maquette) : Hardy veut garder les points des gares intacts.
- **Impact :** `features/carte/ui/marqueurs-carte.tsx`, `mini-fiche.tsx` ; `features/destinations/presentation.ts` (`totalLieux`) ; `ui/pastilles-categories.tsx` ; parcours `explorer.e2e.ts` ; #110.

## D089 — Section « Près de vous » et mode destination
- **Date :** 13/11/2026
- **En clair :** « À deux pas de vous » devient « Près de vous » (ou « Près de la gare de Beaune » si l'on part d'une autre gare). Quand on choisit une destination, la section passe en bas, autour de sa gare ; la carte « Votre gare » donne le train vers elle ; « Filtres » ne garde que la date.
- **Décision :**
  1. **Titre :** « Près de vous » (position) ou « Près de la gare de <départ> » ; « à moins de <distance> » à droite. « À deux pas » était faux avec un rayon de 10 km.
  2. **Destination choisie :** section « Près de la gare de <destination> » **après** la liste, lieux du périmètre fixe des gares (`rayons.lieuxGareM`, choix A) dans les catégories choisies, aussi sur la carte ; aucune section hors région.
  3. **« Votre gare » :** prochain train vers la destination choisie, « aucun aujourd'hui → Beaune » s'il n'y en a plus.
  4. **« Filtres » en mode destination :** seulement « Quand ? » et les boutons ; « Réinitialiser » ne remet à zéro que la date ; le compteur ne compte pas les filtres cachés. Les catégories ne changent pas. Filtre renommé « Distance autour de vous ».
- **Raison :** une destination choisie change de mode : on ne cherche plus où aller, et les filtres qui choisissent une destination ne servent plus (comme les applications de trajet). Griser avec une phrase d'information a été essayé sur iPhone : Hardy l'a trouvé trompeur.
- **Écarté :** griser les filtres avec leur information (essayé) ; appliquer « Distance » autour de la destination (change la fonction du filtre, refusé par Hardy) ; deux valeurs par défaut pour la distance.
- **Impact :** `features/explorer/pres-de.ts`, `filtres.ts` (`nombreFiltres`, `libelleRayon`), `contenu-trajet.ts`, `ui/resultats-explorer.tsx`, `ui/feuille-filtres.tsx` ; `features/lieux/hooks.ts` (`useLieuxGare` avec catégories) ; parcours `pres-de.e2e.ts` ; `06-interface.md` 1.22 ; #111.

## D090 — Lieux hors du périmètre des gares : c2 remplacée par un audit
- **Date :** 13/11/2026
- **En clair :** on n'affiche pas seulement les lieux à 1,5 km des gares : des lieux superbes en seraient exclus (retour d'un testeur : le château de Mâlain, à 2 178 m à pied de sa gare). La suite de la carte se décidera après un audit.
- **Décision :** la partie c2 prévue (icônes au zoom fort, limitées aux lieux du périmètre) n'est **pas** faite. Le périmètre reste à 1,5 km pour l'instant. Audit d'abord, sans code : la base contient-elle les lieux éloignés des gares, combien, et les options pour montrer tous les lieux de la zone affichée, des bulles qui se divisent au zoom puis des icônes, le temps à pied et à vélo de chaque lieu, et un filtre « Accès depuis la gare : À pied · À pied ou à vélo · Tout ».
- **Raison :** une application de tourisme ne doit pas cacher des lieux importants pour une question de distance à pied ; on dit plutôt comment y aller.
- **Écarté :** élargir seulement le périmètre (2 km ne suffit pas pour Mâlain, et la marche devient longue) ; c2 limitée au périmètre (sera remplacée par les bulles).
- **Impact :** `A-FAIRE.md` ; prochaine session.

## D091 — Section `acces` : 2 km à pied, aires de jeux à 1 km, piscines retirées, action « inclure »
- **Date :** 13/11/2026
- **En clair :** un lieu est « à pied » d'une gare jusqu'à 2 km (au lieu de 1,5 km). Les piscines ne sont plus chargées, les aires de jeux ne comptent qu'à 1 km d'une gare ou de l'utilisateur. Tous ces réglages sont réunis dans une seule section de `parametres.json`, et un lieu précis peut être ajouté à la main.
- **Décision :**
  1. **Section `acces`** de `parametres.json` : `rayonPiedM` (2 000), `rayonVeloM` (6 000), `vitessePiedKmH` (4,5, inchangée), `vitesseVeloKmH` (15), `coefDetour` (1,3), `rayonAiresDeJeuxM` (1 000), `sousCategoriesAiresDeJeux`, `sousCategoriesRetirees` (piscine, centre aquatique). `marche`, `velo`, `rayons.lieuxGareM` et `lieux.ongletLieux.sousCategoriesRetirees` y sont **déplacés**, pas copiés (règle 3). Documentation : `04` § 2.
  2. **Piscines et centres aquatiques non chargés** à l'import (le filtre de l'onglet Lieux devient inutile, retiré) ; parcs aquatiques et baignades gardés. *Modifié après coup (D093) :* ne pas les charger les supprimait de la base ; ils sont maintenant chargés et masqués.
  3. **Aires de jeux** : `lieu_gare` à 1 km au plus ; « Près de vous » (`/api/autour`) à 1 km au plus de la position. Contrôle à l'import.
  4. **`corrections_manuelles.csv`** : action `inclure` (un lieu écarté par les règles est gardé avec la catégorie donnée) ; les corrections passent avant les règles automatiques, et un changement de `sousCategoriesRetirees` recharge la source (empreinte).
  5. **`niveauAcces`** (fonction pure) : « pied », « vélo » ou « loin », pour la carte à venir.
- **Raison :** D090 ; préparer la carte de tous les lieux sans changer le sens de `lieu_gare` (« à pied »). Le niveau d'accès par rapport à la gare desservie en train direct depuis le départ sera calculé sur le téléphone, à partir de la liste des destinations déjà chargée.
- **Écarté :** étendre `lieu_gare` à 6 km avec un niveau d'accès (risque d'afficher « à pied » des lieux à 6 km dans les écrans existants) ; un nouveau fichier `curation-lieux.json` (doublon de `corrections_manuelles.csv`) ; 4 km/h (changerait tous les temps affichés).
- **Mesures (base locale, 13/11) :** 94 piscines et centres aquatiques écartés (1 gardé par une correction manuelle, l'Espace Aquatique Amphélia) ; 2 243 lieux à pied d'une gare (2 568 lignes, 2 000 m au plus) contre 2 071 ; 225 aires de jeux reliées (986 m au plus) sur 2 091.
- **Impact :** `config/parametres.json`, `packages/commun/src/parametres.ts` ; `apps/web/src/lib/geo/distances.ts` ; `features/lieux/server/requetes.ts`, `service.ts`, `requetes-accessibles.ts`, `schemas.ts` ; `etl/src/transformations/corrections.ts`, `datatourisme.ts`, `osm.ts`, `lieux.ts`, `rattachements.sql` ; `etl/src/sources/lieux.ts`, `datatourisme.ts`, `osm.ts` ; `etl/src/chargement/corrections.ts`, `rattachements.ts`, `transport-local.ts` ; échantillon (`db/echantillon/`) ; tests ; `03`, `04`, `05`, `GLOSSAIRE`.

## D092 — Carte de tous les lieux en bulles, tri des lieux pauvres loin des gares
- **Date :** 13/11/2026
- **En clair :** la carte montre tous les lieux de la région, regroupés en bulles avec leur nombre, qui se divisent en zoomant jusqu'aux icônes. Loin des gares, on ne montre pas les fiches OpenStreetMap vides (sans description, photo, label ni article Wikipédia), sauf les musées et les abbayes. Rien n'est supprimé de la base : on choisit seulement ce qu'on montre.
- **Décision :**
  1. **`/api/carte/lieux`** : tous les lieux, en tableaux courts, en cache, compressés (≈ 180 Ko) ; regroupement natif de MapLibre côté téléphone ; icônes de catégorie dessinées dans la carte (même dessin, couleurs des tokens). Réglages : `acces.bullesRayonPx` (45), `acces.bullesZoomMax` (12), réglés par Hardy sur iPhone. *Modifié après coup (D098) :* plus de compression par la route (`repondreCompresse` retirée) : Next.js 16.4.5 retire l'en-tête `Content-Encoding` et le corps arrivait illisible ; la compression est faite par le proxy de production.
  2. **La bulle par gare (D088) est retirée de la carte** ; son nombre reste dans la mini-fiche de la gare. *Modifié après coup (D094) :* la carte ne montre plus tous les lieux, mais ceux autour de soi et des gares de destination.
  3. **Tri** : `acces.lieuxPauvresSources` (osm) × `acces.lieuxPauvresCategories` (patrimoine), sans aucune ligne `lieu_gare` ; `acces.lieuxPauvresToujoursGardes` (musée, abbaye). Un lieu manquant signalé par un utilisateur s'ajoute avec `inclure` (D091).
  4. **`lieu.wikipedia`** (migration `0014`) : tag OSM `wikipedia`, compté comme signe d'intérêt ; Wikidata non (présent sur presque tous les monuments historiques, importé en masse).
- **Raison :** D090 (ne plus cacher des lieux à cause du périmètre). Essai de Hardy sur iPhone : fluide, mais saturé de patrimoine. Mesures du 13/11 : 8 733 lieux sur la carte, 7 459 après le tri ; 1 943 lieux OSM avec un article Wikipédia.
- **Écarté :** Wikidata comme signe d'intérêt (le tri ne servirait presque à rien : 739 lieux retirés au lieu de 1 341) ; chargement par zone affichée (bulles qui sautent, pas de hors-ligne) ; supprimer des lieux de la base.
- **À suivre :** Hardy envisage de revenir aux lieux autour de chaque gare, avec un cercle à pied et un cercle vélo autour de la destination choisie (`A-FAIRE`).
- **Impact :** `config/parametres.json`, `packages/commun/src/parametres.ts` ; `apps/web/src/app/api/carte/lieux/route.ts`, `lib/http/reponse.ts` (`repondreCompresse`), `lib/db/schema.ts` ; `features/lieux/server/requetes-carte.ts`, `service.ts`, `schemas.ts`, `hooks.ts` ; `features/carte/couleurs.ts`, `icones-categories.ts`, `ui/couche-lieux.tsx`, `ui/carte-explorer.tsx`, `ui/marqueurs-carte.tsx`, `ui/mini-fiche.tsx` ; `etl/src/transformations/osm.ts`, `lieux.ts`, `chargement/lieux.ts` ; `db/migrations/0014_lieu_wikipedia.sql` ; échantillon ; tests ; `03`, `04`, `05`, `06`, `GLOSSAIRE`.

## D093 — Lieux masqués : gardés en base, cachés des écrans
- **Date :** 13/11/2026
- **En clair :** les piscines ne sont plus effacées de la base : elles y restent, mais aucun écran ne les montre. Règle de Hardy : on ne supprime jamais un lieu, on choisit seulement ce qu'on montre.
- **Décision :** colonne `lieu.masque` (migration `0015`), calculée à l'import d'après `acces.sousCategoriesMasquees` (renommé depuis `sousCategoriesRetirees`) ; une correction manuelle (`inclure`, `reclasser`) passe avant. Les écrans l'ignorent à trois endroits : `lieu_gare` (donc les nombres par gare, l'onglet Lieux, la fiche destination), « Près de vous », la carte. La fiche d'un lieu masqué reste lisible par son adresse.
- **Raison :** erreur de D091 : « non chargé » à l'import voulait dire « supprimé » au rechargement (94 lieux effacés de la base locale). Hardy voulait seulement les retirer de la vue.
- **Écarté :** filtrer par sous-catégorie dans chaque requête, sans colonne (perdrait la priorité des corrections manuelles).
- **Mesures (base locale, 13/11) :** 95 piscines et centres aquatiques en base, 94 masqués (l'Espace Aquatique Amphélia, reclassé à la main, reste visible) ; aucun lien d'un lieu masqué vers une gare ; 2 243 lieux à pied, inchangé.
- **Impact :** `config/parametres.json`, `packages/commun/src/parametres.ts` ; `apps/web/src/lib/db/schema.ts`, `db/migrations/0015_lieu_masque.sql` ; `etl/src/transformations/corrections.ts`, `lieux.ts`, `rattachements.sql` ; `etl/src/sources/lieux.ts`, `etl/src/chargement/lieux.ts` ; `features/lieux/server/requetes.ts`, `requetes-carte.ts`, `requetes-accessibles.ts` ; échantillon ; tests ; `03`, `04`.

## D094 — Carte : les lieux autour de soi et autour des gares de destination
- **Date :** 14/11/2026
- **En clair :** la carte ne montre plus tous les lieux de la région, mais ceux autour de soi (à la distance choisie dans « Filtres ») et ceux à pied de chaque gare où l'on peut aller en train direct. Les bulles sont décalées pour que le point d'une gare ne cache pas leur nombre.
- **Décision :**
  1. **Sans destination choisie** : lieux à `rayon` (filtre « Distance autour de vous ») de la position, ou de la gare de départ choisie, **et** lieux à pied (`lieu_gare`, `acces.rayonPiedM`) de chaque gare de destination affichée (après filtres : temps de train, date…). **Destination choisie** : seulement ses lieux ; « Filtres » réduit à « Quand ? » (D089).
  2. `/api/carte/lieux?lat&lon&rayon&gares` : zone point et/ou gares, sans limite de nombre ; avec une position, jamais en cache (règle 5). La carte ne charge plus toute la région.
  3. Bulles, icônes, tri des lieux pauvres et lieux masqués : inchangés (D092, D093). Réglages de Hardy sur iPhone : `bullesRayonPx` 37, `bullesZoomMax` 13, `bullesDecalagePx` [20, -5] (cercle et nombre décalés, icônes à leur place exacte).
- **Raison :** la carte de tous les lieux (D092) était pénible à regarder, et le filtre de distance n'y avait plus d'effet. Une carte vide ferait croire qu'il n'y a rien à voir : les lieux des gares de destination gardent l'esprit « ce qu'on fait en descendant du train » (Hardy, 13–14/11).
- **Écarté :** tous les lieux de la région (D092, point 1) ; seulement les lieux autour de soi (carte vide autour des destinations) ; cercles dessinés autour de soi (trop d'informations pour l'instant) ; dessiner les points des gares dans la carte sous les bulles (trop de parcours à refaire avant le gel).
- **Impact :** `config/parametres.json`, `packages/commun/src/parametres.ts` ; `apps/web/src/app/api/carte/lieux/route.ts` ; `features/lieux/schemas.ts`, `hooks.ts`, `server/requetes-carte.ts`, `server/service.ts` ; `features/carte/ui/carte-explorer.tsx`, `couche-lieux.tsx` ; `features/explorer/ui/resultats-explorer.tsx` ; tests ; `04`, `05`, `06`.

---

## D095 — Performance de la carte : JIT coupé, lieux demandés sans attendre la carte
- **Date :** 16/11/2026
- **En clair :** les bulles de la carte arrivaient plusieurs secondes après la carte. Deux causes, deux corrections, chacune annulable seule : la base perdait son temps à « compiler » la requête, et l'application attendait toute la carte avant de demander les lieux.
- **Mesures (16/11, base locale, Dijon, 101 gares de destination ; navigateur qui imite un iPhone) :**
  - `/api/carte/lieux` : 750 à 1 100 ms, dont 641 ms de compilation JIT de PostgreSQL sur 727 (`EXPLAIN ANALYZE`) ; sans JIT, 58 ms. Point seul : 18 ms ; gares seules : 84 ms.
  - Demande des lieux partie après toutes les tuiles et les icônes : réponse reçue à 3,7–4,7 s (PC), 18–21 s (processeur ralenti ×4, 4G). Après correction : 1,0–1,2 s et 3,9–4,9 s (un passage froid et un chaud par cas).
  - **Comparaison de référence** (deux versions construites côte à côte, 5 chargements froids alternés, médiane) : requête côté serveur 489 → 50 ms ; lieux reçus 3,98 → 1,11 s sans ralentissement, 10,3 → 4,6 s processeur ×4 + 4G. Les premiers chiffres ci-dessus ne reposaient que sur un passage (L65).
- **Décision :**
  1. Connexions de l'application avec `jit=off` (`options` du pool, `lib/db/client.ts`) : aucune migration, l'ETL n'est pas touché. Retour en arrière : retirer `options`.
  2. `useLieuxCarte` appelé dans `resultats-explorer.tsx` (chargé tout de suite) et non plus dans la carte (chargée à part) : la demande part dès que la liste des destinations est connue, une seule fois. Seul l'affichage des bulles attend la carte.
- **Raison :** carte lente sur l'iPhone de Hardy (14/11) ; parcours de la carte instables sous la charge.
- **Écarté :** réécrire la requête en `UNION` (le JIT seul expliquait 88 % du temps) ; relever `jit_above_cost` sur le serveur (réglage hors dépôt, à refaire en production).
- **Reste à mesurer :** le téléphone calcule beaucoup pendant l'affichage (tâches longues jusqu'à 1,3 s avec le processeur ralenti) ; le code de la carte (267 Ko) est demandé tard. Les parcours `carte-cadrage.e2e.ts:49` et `explorer.e2e.ts:194` échouent parfois, avant comme après (3 sur 8 sur `main`, 2 sur 8 ici).
- **Impact :** `apps/web/src/lib/db/client.ts` ; `features/lieux/hooks.ts` ; `features/carte/ui/carte-explorer.tsx` ; `features/explorer/ui/resultats-explorer.tsx` ; tests `base-jit.integration.test.ts`, `carte-chargement.e2e.ts`.

---

## D096 — Trajet vers la gare de départ : plus de vélo sans preuve, « Voir l’itinéraire »
- **Date :** 16/11/2026
- **En clair :** l'application n'écrit plus « 12 min à vélo » pour aller à sa gare : rien ne prouve qu'on a un vélo près de soi. Elle donne la durée à pied si la gare est proche, sinon la distance, et un lien « Voir l’itinéraire » qui ouvre l'application de cartes du téléphone.
- **Décision :**
  1. **Carte « Votre gare »** : durée à pied si la gare est à `acces.rayonPiedM` au plus (mesurés avec le détour), sinon la distance seule ; aucune durée à vélo. **Listes de gares proches** (Trajet, choix de la gare) : « 27 min à pied » ou « 3,2 km ».
  2. **« Voir l’itinéraire »**, sous la distance (la carte garde sa hauteur : une ligne de plus agrandissait la feuille, recadrait la carte et faisait se chevaucher les épingles). **Sur iPhone, une feuille « Ouvrir l’itinéraire avec » propose Plans (`maps.apple.com/?daddr=`) ou Google Maps** (iOS ne propose jamais ce choix lui-même ; demande de Hardy, 16/11) ; ailleurs, Google Maps directement (`google.com/maps/dir/?api=1&destination=`). Icônes génériques aux couleurs de Wagoo, pas les logos des marques. Adresses dans `parametres.itineraire`. **La gare seule en destination** : le téléphone part de sa propre position, que Wagoo ne met jamais dans le lien (règle 5). Aucun calcul d'itinéraire chez nous (règle 6).
  3. Les vélos en libre-service d'une gare ne prouvent rien pour ce trajet (il faudrait un vélo près de chez soi). Ils serviront de preuve **de la gare d'arrivée vers les lieux** ; pour la gare de départ, la preuve sera un **parking vélo** (PR suivante : extraction OSM existante, gares comptées avant de coder).
  4. **Complété le 16/11 (soir), accord de Hardy :** le lien s'affiche dès qu'une gare de départ est connue, **même sans distance** (gare choisie à la main, position refusée ou hors ligne) : il faut toujours aller jusqu'à la gare, et l'application de cartes part de sa propre position, avec sa propre autorisation.
- **Raison :** un affichage ne dit que ce qu'une donnée prouve (idée de Hardy, 13/11 ; trajet précisé le 16/11).
- **Écarté :** Plans imposé sur iPhone (beaucoup utilisent Google Maps) ; les logos officiels de Plans et Google Maps (marques déposées, fichiers à ajouter) ; notre propre calcul d'itinéraire (OpenRouteService, GraphHopper : clé ou serveur, moins bons pour les bus, des jours de travail) ; une API Google (clé, coût) ; le lien sur une ligne à part (feuille plus haute, parcours de la carte cassé 3 fois sur 4).
- **Impact :** `config/parametres.json`, `packages/commun/src/parametres.ts` ; `features/gares/acces-gare.ts`, `ui/carte-votre-gare.tsx`, `ui/lien-itineraire.tsx` ; `features/localisation/ui/use-appareil.ts`, `guidage-localisation.tsx`, `feuille-depart.tsx` ; `features/explorer/ui/zone-depart.tsx`, `resultats-explorer.tsx` ; tests `acces-gare.test.ts`, `votre-gare.e2e.ts` ; `06`.
## D097 — Parkings vélo OSM : la preuve de la durée à vélo vers la gare de départ
- **Date :** 16/11/2026
- **En clair :** quand une gare a un parking vélo juste devant (à 200 m au plus), la liste des gares proches peut dire « ≈ 17 min à vélo », avec « Parking vélo à la gare » sous le nom pour montrer pourquoi. Sans parking, rien ne change : à pied ou la distance.
- **Décision :**
  1. **Données** : `amenity=bicycle_parking` ajouté à l'extraction OSM normale (une requête de plus, même rythme hebdomadaire, D041), dans son propre fichier brut `parkings-velo.json` ; pas de requête Overpass à part. Rattachés aux gares de la région à `acces.rayonParkingVeloM` = **200 m à vol d'oiseau** (nouveau paramètre) ; `mobilite_locale.type` = `PARKING_VELO` (migration 0016) ; nom OSM ou « Parking vélo ».
  2. **Portes sœurs** : `transport_local` ne vide plus que ses propres lignes et ses contrôles ignorent les parkings ; `/api/mobilites` ne les renvoie pas (ce n'est pas un transport sur place).
  3. **API** : `parkingVelo` dans `/api/gares/proches`.
  4. **Affichage, listes de gares proches** (page « Trajet », choix de la gare) : « X min à pied » jusqu'à `rayonPiedM` avec le détour, **même avec un parking** ; au-delà, avec un parking et jusqu'à `rayonVeloM` avec le détour : « ≈ N min à vélo » à droite et « Parking vélo à la gare » sous le nom ; sinon la distance. **Carte « Votre gare » : la même règle** (modifié le 17/11, demande de Hardy : sinon la même gare s'affiche de deux façons). *Modifié après coup (essai iPhone du 17/11) :* à vélo, la distance revient, à droite sous la durée et en plus petit, dans les listes comme dans « Votre gare » (« ≈ N min à vélo » en haut, « 3,2 km » en dessous). *Modifié après coup (essai iPhone du 17/11, 0.3.1) :* la règle vaut aussi quand la gare proposée n'est pas la plus proche (D064) : « Votre gare » et la phrase « Gare la plus proche : … » affichaient des minutes à pied à 2,9 km. Une seule règle partout : à pied jusqu'à `rayonPiedM`, à vélo avec un parking jusqu'à `rayonVeloM`, sinon la distance ; jamais de minutes à pied au-delà de `rayonPiedM`.
  5. **Données locales** : le fichier mesuré le 16/11 est posé à la place du téléchargement, puis `pnpm etl osm --hors-ligne` ; aucun code spécial dans le dépôt. Au prochain téléchargement complet, les parkings arrivent par le chemin normal.
- **Raison :** un affichage ne dit que ce qu'une donnée prouve (D096) ; on laisse son vélo devant la gare, pas à 2 km. Mesure du 16/11 : 122 gares sur 196 ont un parking à 200 m au plus (111 à 100 m, 165 à 2 km).
- **Écarté :** `rayonPiedM` (2 km) comme rayon des parkings (un parking à 20 min à pied de la gare ne sert à rien) ; une requête Overpass à part ; les parkings dans les lieux (ce ne sont pas des sorties) ; une migration évitée en détournant le type `VELO` (station de vélos en libre-service, autre sens).
- **Impact :** `config/parametres.json`, `packages/commun` (`parametres.ts`, `categories.ts`) ; migration 0016 ; `etl/src/transformations/osm.ts`, `parkings-velo.sql`, `transport-local.sql`, `etl/src/chargement/parkings-velo.ts`, `transport-local.ts`, `etl/src/sources/osm.ts` ; `features/gares` (`acces-gare.ts`, `schemas.ts`, `server/`, `ui/ligne-gare-proche.tsx`), `features/mobilites/server/requetes.ts`, `zone-depart.tsx`, `feuille-depart.tsx`, `carte-votre-gare.tsx`, `explorer/depart.ts` ; échantillon ; tests ; `GLOSSAIRE`, `02`, `03`, `04`, `05`, `06`.

## D098 — Next.js 16.4.1 → 16.4.5 : correctif de sécurité de novembre 2026
- **Date :** 17/11/2026
- **En clair :** Next.js a publié le 03/11 une version qui corrige 7 failles. Aucune ne touche Wagoo, d'après ce que notre code utilise, mais on prend la plus petite version corrective : elle ne change que Next.js, et la version touchée arrêtait aussi la construction de l'application (avertissement de sécurité au premier `next build`).
- **Décision :** `next` exactement **16.4.5** (la plus petite version qui corrige les 7 failles), rien d'autre ; `eslint-config-next` reste en 16.4.0. Pas de `next upgrade` automatique. Le verrouillage ne change que les paquets de Next.js.
- **Les 7 failles** (article « November 2026 Security Release » du 03/11, avis du dépôt `vercel/next.js` ; gravités de l'article) et **l'exposition de Wagoo** :

  | Avis | Gravité | Ce qu'il faut pour être touché | Wagoo |
  |---|---|---|---|
  | GHSA-mfr8-8qww-v76h (CVE-2026-119790) | Haute (« moyenne » dans la base de GitHub) | Cache Components, une même fonction `'use cache'` appelée directement et dans `unstable_cache()`, qui lit un paramètre racine | Non exposé : ni `'use cache'`, ni `unstable_cache`, ni `cacheComponents` |
  | GHSA-vc7v-qv4w-wrv8 | Moyenne | Cache Components, fonctions `'use cache'` imbriquées lisant un paramètre racine | Non exposé : pas de `'use cache'` |
  | GHSA-rhh4-g77r-r9qj | Moyenne | Arguments binaires passés à `'use cache'` et partagés | Non exposé : pas de `'use cache'` |
  | GHSA-vvgp-ww4w-46vf | Moyenne | `next start` avec Cache Components et une coquille de repli bloquante | Non exposé : Cache Components non activés |
  | GHSA-pc58-hwjq-p385 (CVE-2026-119348) | Moyenne | Auto-hébergé, une route qui **renvoie telle quelle** une réponse `fetch` contrôlée par un attaquant, derrière un proxy HTTP/1.1 qui enchaîne les requêtes | Non exposé : aucune route ne renvoie une réponse reçue ; l'adaptateur IGN (`lib/external/adresse.ts`) lit le JSON, le valide (Zod) et renvoie nos propres champs ; le fond de carte est lu par le navigateur, pas par le serveur |
  | GHSA-f3mh-rxg3-f5g2 | Moyenne | Routes Edge qui posent des cookies (`NextResponse.cookies.set`) | Non exposé : aucune route Edge, aucun cookie |
  | GHSA-7qx7-33qx-rqx2 (CVE-2026-119347) | Moyenne | Optimisation d'images (`next/image`) avec une image d'une **source distante autorisée** contrôlée par un attaquant | Non exposé : pas de `next/image`, aucune source distante autorisée (`images.remotePatterns` absent de `next.config.ts`) |
- **Raison :** correctif de la même branche (16.4.x), le plus petit possible ; le reste de la pile ne bouge pas avant la soutenance.
- **Écarté :** `next upgrade` (proposé par l'avertissement : change plus que nécessaire, sans contrôle) ; rester en 16.4.1 (avertissement qui arrête le premier build, failles connues même si non exposées).
- **Leçon :** la base mondiale de GitHub (donc `pnpm audit` et Dependabot) ne connaissait le 17/11 qu'une des 7 failles ; la source complète est l'article de sécurité de Next.js et les avis du dépôt `vercel/next.js`.
- **Conséquence découverte le 17/11 : la compression de `/api/carte/lieux` est retirée** (D092 point 1 modifié). Le correctif de GHSA-pc58 retire de toute réponse de route les en-têtes `content-length`, `content-encoding` et `transfer-encoding` (`next/dist/server/send-response.js`, même code en 16.4.6). Notre route compressait elle-même en gzip et le disait par `Content-Encoding` : le navigateur recevait des octets compressés sans le savoir, la lecture échouait, deux nouveaux essais partaient et échouaient aussi : **aucune bulle sur la carte**. C'était le « doublon » de `/api/carte/lieux` vu par les parcours. La route renvoie désormais du JSON simple (`repondre`).
  - **Taille mesurée** (base locale, Dijon, 101 destinations, 17/11) : 77,6 Ko en clair, 22,8 Ko en gzip.
  - **En production, la réponse reste compressée** par le proxy de Coolify (Traefik) : `/api/sources`, que la route ne compresse pas, arrive avec `Content-Encoding: gzip` (mesuré le 17/11). À contrôler sur `/api/carte/lieux` après le déploiement. En local (démo, serveur d'essai), réponse en clair, sur la même machine.
  - **Écarté :** rester en 16.4.1 ou attendre 16.4.6 (même comportement, voulu par Next.js) ; compresser dans un `proxy.ts` de Next.js (une couche de plus pour un gain que le proxy de production donne déjà).
  - **Tests :** parcours « les lieux de la carte arrivent lisibles par le navigateur » (échoue avant la correction : « illisible ») ; intégration : la route ne pose jamais `Content-Encoding`.
- **Impact :** `apps/web/package.json`, `pnpm-lock.yaml` ; `CHANGELOG.md` ; `app/api/carte/lieux/route.ts`, `lib/http/reponse.ts` (`repondreCompresse` retirée), tests ; `05-api.md`.

## D099 — Priorités jusqu'à la soutenance : photos d'abord, audit C et A en E15, marge les 26–27/11
- **Date :** 17/11/2026
- **En clair :** avant la soutenance, les photos des lieux passent en premier. Ensuite viennent deux corrections de la carte vues dans les parcours instables, faites après le gel puisque ce sont des corrections. Les retouches de design se limitent aux écrans montrés au jury, et les deux jours avant le gel servent de marge, pas à de nouvelles fonctionnalités.
- **Décision (Hardy) :**
  1. **Priorités avant la soutenance, dans l'ordre :** photos des lieux (F06) ; audit **C** (toucher retardé au démarrage de la carte) ; audit **A** (épingle recouverte), si le temps le permet. **Audit B après la soutenance.** C et A sont des corrections : elles se font pendant E15 (28–29/11), après le gel.
  2. **Calendrier :** les photos passent avant les retouches UI/UX ; les retouches (23–25/11) se limitent aux **écrans du scénario de démo**. **Pas de P1 les 26–27/11 : marge.** Le 25/11 au soir, Hardy et Claude Code décident d'un seul petit P1, seulement si tout est à jour, terminé avant le gel du 27/11.
  3. **Études du 18/11, sans rien modifier :** coefficient de détour (une dizaine de trajets réels autour de Dijon, positions → gares et gares → lieux, comparés au vol d'oiseau ; Hardy mesure ×1,17 chez lui sur Google) ; photos (ci-dessous). Chiffres d'abord, décisions de Hardy ensuite, code après.
  4. **Règles des photos :** **une seule photo par lieu**, dans l'ordre Wikimedia (par OSM, Wikipédia, Wikidata), puis DATAtourisme, puis l'icône de catégorie ; **auteur et licence obtenus automatiquement, sinon pas de photo** ; droits des photos DATAtourisme vérifiés avant tout usage ; crédit : une ligne discrète sur la fiche lieu, une icône ⓘ sur les petites cartes ; le texte alternatif décrit l'image, jamais la licence.
- **Raison :** Hardy juge les photos importantes pour présenter le produit (F06 est un P0 encore 🟡) ; C et A se voient pendant une démo sur téléphone, B est surtout esthétique.
- **Modifie :** D078 point 1 (« une avance éventuelle va aux P1 » : un seul petit P1, décidé le 25/11 au soir) et D080 (retouches du 23 au 25/11 limitées aux écrans de la démo).
- **Impact :** `CLAUDE.md` § 8 et § 9, `A-FAIRE.md`.
- **Modifié le 18/11 (Hardy) :** audits **C puis A avancés** juste après la mise en ligne de la 0.4.0, au lieu des 28–29/11 (C se verrait pendant une démo sur téléphone) ; B toujours après la soutenance. C mesuré le jour même sur l'iPhone : D107.

## D100 — Photos des lieux : Wikimedia puis DATAtourisme, crédit obligatoire, droits datés, adresse seule
- **Date :** 17/11/2026
- **En clair :** chaque lieu peut avoir une photo, prise d'abord sur Wikimedia (la photothèque libre de Wikipédia), sinon dans DATAtourisme. On n'affiche une photo que si l'on connaît son auteur et sa licence, et jamais après la date de fin de ses droits. On ne copie pas les photos : on garde seulement leur adresse, en version réduite.
- **Décision (Hardy, après l'étude du 17/11) :**
  1. **Une seule photo par lieu**, dans l'ordre : Wikimedia (fichier OSM `image` ou `wikimedia_commons`, puis image libre de l'article Wikipédia, puis Wikidata P18), puis DATAtourisme, puis l'icône de catégorie. La photo d'un doublon sert au lieu qu'il double.
  2. **Crédit obligatoire, lu automatiquement** : Wikimedia → auteur (`Artist`) et licence (`LicenseShortName`) de Commons, licences libres seulement (CC BY, CC BY-SA, CC0, domaine public, Licence Art Libre) ; DATAtourisme → `core:credits`. Sans auteur lisible : pas de photo.
  3. **Droits datés (DATAtourisme)** : `rightsStartDate` et `rightsEndDate` gardés ; une photo dont les droits ne sont pas en cours **à la date du jour** (`dateDuJour()`, Europe/Paris) ne s'affiche pas, même entre deux chargements.
  4. **Filtre** : fichiers SVG et noms contenant Blason, Carte, Map, Logo ou Locator écartés (16 lieux touchés le 17/11 : 12 perdent leur photo, 4 en gardent une autre ; quelques faux positifs, comme des cartes postales anciennes).
  5. **Affichage** : une ligne discrète sous la photo sur la fiche lieu (« Photo : auteur · licence · source », liens vers la licence et la page du fichier) ; une icône ⓘ sur les petites cartes, qui ouvre la même ligne. **Texte alternatif = nom du lieu**, jamais la licence. Wikimedia Commons, Wikipédia et Wikidata ajoutés à l'écran Sources (règle 8).
  6. **Stockage** : seulement l'**adresse** de chaque photo, en vignette d'environ 800 px quand la source en fournit (Commons : `Special:FilePath/…?width=800` ; Tourinsoft : `?width=800`, mesuré 3,4 Mo → 138 Ko). Aucune copie chez nous pour l'instant (`A-FAIRE` § 3).
- **Mesures du 17/11** (base locale, 11 180 lieux montrés) : **3 340 avec photo (30 %)** après filtre, dont 2 737 Wikimedia et 603 DATAtourisme ; à pied d'une gare : 892 sur 2 243 (40 %) ; patrimoine 58 %, nature 29 %, culture 20 %, parcs 9 %, enfants 6 % près des gares. DATAtourisme : 718 fiches avec une représentation, 703 utilisables, 34 avec des droits expirés, toutes hébergées par Tourinsoft. Poids : vignettes Commons 320 px ≈ 31 Ko (médiane), originaux Tourinsoft ≈ 1,5 Mo (médiane, jusqu'à 4,3 Mo) → toujours la vignette.
- **Droits DATAtourisme** (FAQ et CGU diffuseurs v2.0, § 15) : photos sous Licence Ouverte « au même titre que les autres données » si le producteur en a les droits ; mention du crédit (`:Credits`) et respect des dates de cession obligatoires ; paternité (`HasBeenCreatedBy`) et date de mise à jour des fiches.
- **Écarté :** copier les photos chez nous dès maintenant (stockage, mise à jour, droits à gérer : après validation du MVP) ; afficher les originaux DATAtourisme (trop lourds sur téléphone).
- **À décider :** récupération régulière des photos DATAtourisme (export national ou API, conseil donné à Hardy le 17/11) ; résultat de la planche de contrôle de 60 photos.
- **Impact (à venir) :** `config/sources.json`, `config/parametres.json` (largeur des vignettes), migration (crédit, licence, page source, dates de droits), traitement des données, `features/lieux`, écran Sources, `02`, `03`, `04`, `05`, `06`, `GLOSSAIRE`.

## D101 — Photos : exclusions par fichier, cartes postales, commune sur les cartes, masquage des noms vagues, `<img>` simples
- **Date :** 17/11/2026
- **En clair :** une mauvaise photo s'écarte à la main sans toucher au lieu, qui prend alors la photo suivante ou l'icône. Les cartes postales anciennes sont écartées automatiquement. Les cartes de lieux affichent toujours la commune en deuxième ligne, et quelques lieux sans intérêt (une croix sans nom, sans description ni photo) sont cachés, jamais supprimés. Les photos s'affichent en vignettes fournies par leurs sources, sans optimiseur pour l'instant.
- **Décision (Hardy, après la planche du 17/11 : environ 55 photos sur 60 bonnes) :**
  1. **`etl/src/regles/photos_exclues.csv`**, par **fichier photo** (photo ; raison ; décision), sur le modèle de `noms_exclus.csv` : le lieu n'est jamais touché, il passe à la source suivante ou à l'icône. Premières lignes : photos 12 (vignes au lieu du musée), 26 (seulement l'horloge du toit), 41 (projection de nuit) de la planche. La 28 (salle vide) est gardée : aucune règle fiable.
  2. **Cartes postales écartées automatiquement** : catégorie Commons ou nom de fichier contenant *postcard* ou *carte postale* (20 photos sur 2 675 le 17/11, dont la n° 11).
  3. **Commune toujours affichée en deuxième ligne des cartes de lieux**, sans toucher au nom (« Croix » / « Nolay »). Mesure : 4 068 lieux montrés portent un nom présent dans plusieurs communes, dont 2 342 « Aire de jeux ».
  4. **Masquer (`lieu.masque`, D093, jamais supprimer)**, seulement **sans description ni photo** : « Croix » seul (26 lieux), « Lieu de parachutage » (35), « Poteau de la ligne de démarcation » (17), « Reposoir » (1), « Objets mobiliers » (1) (comptes avant le filtre « sans description ni photo »). **Pas par `noms_exclus.csv`**, qui ne charge pas le lieu en base (`etl/src/sources/lieux.ts`), contraire à D093.
  5. **Action « renommer »** dans `corrections_manuelles.csv` (par lieu, appliquée au chargement de la source).
  6. **`next/image` : on attend.** Des `<img>` simples avec les vignettes des sources (deux tailles par `srcset`, chargement différé, dimensions fixées), adresse **directe** de la vignette (`upload.wikimedia.org/…/thumb/…`, pas `Special:FilePath` qui redirige ; Tourinsoft `?width=`). *Précision du 17/11 (soir), au premier chargement :* Commons ne sert plus que des tailles standard (400 → 500 px, 800 → 960 px) sur **`thumb.wikimedia.org`** (l'original, plus petit, sur `upload.wikimedia.org`) ; chaque taille est demandée à l'API et son adresse gardée telle quelle. Hôtes des photos : `thumb.wikimedia.org`, `upload.wikimedia.org` et le serveur Tourinsoft. Mesures (poids, temps d'affichage, charge) dans l'essai de l'image locale ; `next/image` seulement si elles le justifient, avec sa décision (sécurité : GHSA-7qx7 de D098, cache effacé à chaque Redeploy, `next.config.ts`).
  7. **Photos DATAtourisme : export national RDF**, relancé une fois par mois, dates de droits vérifiées à l'affichage (D100). Le flux régional (compte gratuit) reste pour plus tard (`A-FAIRE` § 3).
- **Raison :** planche de contrôle et comptes du 17/11 ; règle D093 ; le moins de code et de risque avant la soutenance.
- **Impact (à venir) :** `etl/src/regles/` (`photos_exclues.csv`, `corrections_manuelles.csv`, règle de masquage des noms vagues), traitement des données, `features/lieux` (cartes et fiche), `04`, `06`, `GLOSSAIRE`.

## D102 — Coefficient de détour gardé à 1,3 ; distance affichée à vol d'oiseau, dite comme telle ; « ≈ » devant les minutes
- **Date :** 17/11/2026
- **En clair :** on garde notre façon d'estimer les trajets, qui colle bien aux lieux autour des gares. La distance affichée reste celle à vol d'oiseau, mais l'application le dit, et les minutes à pied sont précédées de « ≈ » parce que ce sont des estimations.
- **Mesures du 17/11** (routing.openstreetmap.de, profils à pied et à vélo, 22 trajets autour de Dijon, aucune position d'utilisateur) : commune → gare (2,3 à 6,8 km) médiane **×1,22** à pied (×1,16 en ville, jusqu'à ×2,41 dans une vallée) ; gare → lieu à pied (0,5 à 1,5 km) médiane **×1,32** à pied, ×1,43 à vélo ; tous : ×1,26 à pied, ×1,33 à vélo. Hardy : ×1,17 chez lui sur Google (2,9 km → 3,4 km). Petit échantillon : une tendance, pas une preuve.
- **Décision (Hardy) :**
  1. **`acces.coefDetour` reste à 1,3 avant la soutenance** : juste pour les lieux à pied des gares, l'usage principal ; le changer obligerait à recalculer les rattachements, les transports sur place et les parkings vélo, puis à recharger les données en production.
  2. **Distance affichée = vol d'oiseau, écrite clairement** (« 2,9 km à vol d'oiseau » sur la fiche) ; **« ≈ » devant les minutes à pied**, comme devant les minutes à vélo. PR à part (D096, D097).
  3. **Après la soutenance** : deux coefficients (≈ 1,2 vers sa gare, 1,3 autour des gares), `A-FAIRE` § 3.
- **Écarté :** 1,17 partout (trop court pour les trajets autour des gares, mesurés à ×1,32) ; afficher une distance de trajet estimée (« ≈ 3,8 km » contre 3,4 km chez Google : l'écart se verrait).
- **Impact :** `lib/geo/formats.ts` (`formaterDureeEstimee`, `formaterDistanceVolOiseau`), `features/gares` (`acces-gare.ts`, `carte-votre-gare.tsx`), les 8 affichages de minutes à pied (cards de la fiche destination, « Près de vous », écran Lieux, mini-fiche, fiche lieu, « Sur place », « Votre gare », gares proches), tests, `06`.
- **Réalisé le 18/11 (Hardy) :** « à vol d'oiseau » seulement quand la distance d'une gare est seule (sans minutes), dans « Votre gare », les listes de gares proches et la phrase « Gare la plus proche ». **Les distances des lieux n'ont pas « à vol d'oiseau »** : ce sont déjà des distances à pied estimées (vol d'oiseau × 1,3, D043) ; elles suivent le « ≈ » des minutes (« ≈ 9 min · 648 m », maquette du 18/11).

## D103 — Affichage des photos : à la place de l'icône, sans attente visible, crédit toujours lisible
- **Date :** 17/11/2026
- **En clair :** la photo d'un lieu prend la place de l'icône de sa catégorie, dans le même cadre. L'icône s'affiche tout de suite et la photo se pose par-dessus quand elle arrive ; si elle tarde plus de 4 secondes, l'icône reste. Le crédit est une ligne sous la photo de la fiche, et une petite icône ⓘ sur les cartes.
- **Décision (Hardy, 17/11, après proposition) :**
  1. **Vignette à la place de l'icône**, même cadre et même hauteur : cartes « À pied » 188 × 96 px, liste Lieux pleine largeur × 160 px (petite vignette ; grande sur ordinateur par `srcset`), recadrée (`object-fit: cover`).
  2. **Jamais de carré vide** : le fond et l'icône de la catégorie sont là tout de suite ; la photo apparaît en fondu, **qui respecte `prefers-reduced-motion`** (durées des jetons de `globals.css`). Chargement différé hors de la fiche.
  3. **Limite de temps `photos.delaiMaxMs` = 4 000 ms**, comptée dès que la photo est à l'écran : au-delà, ou en cas d'erreur, la photo est abandonnée et l'icône reste ; une photo arrivée trop tard n'apparaît pas. Mesures du 17/11 (Tourinsoft) : 0,6 à 3,5 s d'habitude, parfois 12 s ou aucune réponse en 60 s.
  4. **ⓘ** dans le **coin bas droit** de la photo (le haut gauche porte la pastille de catégorie dans Lieux) : pastille sur fond de surface presque opaque, avec contour, **lisible sur une photo claire comme sombre et dans les deux thèmes** (jetons uniquement) ; zone de toucher de 44 px ; **frère du lien de la carte** (un bouton ne va pas dans un lien), il ouvre une bulle « Photo : auteur · licence · source » sans ouvrir le lieu. *Modifié le 18/11 (Hardy) :* **pas de ⓘ sur les petites cartes de « Près de vous » / « Près de la gare de… »**, même pour DATAtourisme : le crédit est sur la page du lieu, ouverte par la carte (un crédit « raisonnable selon le support » pour CC BY-SA ; pour DATAtourisme, dont la FAQ demande que le crédit « accompagne » la photo, risque accepté par Hardy). *Modifié le 25/11 (Hardy) :* **pas de ⓘ non plus sur les cartes des rangées de l'onglet Lieux** (D121) : le crédit est sur la page du lieu, ouverte par la carte, comme pour « Près de vous » (même risque accepté pour DATAtourisme). Le ⓘ reste sur l'écran Lieux et dans les mini-fiches de la carte.
  5. **Fiche lieu** : photo sur toute la largeur de la colonne, **16:9**, coins arrondis, grande vignette ; la ligne de crédit dessous, **seulement quand la photo est affichée**. Sans photo : le bloc de l'icône d'avant. *Modifié le 18/11 (Hardy) :* plus de ligne sous la photo ; un **ⓘ discret en bas à gauche de la photo** (un peu transparent au repos, net au toucher), seulement quand elle est affichée, ouvre le **crédit complet** tel que la source le donne (auteur, licence liée, source liée) : un crédit « raisonnable selon le support » (CC BY-SA), et qui « accompagne » toujours la photo (DATAtourisme).
  6. **Mini-fiche de la carte** (les deux : lieu touché sur la carte, « Voir sur la carte ») : **vignette carrée de 64 px à gauche**, dans la hauteur du texte et du bouton, ⓘ dans son coin.
  7. **Texte alternatif = nom du lieu** (D101).
- **Raison :** rien ne bouge à l'écran, la démo ne montre jamais un carré vide ; le crédit est une obligation des licences (règle 8).
- **Impact :** `features/lieux/photo.ts`, `ui/photo-lieu.tsx`, `ui/photo-fiche.tsx`, cartes de lieux, `features/carte/ui/mini-fiche.tsx`, `config/parametres.json` (`photos.delaiMaxMs`), mentions légales (adresse IP envoyée à Wikimedia et Tourinsoft), écran Sources ; `05`, `06`.

## D104 — Lieux avec une photo d'abord dans les listes (temporaire, pour la démo)
- **Date :** 18/11/2026
- **En clair :** dans « Près de vous », « Près de la gare de… » et l'écran Lieux, les lieux qui ont une photo passent devant ceux qui n'en ont pas. Le tri habituel (par distance, ou par temps de trajet dans Lieux) continue dans chaque groupe. C'est provisoire : quand la plupart des lieux auront une photo, on revient à l'ordre d'avant en changeant un seul réglage.
- **Décision (Hardy, 18/11, idée de Hardy) :**
  1. **Réglage `photos.enPremier`** (`config/parametres.json`, `true`) : `false` redonne exactement l'ordre d'avant, sans toucher au code.
  2. **Dans la requête, avant le `LIMIT`** (`triPhotosDabord`, `features/lieux/server/requetes-photo.ts`) : le serveur ne renvoie que 50 lieux (ou 30 par page dans Lieux) ; un tri dans le composant ne réordonnerait que ceux-là, et la page 2 de Lieux arriverait après les lieux sans photo de la page 1. Rayon, distances et lieux retenus inchangés.
  3. **« Avoir une photo » = une photo dont les droits sont en cours ce jour-là** (même jointure que l'affichage, D100).
- **Raison :** la démo ne doit pas paraître vide. Mesures du 18/11 (base locale) : autour de Dijon-Ville, 24 photos parmi les 50 lieux renvoyés et 4 parmi les 10 premiers, alors que le rayon en contient environ 130 ; écran Lieux depuis Dijon, 9 photos sur la première page de 30 (432 lieux avec photo sur 900), qui passe de 16–29 min de trajet à 21–33 min. Les lieux avec une photo sont souvent les plus connus.
- **Alternatives écartées :** trier dans le composant (voir 2) ; cacher les lieux sans photo (D093 : on choisit ce qu'on montre, sans retirer de lieu, et une petite ville n'en aurait presque plus).
- **Impact :** `config/parametres.json`, `packages/commun/src/parametres.ts`, `features/lieux/server/` (`requetes-photo.ts`, `requetes.ts`, `requetes-fiche.ts`, `requetes-accessibles.ts`, services) ; tests d'intégration ; `05` (§ 3.3, 3.6, 3.6 bis), `06` (§ 4 ter).

## D106 — Surfaces de marque : fiche destination sur le fond de la marque, cartes de lieux en arc
- **Date :** 18/11/2026
- **En clair :** la fiche d'une destination passe sur le fond violet de la marque. Chaque lieu devient une carte avec, à gauche, sa photo dans un quart de cercle bordé de jaune. La bulle de la mini-carte devient une pilule qui ouvre la fiche du lieu. Les couleurs et les tailles sont des réglages communs de `globals.css`, pour que d'autres pages puissent prendre le même fond.
- **Décision (Hardy, maquette du 18/11) :**
  1. **Jetons génériques** (partie 3 de `globals.css`) : `--page-marque-bg`, `--page-marque-texte`, `--page-marque-texte-muted`, `--carte-sur-marque-bg` (texte et texte atténué), `--tuile-sur-marque-bg`, `--vignette-sur-marque-bg`, `--vignette-sur-marque-trait`, en clair et en sombre ; dimensions `--carte-lieu-hauteur` (108 px, aussi le rayon de l'arc), `--vignette-arc-largeur`, `--vignette-arc-trait`, `--pilule-carte-hauteur`, `--pilule-carte-rond`. L'arc est une classe (`vignette-arc`, `vignette-arc-contenu`) ; le bouton a une variante `sur-marque` ; `CadreFiche fond="marque"` pose le fond d'une page.
  2. **Toute la fiche, ses trois onglets compris** : les textes posés sur le fond passent aux couleurs de la page de marque ; les surfaces blanches (état vide, cartes des trains et des transports, pied) portent leur propre couleur de texte. Sur ordinateur, la colonne de la liste ; la carte à droite ne change pas.
  3. **Cartes de lieux** : une par lieu, 8 px d'écart, hauteur fixe ; vignette et texte = lien vers la fiche ; bouton rond « Voir {nom} sur la carte » à la place de « Voir sur la carte » et du chevron ; nom sur 2 lignes ; sous-catégorie cachée si elle répète le nom ; **Qualité Tourisme : l'icône seule, au bout de la ligne de la sous-catégorie** (nommée pour les lecteurs d'écran), pas de badge : mesuré sur iPhone 390 px, 174 px pour le texte et 136 px pour le badge, qui ne tenait qu'en ajoutant une ligne ou en coupant les noms longs (36 lieux près des gares ont le label) ; le badge complet reste sur la fiche du lieu (Hardy, 18/11) ; pas de ⓘ (crédit sur la fiche, D103) ; lieux avec photo d'abord (D104, déjà fait par la requête).
  4. **Au-delà de `limites.lieuxParCategorie` (5) lieux** dans une catégorie : « Voir les N autres », qui déplie sur place.
  5. **Pilule de la mini-carte** : nom du lieu et rond « sortie » avec une flèche, toute la pilule est le lien ; plus de bouton « Voir » ni de ✕ : on ferme en touchant la carte ailleurs, ou avec Échap.
  6. **« ≈ » devant les minutes à pied : pas ici**, dans la PR de D102, partout d'un coup.
- **Contrôle :** contraste AA mesuré dans le navigateur sur les couleurs calculées, dans les trois onglets, en clair et en sombre (`tests/e2e/contraste.e2e.ts`), vu en échec avec un texte trop pâle. Il a trouvé l'attribution de la carte sur le violet tant que le fond de carte n'est pas dessiné : la mini-carte prend la couleur de la terre (`bg-map-land`).
- **Écarté :** fond violet sur l'onglet Lieux seulement (le fond changerait d'un onglet à l'autre) ; redéfinir `--foreground` dans la page (chaque surface blanche aurait dû la rétablir, oubli facile).
- **Impact :** `globals.css`, `components/ui/` (`bouton`, `cadre-fiche`, `etat-vide`), `features/lieux/` (`presentation.ts`, `onglet-lieux.tsx`, `carte-lieu-sur-marque.tsx`), `features/carte/ui/carte-lieux.tsx`, `features/destinations/ui/`, onglets Trains et Sur place ; `config/parametres.json` et son schéma ; `04` § 2, `06` § 4.

## D107 — Audit C mesuré sur l'iPhone : l'app réagit en ≈ 20 ms, densité de la carte plafonnée à ×2
- **Date :** 18/11/2026
- **En clair :** on craignait que le démarrage de la carte retarde le toucher de « Voir la sortie » de plusieurs secondes. Mesuré sur l'iPhone de Hardy, l'application réagit en une vingtaine de millisecondes ; le reste est le trajet sur le réseau. Les secondes vues dans les tests viennent du navigateur de test, qui dessine la carte sans carte graphique. On limite quand même la finesse de dessin de la carte, ce qui ne coûte rien.
- **Règle de Hardy (18/11), sur le changement de page :** sous 200 ms, rien ; de 200 à 500 ms, densité de la carte limitée à ×2 dans `parametres.json`, puis nouvelle mesure ; au-delà de 500 ms, essayer aussi de démarrer la carte après la liste, décision après essai.
- **Mesures** (chronomètre temporaire dans la copie d'essai, jamais dans le dépôt ; toucher → changement d'adresse → titre de la fiche peint ; temps réseau lu dans `performance`) :
  - navigateur de test (Chromium sans carte graphique, **SwiftShader**) : toucher immédiat 2,8–3,0 s, carte installée 1,1–1,3 s ; processeur ×4 : 6,0–6,9 s contre 2,9–3,6 s ; trace : « Commit » 2,5 s, images de la carte 1,4 s, JavaScript 2,1 s (MapLibre puis React) ;
  - **iPhone de Hardy** (Safari, tunnel) : immédiat (2,2–4,7 s après l'ouverture) 222 ms en médiane, après 10 s 225 ms : **aucun écart** ; en ×2 et en 5G : changement de page **253 ms, dont 237 ms de réseau et de serveur, soit ≈ 19 ms pour l'app** ; fiche 402 ms, dont 366 ms d'API (≈ 25 ms pour l'app) ;
  - **ordinateur de Hardy** (Chrome) : clics immédiats 225 ms, dont 113 ms de réseau ; après attente 193 ms ;
  - API de la destination : 40–90 ms sur le poste, 170–320 ms vers la production depuis le poste.
- **Décision :** tranche 200–500 ms → **`carte.densiteMax` = 2** (`densiteCarte`, `features/carte/densite.ts`, les deux cartes) : un écran ×3 est dessiné en ×2 (780 points au lieu de 1 170 sur 390 px), un écran ×1 à ×1,5 ne change pas. Le délai ne bouge pas (261 → 253 ms), comme attendu : la carte n'en est pas la cause. **Pas de démarrage différé de la carte** (jamais au-delà de 500 ms, sauf un essai à 540 ms dont 521 ms de réseau).
- **Netteté (Hardy, 19/11) :** aucune perte vue sur l'iPhone en ×2.
- **Conséquence pour l'audit :** la cause C est un défaut **du navigateur de test**, pas de l'app sur téléphone. Ce qui reste à faire : rendre les parcours instables d'Explorer indépendants de ce dessin logiciel (E15). Leçon : mesurer sur l'appareil réel avant de corriger une lenteur vue dans les tests.
- **Écarté :** corriger sur les seuls chiffres du navigateur de test (on aurait retardé la carte pour rien) ; laisser le chronomètre dans le dépôt.
- **Impact :** `config/parametres.json` (`carte.densiteMax`), `packages/commun/src/parametres.ts`, `features/carte/densite.ts`, `carte-explorer.tsx`, `carte-lieux.tsx` (réglage commenté dans le schéma, comme les autres réglages de `carte`) ; `A-FAIRE` § 1.

## D105 — Descriptions complètes de DATAtourisme : français seul, 2 000 caractères, paragraphes gardés
- **Date :** 19/11/2026 (numéro réservé le 18/11)
- **En clair :** la fiche d'un lieu montre la vraie description de DATAtourisme, et plus seulement le résumé de quelques lignes du fichier régional. Le texte garde ses paragraphes, est coupé proprement s'il est très long, et cite sa source juste en dessous.
- **Mesures du 18–19/11** (export national `datatourisme.nt.zip` du 17/11, nos 3 969 fiches) : aujourd'hui 2 439 descriptions, 120 caractères en moyenne, 255 au plus (le CSV ne donne que le résumé) ; dans l'export, **3 818 fiches ont une description longue en français** : 2 271 plus longues que la nôtre, **1 390 là où nous n'avons rien**, 144 identiques, 13 plus courtes ; 140 fiches sans rien nulle part. Longueur : médiane 505, 9 sur 10 sous 1 343, au plus 5 793 ; 146 au-delà de 2 000. Près des gares, lieux montrés : 795, médiane 586. Langues des descriptions longues : anglais 3 825, allemand 3 822, français, espagnol, néerlandais et italien 3 818 (sans doute des traductions automatiques).
- **Décision (Hardy, 18–19/11) :**
  1. **Français seul** : seulement les littéraux `dc:description` en `@fr` des nœuds `core:hasDescription` de nos fiches ; la plus longue si plusieurs. Les autres langues : `A-FAIRE` § 3, après la soutenance.
  2. **`lieux.descriptionMaxCaracteres` : 500 → 2 000.** Coupe **à la dernière fin de phrase** (`.`, `!`, `?`, `…`) si elle garde au moins **80 %** de la longueur permise, **sinon au mot près** ; toujours suivie de « … ».
  3. **Paragraphes gardés** : retours à la ligne unifiés, espaces en trop retirés, plusieurs lignes vides → un seul saut de paragraphe ; `<br>` → retour à la ligne, `</p>` → paragraphe. **Affichage en texte brut** (`white-space: pre-line`), **jamais en HTML** (pas de `dangerouslySetInnerHTML`) ; 4 lignes puis « Lire la suite », inchangé.
  4. **Décodage complet** : échappements N-Triples (`\n`, `\"`, `\uXXXX`…) par `lireLitteral`, puis entités HTML décimales, **hexadécimales** et **nommées courantes en français** (accents, ç, œ, guillemets, apostrophe, points de suspension, tirets, €, °) ; une entité inconnue reste telle quelle et est comptée dans le rapport.
  5. **Étape `descriptions`**, après `photos` : même export et même lecteur que les photos (deux passages), réponse gardée dans `data/brut/` (relue si l'export n'a pas changé, `--hors-ligne` sans réseau) ; la description d'une fiche n'est remplacée **que si celle de l'export est plus longue** une fois nettoyée ; sinon celle du CSV reste. Contrôle de seuil minimal (comme `photosMin`).
  6. **Source sous la description** : « Source : » suivi de l'attribution de la source du lieu (`config/sources.json`) ; pour DATAtourisme, « DATAtourisme (ADN Tourisme), Licence Ouverte Etalab 2.0 ».
  7. **Pas de colonne « langue » maintenant** : une colonne sur `lieu` ne tiendrait qu'une description ; plusieurs langues demanderont une table `description_lieu` (lieu, langue, texte, source), qu'une migration remplira alors avec les descriptions actuelles en « fr » (`A-FAIRE` § 3).
- **Écarté :** garder 500 caractères (la moitié des textes coupés) ; afficher le HTML de la source ; lire les descriptions dans l'étape `datatourisme` (elle dépendrait alors d'un fichier de 1,9 Go que télécharge `photos`).
- **Impact :** `config/parametres.json`, `packages/commun/src/parametres.ts`, `etl/src/transformations/lieux.ts` (`nettoyerDescription`), lecteur de l'export, `etl/src/sources/descriptions.ts`, `etl/src/run.ts`, `etl/src/arguments.ts` ; `features/lieux/ui/infos-lieu.tsx`, `ecran-lieu.tsx` ; `config/sources.json` (attribution de DATAtourisme) ; `db/echantillon/` ; `04` § 2, § 3, § 4.4 ; `05` ; `06` ; `A-FAIRE` § 3.

## D108 — Horaires d'ouverture lisibles : lignes françaises, « Aujourd'hui » seulement quand c'est sûr
- **Date :** 20/11/2026
- **En clair :** la fiche d'un lieu affichait ses horaires dans le format technique d'OpenStreetMap, en anglais (`Apr 01-Nov 15 09:00-19:30; …`). Ils deviennent des lignes françaises (« 1er avr. – 15 nov. » à gauche, « 9 h – 19 h 30 » à droite). En haut du bloc, un résumé dit les heures du jour : « Aujourd'hui, ven. 20 nov. », puis « 9 h – 12 h » et « 14 h – 18 h 30 », une plage par ligne. Quand on ne sait pas lire un horaire, on montre le texte d'origine ; quand on ne peut pas être sûr de la règle du jour, on n'écrit pas cette phrase.
- **Mesuré le 20/11 (base locale) :** 399 lieux ont des horaires, **tous au format `opening_hours`**, y compris les 113 de DATAtourisme (286 OSM) ; « Période » n'est rempli pour aucun lieu. **385 sur 399 compris** (96 %) ; 300 ont une ligne « Aujourd'hui » le vendredi 20/11 (les autres : fermés ce jour-là, ou vacances scolaires possibles). Les 14 non compris : `Su[1]`, `week 35`, `-1 day`, `Juil-Aug` (faute), heures suivies de `off`.
- **Ce qui est compris :** saisons (mois, plages de mois, dates, plages qui passent par le 1er janvier, année écrite), jours de la semaine (listes, plages qui passent par dimanche), jours fériés `PH`, vacances scolaires `SH`, plages d'heures, lever et coucher du soleil, `off` / `closed`, `open`, `24/7`, commentaires entre guillemets, « : » après une saison, règles ajoutées par « , » et règles de secours `||`.
- **Règle du jour :** la règle écrite en dernier l'emporte (règle d'OSM). On remonte les règles depuis la fin : la première qui vaut ce jour-là est résumée en haut et sa ligne prend un fond léger. **Pas de résumé** si une règle des vacances scolaires peut décider (calendrier des vacances non chargé), avec une règle ajoutée par « , » ou de secours `||`, ou pour un commentaire seul. Jours fériés de France calculés (fixes + lundi de Pâques, Ascension, lundi de Pentecôte, algorithme de Meeus).
- **Résumé plutôt que badge (Hardy, 20/11, après essai sur l'iPhone) :** le badge « Aujourd'hui » de la maquette, posé à côté de « 16 nov. – 31 mars » ou de « Lun. – sam. », se lisait « aujourd'hui = 16 nov. ». La phrase du haut dit la date réelle du jour et ses heures.
- **Date calculée à l'affichage :** la page n'est ni statique ni ISR, et l'API (en cache 24 h, copie hors ligne du service worker) ne renvoie que le texte brut : aucun cache ne fige la date. Pour une fiche restée ouverte après minuit, ou rouverte le lendemain depuis l'arrière-plan, `useDateDuJour()` recalcule la date à minuit (Paris) et au retour au premier plan (`suivreDateDuJour`, testée avec une horloge simulée, été et hiver). Seule `maintenantParis()` lit l'horloge (§ 3 de CLAUDE.md). La fiche destination (`en-tete-destination.tsx`) a le même cas : PR à part.
- **Écarté :** la bibliothèque `opening_hours` (lourde pour le téléphone, et une dépendance de plus pour des formes que nos données utilisent peu) ; « Ouvert maintenant » (heure, saisons et exceptions : risque d'afficher faux) ; le calendrier des vacances scolaires (une source de plus : à reprendre si Hardy le demande).
- **Impact :** `features/lieux/horaires/` (`analyse.ts`, `calendrier.ts`, `lire-horaires.ts`, tests), `features/lieux/ui/horaires-lieu.tsx`, `ecran-lieu.tsx`, `lib/utiliser-date-du-jour.ts` (et son test), `db/echantillon/echantillon.sql` (deux horaires d'exemple), `tests/e2e/horaires.e2e.ts` ; `06` § 4 quinquies ; `GLOSSAIRE`.

## D109 — Fiche lieu de la maquette, barre du haut et pied communs à toutes les fiches
- **Date :** 20/11/2026
- **En clair :** la fiche d'un lieu prend le dessin de la maquette : fond violet, photo en haut découpée par un grand cercle bordé de jaune, qui monte jusque derrière l'heure du téléphone. Le bouton Retour devient un rond sombre, au même endroit sur toutes les fiches, et le pied (« Y aller en train », « Acheter mon billet ») est le même composant, au haut arrondi.
- **Photo :** `clip-path: circle()`, un vrai cercle (rayon 582 px pour 390 px de large dans la maquette, soit 149,2 % de la largeur, mesures en `cqw`). Sans photo : même courbe, plus basse, icône de la catégorie (montré à Hardy le 20/11, « parfait » après l'essai de la photo pleine hauteur, confirmé sur l'iPhone le 21/11). La photo monte derrière l'heure et la batterie (`CadreFiche hautPlein`, `black-translucent` déjà réglé) ; visible seulement dans l'app installée, Safari gardant sa propre barre.
- **Bouton Retour (demande de Hardy, 20/11) :** mesuré à 390 px, il était à 12, 14 et 16 px du haut selon l'écran, et l'écart montait à ≈ 10 px sur l'iPhone installé, chaque écran le plaçant avec ses propres marges. Désormais **une seule règle** : `BarreRetour`, placée par `--retour-haut` (zone de l'heure + 4 px), `--retour-bord` (8 px) et l'utilitaire `barre-retour`, avec le dessin rond sombre. Position de la fiche destination gardée : flèche à 19 px du bord, centre à 34 px du haut. Un parcours (`barre-retour.e2e.ts`) compare quatre fiches au pixel près.
- **Pages de lecture (Hardy, 21/11) :** Sources, À propos et Mentions légales prennent la même barre (`CadrePage`, `RetourPage` supprimé) ; Départ et Trajet d'Explorer gardent leur « ← Retour » en texte, près du champ de saisie quand le clavier est ouvert.
- **Pied :** `PiedFiche` = le pied de la fiche destination (marges, fond, hauteur qui suit le contenu) avec le haut arrondi des feuilles d'Explorer (`--feuille-radius`) et leur ombre.
- **Écarté :** placer chaque bouton avec des pixels propres à l'écran (refusé par Hardy : « pas de bricolage ») ; un polygone pour la photo (angles, pas un arrondi) ; la bibliothèque de la maquette telle quelle (son comportement n'est pas vérifié).
- **Reste :** Sources, À propos et Mentions passent au même bouton dans une PR à part (fait le 21/11, #164) ; les « Retour » internes des feuilles Filtres et Date restent tels quels (ils reviennent à l'étape précédente de la feuille).
- **Impact :** `components/ui/barre-retour.tsx`, `pied-fiche.tsx`, `cadre-fiche.tsx` (`hautPlein`, colonne en `relative`), `bouton.tsx` (variante `sur-photo`) ; `features/lieux/ui/en-tete-lieu.tsx` (remplace `photo-fiche.tsx`), `gares-du-lieu.tsx`, `ecran-lieu.tsx`, `infos-lieu.tsx`, `horaires-lieu.tsx`, `photo-lieu.tsx` ; `features/destinations/ui/en-tete-destination.tsx`, `ecran-destination.tsx`, `pied-destination.tsx` ; `globals.css` ; tests `cadre-fiche`, `pied-fiche`, `barre-retour`, parcours `barre-retour.e2e.ts`, `photos.e2e.ts` ; `06` § 4 ter et § 4 sexies.

## D110 — Intégration continue : GitHub Actions, trois vérifications bloquantes, parcours non bloquants
- **Date :** 21/11/2026
- **En clair :** à chaque pull request et à chaque fusion sur `main`, GitHub relance tous les tests tout seul, sur ses machines, sans Claude et sans coût (dépôt public). Une PR rouge ne peut plus être fusionnée, même par Hardy.
- **Décision :** `.github/workflows/verifications.yml`, quatre vérifications en parallèle :
  1. **`verifier`** (types, lint, format, tests unitaires) — bloquante ;
  2. **`integration`** (service `postgis/postgis:16-3.4`, la même image que `docker-compose.yml` ; migrations puis `pnpm test:integration`) — bloquante ;
  3. **`image`** (construction des images `apps/web` et `etl`, jamais publiées ; L80) — bloquante ;
  4. **`parcours`** (Playwright, Chromium, mobile et ordinateur) — **non bloquante** tant que les parcours instables connus existent (`A-FAIRE` § 1) ; traces gardées 7 jours en cas d'échec.
  Base jetable, sans lien avec la production : ses mots de passe d'essai sont écrits dans le fichier (règle 4 respectée : aucun vrai secret). Un nouveau push annule le passage en cours sur la même branche. Actions officielles en version majeure fixée (`actions/checkout@v4`, `actions/setup-node@v4`, `pnpm/action-setup@v4`, `actions/upload-artifact@v4`) ; pnpm lu dans `packageManager`, Node 24.
- **Blocage malgré le contournement (« À surveiller » de D080) :** le contournement de Hardy saute **tout** l'ensemble de règles qui l'autorise. Les vérifications obligatoires vont donc dans un **deuxième ensemble de règles, sans aucun contournement** ; le premier (PR obligatoire, accord du propriétaire du code) garde le contournement de Hardy, qui ne peut pas approuver ses propres PR. Réglage décrit dans `docs/equipe/travail-en-equipe.md` § 2 bis.
- **Raison :** D080 (point 4) ; les tests doivent tourner sans dépendre de Claude Code ; mesuré le 21/11 sur le poste : `verifier` 51 s, intégration 27 s, parcours ≈ 6,5 min avec le build.
- **Écarté :** parcours bloquants (une PR saine bloquée par `explorer.e2e.ts:139` ou `:178`) ; une seule règle avec contournement (le blocage ne servirait à rien pour Hardy) ; publier les images dans un registre (Coolify construit lui-même, D077) ; actions fixées par empreinte (plus sûr, mais chaque mise à jour devient manuelle : à revoir si l'équipe grandit).
- **Impact :** `.github/workflows/verifications.yml` ; `docs/equipe/travail-en-equipe.md` § 2 bis ; `08` § 7 ; `BACKLOG` (intégration continue).

## D111 — Règle ESLint des couches, une seule exception : le fond de carte
- **Date :** 21/11/2026
- **En clair :** l'outil de relecture du code refuse maintenant qu'un écran parle à la base ou à un service extérieur, ou qu'une fonctionnalité utilise les services d'une autre. Une seule exception : le fond de carte, que le téléphone charge forcément lui-même.
- **Décision :** `no-restricted-imports` dans `eslint.config.mjs` (règle d'ESLint, aucune dépendance ajoutée), écrite à partir de `01` § 4, avec la liste des fonctionnalités lue dans `apps/web/src/features/` (une nouvelle fonctionnalité est couverte sans rien écrire) :
  1. `app/api/**` : ni `lib/db`, ni `lib/external` (une route appelle un service) ;
  2. pages de `app/`, `components/`, `lib/` (hors `lib/db` et `lib/external`), et tout `features/X/` hors `server/` : ni `lib/db`, ni `lib/external`, ni aucun `server/` de notre code (`react-dom/server` reste permis) ;
  3. `features/X/server/` : jamais `features/Y/server/`, par `@/` comme par `../../`.
  Lancée à blanc le 21/11 : aucune fonctionnalité n'importait le `server/` d'une autre, aucun écran `lib/db` ; deux fichiers importaient `lib/external` : `features/carte/hooks.ts` et `features/carte/ui/attribution-fond-carte.tsx` (fond de carte). Vérifiée en échec : 8 imports interdits écrits exprès → 8 erreurs ; 4 imports permis → 0 erreur ; une page qui importe un service → 1 erreur.
- **Exception, `features/carte` → `lib/external/fond-carte` :** MapLibre télécharge le style et les tuiles chez OpenFreeMap depuis le navigateur ; les faire passer par notre serveur alourdirait tout sans rien apporter. L'adresse reste à un seul endroit (`config/sources.json` → l'adaptateur), ce qui garde l'esprit de la règle 9. Toute autre API externe appelée depuis le navigateur reste refusée.
- **Pas couvert par la règle (restent des règles écrites, `01` § 4) :** `requetes.ts` sans `lib/external` ; `lib/geo`, `lib/dates`, `lib/impact` sans base, réseau ni horloge ; `etl/` et `apps/web` qui ne s'importent pas.
- **Écarté :** `eslint-plugin-boundaries` ou `eslint-plugin-import` (une dépendance de plus pour ce que la règle intégrée fait) ; motifs « gitignore » (`group`) au lieu d'expressions régulières (les chemins `../` y sont mal pris en compte, l'exception du fond de carte s'y écrit mal).
- **Impact :** `eslint.config.mjs` ; `01` § 4 ; vérifiée sur chaque PR par `verifier` (D110).

## D112 — Écran de lancement : logo et accroche, en CSS seul ; logo en texte
- **Date :** 24/11/2026
- **En clair :** à chaque ouverture de l'application, un écran violet montre le logo et « Allez-y en train. Bourgogne-Franche-Comté » pendant environ 2 secondes, puis s'efface en fondu. Il cache le chargement au lieu de le rallonger : pendant ce temps, l'application démarre et cherche la position en dessous. Le logo devient le nom écrit, sa dernière lettre en jaune.
- **Décision :** maquette « Lancement », variante B (choix de Hardy). `components/ui/ecran-lancement.tsx`, placé dans `app/(app)/layout.tsx` :
  1. **sans JavaScript** : il est dans le HTML de départ, donc visible dès la première image, même hors ligne ou si les scripts tardent ; une animation CSS l'efface, puis `visibility: hidden` le retire (plus aucun toucher bloqué) ;
  2. **une fois par ouverture** : la mise en page `(app)` ne se recharge pas d'un écran à l'autre, il ne se rejoue donc pas en naviguant ; une app ramenée de l'arrière-plan ne le rejoue pas non plus ;
  3. **durées** en jetons de `globals.css` (`--lancement-apparition` 400 ms, `--lancement-affichage` 1 200 ms, `--lancement-disparition` 400 ms), proposées et à régler sur l'iPhone ; « réduire les animations » : pas de fondu, l'écran part après l'affichage ;
  4. **décor seulement** : `aria-hidden`, les lecteurs d'écran lisent la page en dessous ;
  5. **textes** : `marque.accroche` (nouveau, `config/marque.ts`) et `parametres.region.nom`, rien en dur.
- **Fond de la marque dès la première image** (recommandation de Claude, acceptée par Hardy) plutôt qu'un fondu depuis le noir : sur Android, l'écran de démarrage du système précède le nôtre ; sa couleur (`background_color` du manifest) passe de `#fbf7fb` à la couleur de la marque, et l'icône a déjà ce fond : les deux s'enchaînent sans saut.
- **Logo en texte** (choix de Hardy, maquettes « Lancement » et « Accueil ») : le composant `Logo` écrit `marque.nom` et colore sa dernière lettre (`--logo`, `--logo-sur-hero`), partout (en-tête sur ordinateur, À propos, lancement). Un seul nom pour les lecteurs d'écran (`role="img"`, `aria-label`). Provisoire : le remplacer par une image (SVG ou PNG) après la soutenance ne touche que `logo.tsx`. Les icônes de l'application (`public/icones/`) gardent le pictogramme, elles aussi provisoires.
- **Tests :** le `test` commun des parcours cache l'écran (une feuille de style ajoutée au document, rien dans l'application) ; seul `lancement.e2e.ts` le garde. « Visible à l'ouverture » se vérifie dans le HTML reçu, pas dans le navigateur, où la page peut finir de charger après les 2 s.
- **Écarté :** un écran piloté par JavaScript (il n'apparaîtrait qu'après le chargement des scripts, page blanche avant) ; un fondu depuis le noir (saut de couleur après l'écran d'Android) ; les images de démarrage de l'iPhone (`apple-touch-startup-image`) : une image par taille d'écran, à refaire quand le logo changera, reporté (`A-FAIRE` § 3) ; le style « logo en texte » sur le seul écran de lancement (deux logos dans l'application).
- **Impact :** `components/ui/ecran-lancement.tsx`, `components/ui/logo.tsx`, `app/(app)/layout.tsx`, `app/manifest.ts`, `config/marque.ts`, `styles/globals.css`, `lib/classes.ts` ; `06` § 2 et § 7 ; `GLOSSAIRE`.

## D113 — Premier lancement : bienvenue, position demandée au toucher, jamais par-dessus l'écran de lancement
- **Date :** 24/11/2026
- **En clair :** la première fois qu'on ouvre l'application, un écran explique à quoi elle sert avant que le téléphone demande la position : sa fenêtre n'apparaît qu'au toucher de « Utiliser ma position ». On peut aussi taper une ville ou toucher une gare, sans donner sa position. Les fois suivantes, on arrive directement dans Explorer, et la position n'est demandée qu'une fois le logo parti.
- **Constat de Hardy (24/11, iPhone) :** la fenêtre de position s'ouvrait dès l'ouverture, par-dessus l'écran de lancement (D112), qu'on ne voyait plus ; et sans explication, beaucoup refusent.
- **Décision :** remarque ① du professeur, maquette « Accueil », écran 1 (PR 3 sur 4 du plan : lancement, premier lancement, écran 2, écran 3a) :
  1. **écran de bienvenue** (`features/explorer/ui/ecran-bienvenue.tsx`) : plein écran sur le fond de la marque, au-dessus du menu (fenêtre modale Radix : menu et Explorer cachés aux lecteurs d'écran, pas de fermeture par Échap) ; photo en haut dans la courbe de la fiche lieu (`entete-arc`), une au hasard parmi `PHOTOS_ACCUEIL`, crédit ⓘ ; « Utiliser ma position », recherche de ville ou de gare, trois grandes gares de la région, « Votre position n'est jamais enregistrée par <marque> » ;
  2. **quand :** au premier lancement seulement, repère « accueil vu » sur l'appareil (`wagoo-accueil-vu`, un simple oui, jamais une position : règle 5) ; un lien avec une gare (`?gare=`) ouvre toujours Explorer ;
  3. **position** : au premier lancement, demandée **au toucher** de « Utiliser ma position » ; ensuite, **après l'écran de lancement** (`useLancementTermine`, `lib/ecran-lancement.ts`, qui attend la fin de son animation CSS : aucune durée recopiée) ; jamais tant qu'une gare choisie à l'accueil n'est pas arrivée dans l'URL (défaut trouvé par le parcours, corrigé avant la PR) ;
  4. **aucun nouvel état du trajet** : l'accueil appelle les fonctions de départ existantes (`choisirGareEtFermer`, `choisirPoint`) ; la barre d'Explorer montre donc « Autour de Dijon » ou « Au départ de Beaune » sans code de plus ;
  5. **après le choix, écran 3a** (`ui/accueil-gare.tsx`, PR suivante, choix de Hardy : 3a plutôt que 3b) : « Votre gare de départ », la gare et son trajet (`accesGareProche` : la règle unique, D097, D102), « Changer », « Vous savez déjà où aller ? (facultatif) » et « Voir les sorties ». Sous-titre vrai dans tous les cas : « La plus proche de vous », « La mieux desservie près de vous » quand la gare proposée n'est pas la plus proche (D064), ou rien de tel pour une gare choisie. « Changer » et « Destination » ferment l'accueil et ouvrent la page « Trajet » (téléphone) ou ses feuilles (ordinateur), déjà là : aucune deuxième recherche. La fenêtre se ferme dans le même toucher (`flushSync`), sinon elle reprendrait le focus au champ et le clavier de l'iPhone ne s'ouvrirait pas. **Pendant la recherche de la gare, pas de fenêtre modale** (même aspect, `CadreAccueil modale={false}`) : essai de Hardy le 24/11, Safari et Chrome sur l'iPhone, la fenêtre de position de l'iPhone ne s'ouvrait plus avec la fenêtre modale ouverte pendant la demande, et s'ouvrait avec `main` (#171), où elle était fermée ; parcours : aucune fenêtre modale au moment de la demande (échoue sur l'ancien code). Le repère « accueil vu » s'écrit quand on quitte 3a ; un refus de position mène à l'écran « Dans quelle ville êtes-vous ? » d'Explorer, et 3a revient dès qu'une ville est choisie.
  6. **écran 2, « Dans quelle ville êtes-vous ? »** (position refusée ou introuvable, gare d'un lien disparue) : nouvel aspect de `EcranSansPosition` sur le fond de la marque, dans le cadre de l'accueil (même photo pendant toute la visite) ; **Explorer** : plein écran, par-dessus le menu, **sans fenêtre modale** (« Autoriser la localisation » redemande la position) ; **Lieux** : dans la page, menu du bas visible (recommandation de Claude, retenue par Hardy en attendant l'évaluation du parcours complet) ; message « Aucune gare trouvée » dans l'écran ; jeton `--action-sur-marque`.
- **Photos (choix de Hardy, 24/11) :** six lieux, tous à pied d'une gare desservie (`lieu_gare`, vérifié le 24/11) : Hôtel-Dieu de Beaune (≈ 16 min), basilique de La Charité-sur-Loire (≈ 10 min), château de Montbéliard (≈ 3 min), lac de Remoray (≈ 23 min depuis Labergement-Sainte-Marie), canal de Bourgogne à Migennes (≈ 10 min), belvédère de l'Hermitage à Saint-Claude (≈ 13 min). Quatre de Wikimedia Commons, deux de DATAtourisme (Licence Ouverte) ; WebP de 1 200 px au plus, 100 à 220 Ko (mesuré) ; crédit par le ⓘ, sources citées dans « Sources » (règle 8). Écartées : Combe Lavaux (≈ 3,5 km de la gare de Gevrey-Chambertin, au-delà de la marche) ; Saline royale d'Arc-et-Senans (son auteur demande un message avant usage, choix de Hardy). Une photo de plus = un fichier dans `public/accueil/` et une entrée de `photos-accueil.ts` ; un test vérifie le fichier et le crédit.
- **Écarté :** une route `/accueil` (redirection après coup, menu à cacher, Explorer recréé) ; l'accueil à chaque ouverture (la promesse des 30 secondes) ; une photo au hasard tirée de la base (appel réseau avant le premier écran, rien hors ligne, qualité et droits inégaux) ; attendre une durée fixe avant de demander la position (une deuxième copie de la durée de l'animation).
- **Impact :** `features/explorer/` (`accueil.ts`, `use-accueil.ts`, `contenu-accueil.ts`, `photos-accueil.ts`, `ui/ecran-bienvenue.tsx`, `ui/ecran-explorer.tsx`, `hooks.ts`), `lib/ecran-lancement.ts`, `features/localisation/ui/recherche-ville.tsx` (`surMarque`), `public/accueil/` ; parcours : `test.ts` marque l'accueil « vu » par défaut, `accueil.e2e.ts` ; `06` § 3 ; `GLOSSAIRE`.

## D114 — Catégories aussi dans « Filtres » ; « Réinitialiser » remet à zéro ce que la feuille montre
- **Date :** 24/11/2026
- **En clair :** les catégories (Enfants, Nature…) apparaissent maintenant aussi en haut de la feuille « Filtres », avec leurs icônes, dans le même état que sur la carte. « Réinitialiser » remet à zéro tout ce qu'on voit dans la feuille, et seulement ça : plus rien ne change sans qu'on le voie.
- **Constat :** remarque ② du professeur (21/11) ; « Réinitialiser » remettait les catégories à zéro alors que la feuille ne les montrait pas (confirmé dans `feuille-filtres.tsx`).
- **Décision :** maquette « Filtres » de Hardy (aspect seulement, Hardy prévoit de revoir cette partie avec les utilisateurs avant la sortie du MVP) :
  1. section « Catégories » en premier dans la feuille, « Tout » et les 5 catégories avec leurs icônes ; mêmes puces que la rangée de la carte (`ui/puces-categories.tsx`), partout où la feuille s'ouvre (Explorer, Lieux, destination choisie) ;
  2. un seul état : la feuille et la rangée lisent l'adresse de la page ; un choix d'un côté se voit aussitôt de l'autre, et la feuille rouverte montre l'état du moment ;
  3. une seule logique, en fonctions pures testées par paires (`filtres.ts`) : `basculerCategorie` (la rangée et la feuille) et `filtresReinitialises` ;
  4. « Réinitialiser » : tout ce que la feuille montre. Seul changement de comportement : destination choisie, il remet à zéro la date **et les catégories** (avant : la date seule, D086), puisqu'elles sont maintenant montrées.
- **Écarté :** la coche « ✓ » de la maquette (nos puces marquent la sélection par leur couleur, partout dans l'application) ; compter les catégories comme un seul filtre sur le bouton « Filtres » (le compte reste celui de D086).
- **Impact :** `features/explorer/filtres.ts`, `ui/puces-categories.tsx`, `ui/rangee-filtres.tsx`, `ui/feuille-filtres.tsx` ; parcours `filtres.e2e.ts` ; `06` § 3.

## D115 — Barre du trajet sur deux lignes quand une destination est cherchée
- **Date :** 24/11/2026
- **En clair :** tant qu'on ne cherche pas de destination, la barre en haut d'Explorer reste sur une ligne (« Autour de Dijon → Où aller ? »). Dès qu'une destination est cherchée dans la page « Trajet », elle passe sur deux lignes : « Départ  Dijon », puis « Arrivée  Beaune », avec le ✕ pour revenir.
- **Décision :** remarque ⑦ du professeur, maquette « Explorer » de Hardy, état 2 (la barre seulement : le reste de la maquette n'est pas repris ici) :
  1. deux lignes dès qu'une destination est cherchée, touchée ou texte tapé (« « beau » · 2 »), puisque les deux viennent de la page « Trajet » ; sinon, une ligne, inchangée ;
  2. départ en un mot (`nomDepartCourt`, fonction pure) : la commune de la position (« Ma position » si elle n'est pas connue), ou le nom de la gare choisie ; les noms pour les lecteurs d'écran restent « Départ : Autour de Dijon, modifier » ;
  3. anneau devant le départ, point plein devant l'arrivée, comme les champs de la page « Trajet » ; jetons existants seulement.
- **Écarté pour l'instant :** le bouton « Inverser départ et arrivée » (⇅) dans la barre ; choix de Hardy, il ira dans la page « Trajet », qui décide de la recherche (PR à part, après la date dans la page « Trajet »).
- **Impact :** `features/explorer/ui/barre-trajet.tsx`, `depart.ts`, `hooks.ts`, `contenu-trajet.ts`, `ui/trajet-explorer.tsx` ; parcours `explorer.e2e.ts` ; `06` § 3.

## D116 — La date dans la page « Trajet » : la ligne toujours, les pastilles avec Destination
- **Date :** 24/11/2026
- **En clair :** dans la page « Trajet » du téléphone, une 3ᵉ ligne dit pour quand on cherche (« Aujourd'hui · sam. 21 nov. »). Quand on choisit la destination, trois pastilles (« Aujourd'hui », « Demain », « Ce week-end ») permettent de changer de jour d'un toucher ; la ligne ouvre aussi le calendrier. C'est la même date que dans « Filtres » et sur la carte.
- **Décision :** remarque ③ du professeur (revient en partie sur D086 : la date reste aussi dans « Filtres »), maquette « Trajet » de Hardy ; choix de Hardy du 24/11 :
  1. la ligne « Date » toujours visible sous Départ et Destination, reliée en pointillés et marquée du calendrier ;
  2. les pastilles **seulement quand Destination (ou Date) est actif** : la date change les destinations proposées, pas les gares de départ, et avec le clavier ouvert la place va à la liste des gares ; le toucher d'une pastille ne prend pas le focus (le curseur reste dans Destination) ;
  3. ligne touchée : le clavier se ferme et le calendrier (`Calendrier`, borné aux horaires chargés) prend la place de la liste ; une date validée revient à Destination ;
  4. **un seul état**, la date de l'adresse de la page : `ui/date-trajet.tsx` la lit et l'écrit lui-même (`useFiltres`), sans props en cascade ; case de date commune avec « Filtres » (`ui/choix-date.tsx`) ;
  5. « Les plus proches en train · demain » ; détail court de « Ce week-end » (« 21 – 22 nov. », `detailCourtWeekEnd`) ;
  6. inchangés : la page « Trajet » de Lieux (départ seul) et l'ordinateur (pas de page « Trajet », la date reste dans « Filtres » ; `A-FAIRE`).
- **Impact :** `features/explorer/date.ts`, `use-page-trajet.ts`, `ui/champs-trajet.tsx`, `ui/page-trajet.tsx`, `ui/zone-destination.tsx`, `ui/date-trajet.tsx`, `ui/choix-date.tsx`, `ui/feuille-filtres.tsx` ; parcours `explorer.e2e.ts` ; `06` § 3.

## D117 — ⇅ dans la page « Trajet » : inverser le départ et la destination
- **Date :** 24/11/2026
- **En clair :** dans la page « Trajet », un bouton ⇅ échange le départ et la destination : on part de Beaune pour aller à Dijon. S'il n'y a pas de train direct dans l'autre sens, l'application le dit et vide la destination.
- **Décision :** maquette « Trajet » de Hardy (24/11) ; choix de Hardy : ⇅ **dans la page « Trajet » seulement** (c'est elle qui décide de la recherche ; la barre d'Explorer reste un résumé, D115) :
  1. visible seulement avec une destination **touchée dans la liste** (un texte tapé n'est pas un lieu) ;
  2. au toucher : la gare en tête de la destination devient le départ (`?gare=`, comme un choix de gare) ; l'ancien départ est retrouvé dans la liste du nouveau, par sa gare ou une autre gare de la même ville (`destinationDeRetour` : Dijon-Porte-Neuve est sous « Dijon », D047) ; trouvé, il devient la destination ; sinon, « Pas de train direct de … à … » et la destination effacée ; un départ par la position devient un départ de la gare de la destination ;
  3. posé sur la remise en ordre de la page (#179) : une action `inverser` du réducteur pur, `resultatInversion` (fonction pure) et la même réaction que la vérification d'un changement de départ, au même endroit (`use-saisie-trajet.ts`) ; aucun nouvel état ailleurs ;
  4. aspect de la maquette : bouton carré de 44 px, bordure, fond de surface, icône en couleur principale, à droite et à cheval sur les deux champs ; le ✕ des champs se décale ; jetons existants seulement.
- **Écarté :** ⇅ dans la barre d'Explorer (deux endroits pour la même action) ; changer départ et destination dans la même mise à jour de l'adresse (deux écritures de l'adresse dans le même toucher : la seconde effacerait la première) ; la destination est donc posée une fois la liste du nouveau départ chargée.
- **Impact :** `features/explorer/saisie-trajet.ts`, `use-saisie-trajet.ts`, `ui/champs-trajet.tsx`, `ui/page-trajet.tsx`, `contenu-trajet.ts` ; parcours `explorer.e2e.ts` ; `06` § 3.

## D118 — Gares sur la carte : des points de loin, des trains de près, un bord jaune pour la destination
- **Date :** 24/11/2026
- **En clair :** quand on voit toute la région, les gares restent des petits points colorés selon le temps de train. Quand on zoome (à partir d'environ 15 gares visibles autour de Dijon), elles deviennent des icônes de train. La destination du trajet a un bord jaune. Les bulles du nombre de lieux sont décalées en haut à droite pour ne jamais être cachées.
- **Décision :** remarque ⑥ du professeur, maquette « Explorer » de Hardy (les icônes et leur changement au zoom seulement ; la mini-fiche des trains ne change pas) ; choix de Hardy du 24/11 :
  1. **de loin** : les points d'aujourd'hui, inchangés (leur couleur dit le temps de train, D055) ;
  2. **de près** : icône de train inversée, fond blanc, contour et train **dans la couleur de la tranche** (`traitTranche`, recommandation de Claude : on reconnaît la même gare et sa distance en zoomant) ; la gare touchée grandit, comme avant ;
  3. **seuil** `carte.zoomIconesGares` = **9,75**, mesuré : sur un écran d'iPhone centré sur Dijon, avec les gares desservies le 26/11, 18 gares visibles à 9,5, 13 à 10 (≈ 15 vers 9,75), 26 à 9 (critère de Hardy : ≈ 15 gares ; une vingtaine ou plus, des points) ; à ajuster sur l'iPhone (la feuille à mi-hauteur cache la moitié du bas) ; la première proposition de Claude (12) aurait laissé une seule gare visible ;
  4. **la destination du trajet** (`filtres.destination`, la ligne « Arrivée ») : bord jaune (`--map-gare-choisie`, l'accent de la marque), de loin comme de près ;
  5. **bulles** : `acces.bullesDecalagePx` passe de [20, −5] à [22, −18] (en haut à droite) ; les gares restent des boutons au-dessus du dessin de la carte, les bulles dessinées dans la carte ne peuvent pas passer devant (solution 1, choix de Hardy) ;
  6. rien ne change dans le fonctionnement : mêmes boutons de 44 px, mêmes noms ; l'état « de près » ne change qu'au passage du seuil (`garesEnIcones`, fonction pure).
- **Écarté :** tout en violet (la légende 30 / 60 / 90 n'aurait plus servi) ; les bulles vraiment devant (points dessinés dans la carte avec des boutons invisibles : conflit de toucher ; ou bulles en boutons recalculées à chaque mouvement : risque de lenteur sur l'iPhone, D095) : `A-FAIRE`.
- **Impact :** `config/parametres.json` et son schéma (`packages/commun`), `features/carte/zoom-gares.ts`, `ui/marqueurs-carte.tsx`, `ui/carte-explorer.tsx`, `features/destinations/presentation.ts`, `styles/globals.css` ; parcours `carte-gares.e2e.ts` ; `06` § 3.

## D119 — Épingles des lieux : une goutte dont la pointe marque le lieu, le lieu touché plein
- **Date :** 24/11/2026
- **En clair :** sur les cartes, un lieu n'est plus un rond blanc mais une épingle en forme de goutte, lilas avec un contour violet, dont la pointe tombe exactement sur le lieu. Le lieu qu'on vient de toucher a une épingle plus grande, violette, sans anneau autour.
- **Décision :** remarque ⑥ du professeur (« catégories en épingle sans conflit avec le contour de sélection »), maquette « Explorer » de Hardy ; étude d'impact validée le 24/11 :
  1. la même goutte sur les deux cartes, par une seule fonction pure (`formeEpingle` : cercle et pointe à √2 fois le rayon sous le centre, les côtés touchant le cercle à 45°) : dessinée en image dans la carte d'Explorer (`icones-categories.ts`, deux images par catégorie, la pointe en bas : `icon-anchor: bottom`), et en boutons sur la carte d'une destination (`MarqueursLieux`, `anchor="bottom"`) ;
  2. le lieu touché dans Explorer prend l'épingle pleine et passe devant (`symbol-sort-key`) : la couche des lieux reçoit le lieu touché, seul ajout de logique ; la mini-fiche ne change pas ;
  3. couleurs par jetons : `--epingle-bg` et `--epingle-trait` (les couleurs de sélection), `--epingle-touchee-*` ; l'icône garde la couleur de sa catégorie ; tailles de la maquette (30 et 40 px).
- **Écarté :** l'ombre de la maquette (pas de jeton d'ombre pour un dessin SVG ; à ajouter si Hardy la veut) ; les bulles devant les gares (D118, `A-FAIRE`).
- **Impact :** `features/carte/epingle.ts`, `icones-categories.ts`, `ui/couche-lieux.tsx`, `ui/carte-explorer.tsx`, `ui/marqueurs-carte.tsx`, `styles/globals.css` ; parcours `epingles.e2e.ts` ; `06` § 3.

## D120 — Feuille d'Explorer : glissée au doigt partout sur elle, arrêtée selon la vitesse
- **Date :** 25/11/2026
- **En clair :** sur le téléphone, la feuille des résultats se glisse avec le doigt n'importe où sur elle, pas seulement par son petit trait, et elle suit le doigt ; au lâcher, elle va à la position la plus proche, ou plus loin si on l'a lancée vite, comme dans Google Maps. À l'ouverture, elle est toujours à moitié.
- **Décision :** remarque ④ du professeur, comportement précisé par Hardy le 21/11 et le 25/11 ; étude d'impact validée le 25/11, en deux PR (A : le geste ; B : retrait du bouton « Carte plein écran / Afficher la liste », seulement si A convient sur l'iPhone) :
  1. **un seul état**, celui qui existait (`positionFeuille` : en bas, à moitié, en haut) ; sur téléphone, la feuille a toujours la hauteur de l'écran et sa position n'est qu'un décalage (`transform: translateY(var(--resultats-haut))`) ; pendant le geste, le doigt fixe ce décalage, sans état React ; au lâcher, une seule mise à jour, et la variable reprend le décalage dans la même image. *Modifié le 25/11 après l'essai de Hardy sur l'iPhone :* la première version gardait la feuille à la hauteur de sa position (`top`) et ajoutait le décalage du doigt ; le contenu manquait pendant la montée (seule la demi-feuille était dessinée) et la feuille sursautait au lâcher (deux animations, `top` remettant la liste en page à chaque image) ;
  2. **toutes les décisions en fonctions pures** (`position-feuille.ts`, testées en paires) : qui prend le geste (`preneurDuGeste` : horizontal, la rangée « Près de vous » ; vertical, la feuille, sauf tout en haut où la liste défile, et où seul un geste vers le bas avec la liste à son début redescend la feuille), le haut sous le doigt (`hautSousLeDoigt`), la vitesse des 100 dernières ms (`vitesseAuLacher`), le cran visé (`positionAuLacher` : où la vitesse porterait la feuille en 200 ms) ; moins de 8 px : un toucher, qui ouvre ce qu'il touche, et un glissement n'ouvre jamais une carte. Ces trois valeurs sont des réglages de départ, à juger sur l'iPhone ;
  3. lecture des événements tactiles dans `use-glissement-feuille.ts` (`touchmove` non passif : seul moyen d'empêcher la liste de défiler quand la feuille prend le geste) ; hauteurs des positions lues sur deux repères invisibles posés avec les mêmes variables CSS que la feuille ;
  4. hors du haut, la liste revient à son début (elle ne défile pas à moitié) ; un élément atteint au clavier sous le bas de l'écran fait monter la feuille ; `masqueEnBas` (la carte) mesure le haut visible de la feuille ; la mention du fond de carte passe dans la feuille pour la suivre ; la carte et la mini-fiche suivent au lâcher seulement (21/11) ; la poignée garde le toucher et le clavier (Entrée, ↑, ↓) pour VoiceOver.
- **Écarté :** `vaul`, déjà utilisé pour les feuilles modales (« Filtres »), dont la technique est reprise (hauteur complète, un seul décalage) : il calcule ses positions depuis le bas de la fenêtre (notre feuille est posée sur le menu), c'est une fenêtre modale (la carte doit rester utilisable autour), et il faudrait un autre panneau sur ordinateur ; les événements `pointer` (le navigateur reprend le geste pour défiler, et la feuille ne peut plus redescendre) ; déplacer le `top` pendant le geste (la liste est remise en page à chaque image).
- **Limite :** à la souris (fenêtre étroite sur ordinateur), la feuille ne se glisse plus ; la poignée garde le clic et le clavier.
- **Suite (25/11) :** le départ brutal de chaque animation sur l'iPhone, et les plantages de Safari, venaient de la longueur de la liste (101 destinations) : la feuille en montre 10, puis « Voir plus » (D122).
- **PR B (25/11) :** le bouton « Carte plein écran / Afficher la liste » est retiré ; la carte en grand : la feuille baissée au doigt, ou par sa poignée (toucher, flèches du clavier). Le bouton « Recentrer » reste.
- **Impact :** `features/explorer/position-feuille.ts`, `use-glissement-feuille.ts`, `ui/feuille-resultats.tsx`, `ui/resultats-explorer.tsx` ; parcours `feuille-glissement.e2e.ts` ; `06` § 4.

## D121 — Onglet Lieux en rangées : une par gare d'arrivée, 8 lieux, une base pour d'autres rangées
- **Date :** 25/11/2026
- **En clair :** la page Lieux ne montre plus une seule longue liste, mais une rangée par gare où l'on va en train direct, celles qui ont des photos d'abord puis la plus proche, avec ses premiers lieux qu'on fait défiler de côté et « Voir tout » pour ouvrir la fiche de la destination. Plus tard, d'autres sortes de rangées pourront s'ajouter à la même page.
- **Décision (Hardy, maquette « Lieux-Rangees », étude d'impact du 25/11) :**
  1. **une rangée par gare d'arrivée** (pas par ville : les rangées suivent les distances à pied depuis une gare, et une rangée de ville serait trop grosse ; par ville plus tard, avec d'autres contenus) ; **8 lieux** au plus (`limites.lieuxParRangee`), puis « Voir tout » vers la fiche destination de la gare ;
  2. **une nouvelle route** `GET /api/lieux/rangees` (`05` § 3.6 ter), mêmes filtres et mêmes exclusions que `/api/lieux`, écrits **une seule fois** (`lieuxDesGaresAtteintes`) ; pagination par rangées (`limites.rangeesParPage`) ; `/api/lieux` reste jusqu'à ce que l'écran n'en ait plus besoin ;
  3. **une base pour grandir :** chaque rangée porte une sorte (`type: 'gare'`, union discriminée) ; une autre sorte (par ville, événements…) s'ajoute comme une variante, sans changer les autres ;
  4. un lieu à pied de deux gares est dans les deux rangées, comme sur leurs fiches ; le nombre du titre compte les lieux distincts ;
  5. ordinateur : le plus simple, les mêmes rangées (la soutenance se fait sur téléphone) ;
  6. découpage : PR 1 la route et la requête (rien de visible), PR 2 l'écran et la carte sur photo, PR 3 le retrait de l'ancienne liste ;
  7. **ordre des rangées** (Hardy, 25/11, après mesure) : celles qui ont au moins un lieu avec photo d'abord, puis la plus courte en train, tant que `photos.enPremier` (D104, temporaire ; `false` redonne l'ordre par le temps de train seul). Mesuré au départ de Dijon (base locale) : par le temps de train seul, les trois premières rangées n'avaient aucune photo (Gevrey-Chambertin, Genlis, Ouges) ; 13 rangées sur 65 n'en ont aucune.
  8. **« Voir tout » sur chaque rangée, même à un seul lieu** (Hardy, 25/11) : la fiche de la gare montre toutes les catégories, les trains et la carte ; mesuré au départ de Dijon : 41 rangées sur 65 montrent déjà tous leurs lieux, 11 n'en ont qu'un.
  9. **PR 3 (25/11) :** `GET /api/lieux` retirée avec son service, sa requête de liste et `limites.lieuxParPage` ; `lieuxDesGaresAtteintes` reste, seule source des lieux de l'onglet. Les tests de ce qu'elle écartait ailleurs (« Près de vous », fiche destination, fiche de ville) vivent dans `lieux-ecartes.integration.test.ts`.
- **Écarté :** garder la liste à plat (maquette de Hardy) ; une rangée par ville maintenant (lieux de plusieurs gares, « Voir tout » vers une seule fiche) ; toutes les rangées d'un coup (plus de 100 gares).
- **Impact :** `config/parametres.json` (`limites.lieuxParRangee`, `limites.rangeesParPage`), `packages/commun/src/parametres.ts`, `features/lieux/schemas.ts`, `features/lieux/server/requetes-accessibles.ts`, `requetes-rangees.ts`, `rangees.ts`, `app/api/lieux/rangees/route.ts` ; test d'intégration `lieux-rangees.integration.test.ts` ; `05` § 2 et § 3.6 ter, `GLOSSAIRE`. PR 2 : `features/lieux/ui/rangees-lieux.tsx`, `rangee-gare.tsx`, `carte-lieu-sur-photo.tsx`, `features/destinations/liens.ts`, `useRangeesLieux` ; jetons `--sur-photo-voile`, `--sur-photo-texte-muted`, `--carte-rangee-*`, `--pastille-train-*` ; parcours `lieux.e2e.ts` ; `06` § 5 ; l'ancienne liste (`liste-lieux-accessibles.tsx`, `useLieuxAccessibles`) retirée, la route `/api/lieux` reste pour la PR 3.

## D122 — Feuille d'Explorer : 10 destinations, puis « Voir plus »
- **Date :** 25/11/2026
- **En clair :** la feuille d'Explorer ne montre plus toutes les gares d'un coup, mais les 10 plus proches en train ; « Voir plus » en ajoute 10 à chaque fois. Le nombre total reste écrit en haut, et la carte garde toutes les gares. Avec toute la liste, la feuille partait d'un coup au lieu de glisser, et Safari finissait par fermer la page sur l'iPhone.
- **Décision (Hardy, 25/11, après les essais sur l'iPhone) :**
  1. **cause trouvée en retirant un suspect à la fois sur l'iPhone** (L89, essais de Hardy) : avec 3 destinations et sans « Près de vous », carte présente, la feuille glisse parfaitement ; avec la liste complète (101 destinations au départ de Dijon, ≈ 7 900 éléments dans l'écran), son départ est brutal et la page finit par planter (vu sur la version A, et dès qu'on bouge la feuille avec « Près de vous » caché) ; avec 10 destinations et « Près de vous » (2 808 éléments), tout est fluide ;
  2. **10 destinations** (`limites.destinationsParPage`), puis « Voir plus » en ajoute autant ; le seul état est le nombre de pages montrées, ce qu'on montre en découle (`destinationsMontrees`, fonction pure testée en paires) ; le compte « 101 destinations » annonce toujours toute la liste ; la carte, la recherche de destination (D084) et les bulles gardent la liste complète ;
  3. ce choix sert aussi la feuille d'aujourd'hui (sans glissement au doigt) : PR à part, fusionnée avant #185 (D120).
- **Écarté :** montrer toutes les gares en ne fabriquant que les cartes visibles (« virtualisation », comme les listes natives de Google Maps) : une bibliothèque de plus, des cartes de hauteurs différentes, le défilement vers la destination cherchée (D084), le clavier et VoiceOver à reprendre, environ une journée avant le gel du 27/11 : reporté (`A-FAIRE` § 3) ; ne pas dessiner les cartes hors de l'écran (`content-visibility`) : Safari fermait la page dès qu'on bougeait la feuille (essai du 25/11) ; l'essai F (variable non héritée, mesuré dans Chromium seulement) : il réduisait le recalcul du style sans supprimer les sauts.
- **Impact :** `config/parametres.json` (`limites.destinationsParPage`) et son schéma (`packages/commun`), `features/destinations/presentation.ts` (`destinationsMontrees`), `ui/section-destinations.tsx` ; tests `presentation.test.ts`, parcours `destinations-voir-plus.e2e.ts` ; `04` § 2, `06` § 3.

## D123 — Descriptions ajoutées : une table par origine, Wikipédia d'abord, nos propres textes préparés
- **Date :** 26/11/2026
- **En clair :** les lieux sans description pourront montrer le début de leur article Wikipédia. Les textes ajoutés vont dans une table à part, où chaque ligne dit d'où vient le texte : Wikipédia aujourd'hui, nos propres textes plus tard, sans nouvelle migration. On ne cherche jamais un article par le nom du lieu : on suit le lien posé sur le lieu dans OpenStreetMap, et on vérifie qu'il parle bien de ce lieu.
- **Mesures du 26/11** (base locale, lieux montrés) : **1 411 lieux près des gares sans description**, dont **356 avec un article Wikipédia en français** (349 articles différents) et 277 avec seulement une fiche Wikidata ; dans toute la région, 7 327 sans description, **1 471 avec un article en français**, dont **1 435 avec aussi une fiche Wikidata**. Presque tous viennent d'OSM (les fiches DATAtourisme ont leur description, D105).
- **Décision (Hardy, 26/11) :**
  1. **une table, pas une colonne par source** : `description_lieu` (`03` § 3.6 quater), une ligne par lieu et par **origine** (`wikipedia`, `wagoo`) ; chaque traitement ne remplace que les lignes de son origine. Ajouter une source de textes = des lignes, pas une migration ;
  2. **priorité à l'affichage** : nos textes (`wagoo`), puis la description de la source du lieu (`lieu.description` : DATAtourisme, OSM), puis Wikipédia. La table garde tous les textes : retirer le nôtre fait revenir le suivant ;
  3. **Wikipédia** (`pnpm etl descriptions_wikipedia`, `04` § 4.6 quater) : seulement l'article du tag OSM `wikipedia` (`lieu.wikipedia`), en français, jamais une recherche par nom ; l'introduction en texte brut (`prop=extracts`, `exintro`) ; **contrôles**, dans le doute rien : pas un lien vers une section d'article (ajouté après la première mesure : 6 cas, dont un puits de mine qui recevait le texte de sa commune), article existant, pas une page d'homonymie, **même fiche Wikidata** que le lieu quand il en a une, sinon pas l'article de sa commune ; nettoyé et coupé comme D105 ; crédit « Wikipédia », licence CC BY-SA 4.0, lien vers l'article ;
  4. **préparé, pas fait** : l'origine `wagoo` est acceptée par la table dès maintenant ; nos textes seront rangés par la **clé du lieu** (D052, jamais son nom), d'abord dans un fichier du dépôt relu en PR (comme `corrections_manuelles.csv`), puis par un écran d'administration si le MVP est accepté. **Jamais un texte saisi directement en base** : le traitement recharge les lieux, et la démo doit rester reproductible (règle 10) ;
  5. **deux PR** : les données (table, traitement, rapports à relire), puis l'affichage, **après validation d'un échantillon par Hardy**.
- **Modifié le 26/11, avant l'affichage (Hardy) :**
  1. **ordre précisé** : nos textes, puis **DATAtourisme**, puis **Wikipédia**, puis la description des **autres sources (OSM)**. Mesure sur les lieux qui ont les deux textes : DATAtourisme 822 caractères en moyenne contre 322 pour Wikipédia (310 lieux) ; OSM 86 contre 328 (32 lieux, dont 22 de moins de 80 caractères et une adresse web). Liste des sources qui passent avant Wikipédia : `lieux.descriptionsAvantWikipedia` ;
  2. **textes courts gardés** : 139 textes Wikipédia de moins de 80 caractères (« Le château de X est un château situé à X »), justes, et plus longs que la plupart des descriptions OSM ;
  3. **licence** : CC BY-SA 4.0, licence libre (usage commercial permis) à trois conditions, toutes affichées sous le texte : l'auteur (« Wikipédia », lien vers l'article et son historique), la licence (liée), et l'indication que le texte est modifié (« extrait » : coupé et nettoyé). Le partage dans les mêmes conditions vaut pour ce texte, pas pour l'application.
- **Ce qui peut changer sans toucher au schéma :** l'ordre de priorité (`lieux.descriptionsAvantWikipedia` et `choisirDescription`), les paramètres d'appel (`wikipedia.textes`), une nouvelle origine de textes (la contrainte `CHECK` à étendre par une migration d'une ligne).
- **Écarté :** une colonne `description_wikipedia` dans `lieu` (une migration par source, et nos textes sans place) ; chercher l'article par le nom du lieu (des dizaines de « Château » et de « Puits couvert ») ; les 277 lieux à fiche Wikidata seule, sans mesure de ceux qui ont un article en français ; déplacer les descriptions DATAtourisme dans la table la veille du gel (3 800 fiches qui marchent, `A-FAIRE` § 3).
- **Impact :** migration `0018`, `apps/web/src/lib/db/schema.ts`, `packages/commun` (`ORIGINES_DESCRIPTION`, paramètres `wikipedia.textes` et `controles.descriptionsWikipediaMin`), `config/parametres.json`, `etl/src/sources/descriptions-wikipedia.ts`, `transformations/wikipedia-textes.ts`, `chargement/descriptions-wikipedia.ts` ; `02` § 2.3 bis, `03` § 3.6 quater, `04` § 4.6 quater, `GLOSSAIRE`, `A-FAIRE`.

## D124 — « Retirer » un lieu le masque, ne le supprime plus
- **Date :** 26/11/2026
- **En clair :** quand on retire à la main un lieu qui n'est pas une sortie, il reste dans la base, caché de tous les écrans, comme les piscines. Avant, il était effacé au rechargement suivant. Supprimer la ligne de correction le fait revenir.
- **Décision (Hardy, 26/11) :** l'action `retirer` de `corrections_manuelles.csv` garde le lieu tel quel et met `lieu.masque` à vrai (`corrigerLieu` ne renvoie plus jamais « rien » ; `lieuMasque`, qui remplace `masqueParSousCategorie`, décide : `retirer` → masqué, `inclure` ou `reclasser` → jamais, sinon la sous-catégorie). Règle de Hardy (D093) : on ne supprime jamais un lieu de la base, on choisit ce qu'on montre.
- **Raison :** porte sœur oubliée de D093, qui avait corrigé la même erreur pour les piscines (« non chargé » à l'import voulait dire « supprimé » au rechargement).
- **Effet sur les doublons :** un lieu masqué reste dans le calcul des doublons ; retirer le lieu gardé d'une paire cache donc aussi son jumeau de l'autre source. C'est voulu : on retire le lieu, pas une de ses copies (déjà le cas pour les piscines : « Centre nautique » d'OSM, doublon du « Centre Nautique » de DATAtourisme).
- **Mesuré le 26/11** sur une copie temporaire de la base locale (`datatourisme`, `osm`, `rattachements` hors ligne, puis copie supprimée) : une seule ligne `retirer` (Médiathèque Henri Vincenot) : le lieu est en base, masqué, relié à aucune gare, sans doublon ; 12 243 lieux au lieu de 12 242, 2 568 liens « à pied », inchangés. Les trois escape games de D061 sont des `reclasser` (sans catégorie secondaire), visibles, inchangés.
- **Pas touché, à décider :** les lieux écartés par leur nom (`noms_exclus.csv`, D045 : « visite guidée », « retable », « fermé définitivement »…) ne sont toujours pas chargés, comme les hôtels et restaurants écartés par les règles : ce sont surtout des activités et des objets, pas des lieux (`A-FAIRE` § 1).
- **Impact :** `etl/src/transformations/corrections.ts`, `etl/src/sources/lieux.ts`, `etl/src/transformations/lieux.ts` (raison d'écart `correction` retirée ; remarque « masqués par une correction » dans le rapport), `etl/src/regles/corrections_manuelles.csv` (en-tête) ; tests `corrections.test.ts` ; `03` § 3.6, `04` § 4.5.

## D125 — Feuille d'Explorer d'après la maquette B-Max-2, sans nouvelle donnée
- **Date :** 26/11/2026
- **En clair :** la feuille d'Explorer prend l'aspect de la maquette de Hardy : « Votre gare » devient un billet violet (prochain train, « Vers Beaune »), « Près de vous » reprend les cartes de l'onglet Lieux, et chaque destination devient un billet. Rien de neuf n'est demandé au serveur.
- **Décision (Hardy, 26/11) :**
  1. **maquette B-Max-2 plutôt que B-Max-4** : une seule case « Prochain train » (B-Max-4 montrait le prochain aller deux fois) ; pas de compteurs « + 8 allers » ni « + 9 retours » (ils demanderaient une nouvelle donnée de la requête des destinations, `A-FAIRE` § 3) ;
  2. **« Vers » au lieu de « Direction »** : on connaît la destination la plus proche desservie par le train, pas son terminus ;
  3. **les états manquants** ont été dessinés par Claude Design (`design/maquettes/maquettes-feuille-explorer/`, A1 à D2) et sont tous gardés ;
  4. **« Près de vous » et les cartes sans photo = `CarteLieuSurPhoto` de Lieux**, même taille (pas de code en double) ; **pastilles de catégories = `PastillesCategories`** ; **noms de gares de « Prochain train » coupés par « … »** dans une largeur fixe ; « Faisable dans la journée » partout ;
  5. **une PR par section**, chacune montrée sur le tunnel avant la suivante : « Votre gare », « Près de vous », carte de destination.
- **Règles d'harmonie :** deux hauteurs de pastilles (40 px en haut, 28 px dans les cartes ; « Changer » 32 px dans une zone de 44 px) ; échelle de texte de `globals.css` ; une forme de case par carte ; jetons seulement (`--pointilles-sur-marque`, `--trait-sur-marque` ajoutés) ; noms accessibles qui contiennent le texte visible (« Voir l’itinéraire » pour « Itinéraire »).
- **Écarté :** B-Max-4 (doublon, compteurs) ; « Direction » (inexact) ; les compteurs calculés à partir des appels de la fiche destination (10 demandes par écran).
- **Impact :** `features/gares/ui/carte-votre-gare.tsx`, `lien-itineraire.tsx` ; `features/explorer/billet-votre-gare.ts` (+ test), `contenu-trajet.ts`, `ui/resultats-explorer.tsx` ; `features/destinations/presentation.ts` (`prochainTrainDirect` structuré) ; `styles/globals.css` ; parcours `votre-gare`, `explorer`, `pres-de` ; `06` § 4.
- **Modifié après coup (27/11) :** carte de destination d'après la maquette **V2** (Hardy) : la ligne du billet ne porte que les deux heures et la pastille de durée, qui ne bouge donc jamais ; noms de gare dessous, chacun sur sa moitié, coupés par « … » ; la pastille dit **la durée de ce train**, pas la plus courte du jour ; sans train : « aujourd'hui » le jour même, « ce jour » une autre date ; **pas de bande lavande** derrière « En train direct » (Hardy) ; **légende des temps gardée en points et texte** (une pastille = un état ou une action d'un élément ; la légende est une aide de lecture, 27/11) ; encoches du talon de la couleur du fond de la feuille.

## D126 — Plan de secours de la soutenance : l'application sur l'ordinateur, sans tunnel
- **Date :** 27/11/2026
- **En clair :** le jour J, on montre le site en ligne ; si le Wi-Fi ou le serveur tombe, on passe à la même application qui tourne déjà sur l'ordinateur de Hardy (`http://localhost:3000`), avec ses données. Le tunnel n'est pas un secours : il passe par Internet.
- **Décision (Hardy, 27/11) :**
  1. **ordre :** horaires SNCF rechargés en local → mise en ligne 0.6.0 → plan de secours (E16) ; les petits détails de Hardy viennent ensuite ;
  2. **le secours est une recette, pas une copie figée :** une commande reconstruit l'application depuis le code du moment ; seule la sauvegarde des données est à refaire quand les données changent (D078) ;
  3. **photos et fond de carte sans réseau :** rien à coder ; le partage de connexion du téléphone de Hardy en secours (les photos de Wikimedia et de DATAtourisme restent chez leur hébergeur, D100) ;
  4. **horaires :** rechargés avant la dernière mise en ligne qui précède la soutenance (fenêtre de 61 jours qui avance chaque jour, D037).
- **Écarté :** le tunnel comme secours (dépend d'Internet) ; photos copiées en local pour la soutenance (stockage, adresses et crédits : un chantier, `A-FAIRE` § 3, après la soutenance) ; fond de carte PMTiles (même raison).
- **Impact :** `docker-compose.yml` (profil `demo`), `README.md`, `docs/07-contrat-infra.md` § 4 et 5, fiche E16 ; aucun changement de l'application en ligne ni de `pnpm dev`.
- **Modifié après coup (27/11, après-midi, Hardy) :** **le profil « démo » d'E16 est reporté.** Une coupure d'Internet est très rare (école d'informatique, jury de l'Open Data University en visio) ; le jour J : le site en ligne, le partage de connexion 4G de l'iPhone, et une vidéo de la démo enregistrée à l'avance. Si on le fait plus tard : fichier de données par clé USB (`A-FAIRE` § 3). La vraie question devient **montrer l'écran du téléphone pendant la visio**.
- **Modifié après coup (28/11, Hardy) :** une partie du jury est en visio : sans Internet, la soutenance ne tient pas, donc **pas de démo sans réseau**. Trois filets : le site en ligne ; l'application qui tourne déjà sur l'ordinateur de Hardy (base dans Docker, essai de l'image de production, `CLAUDE.md` § 16), rien à construire ; la vidéo de la démo. Le profil « démo » reste reporté.

## D127 — Démo mobile de 5 minutes : trois personnes, défauts corrigés pendant le parcours sur l'iPhone
- **Date :** 27/11/2026
- **En clair :** pendant la soutenance (12 min de diapositives, 8 min de questions), la démo sur le téléphone dure 5 minutes et suit trois personnes : une mère de famille, un touriste venu d'ailleurs, un voyageur dont le train a du retard. Le même déroulé sert pour la vidéo de secours.
- **Décision (Hardy, 27/11) :**
  1. **fil rouge :** les informations d'une sortie en train sont éparpillées sur plusieurs sites ; Wagoo les réunit au même endroit (tourisme pour les visiteurs, découverte pour les habitants) ;
  2. **déroulé :** ouverture, Explorer, filtre « Enfants » et fiche destination, onglet Lieux et « Y aller en train », « Près de vous » à la gare de Dijon, Sources ; le week-end reste en réserve pour les questions ;
  3. **défauts :** Hardy fait le parcours complet sur l'iPhone ; chaque défaut va dans `docs/equipe/scenario-demo.md` (« À vérifier »), puis test d'abord et correction ;
  4. **ordre des catégories voulu :** patrimoine, nature, culture, enfants, parcs, dans la fiche des lieux par gare et dans la barre d'Explorer (à faire pendant ce parcours).
- **Raison :** 5 minutes ne laissent qu'un geste utile par écran ; partir de personnes réelles montre à qui sert l'application.
- **Écarté :** trois parcours de 3 minutes (famille, touriste, week-end) prévus par la fiche E16.
- **Impact :** `docs/equipe/scenario-demo.md` (#215), fiche E16, `A-FAIRE` § 1.

## D128 — Explorer et Lieux partagent les catégories et le temps de train ; la distance reste à Explorer
- **Date :** 29/11/2026
- **En clair :** une catégorie ou un temps de train choisi sur Explorer est déjà choisi en arrivant sur Lieux, et l'inverse. La distance autour de soi, « faisable dans la journée » et la destination recherchée restent à Explorer, qui les retrouve au retour. La page Lieux montre toujours les lieux à pied des gares d'arrivée, jamais autour de l'utilisateur.
- **Décision (Hardy, 29/11) :**
  1. **communs aux deux onglets :** la gare de départ, la date (déjà communes depuis D070), les **catégories** et le **temps de train maximum** ; ils viennent toujours de l'écran qu'on quitte ;
  2. **propres à Explorer :** la distance (`rayon`), « faisable », la recherche et la destination ; chaque onglet les retrouve en mémoire, comme avant (D070) ; une mémoire ne ramène jamais un filtre commun, pour qu'une catégorie retirée sur Lieux ne revienne pas sur Explorer ;
  3. une seule fonction pure, `lienDOnglet`, avec les deux listes de clés (`features/explorer/filtres.ts`) ; la barre du bas l'utilise.
- **Raison :** la barre de filtres d'Explorer ne transmettait rien à celle de Lieux (vu par Hardy) ; les deux barres montrent les mêmes pastilles allumées et le même nombre sur « Filtres », donc rien ne change sans qu'on le voie, ce qui levait la crainte de D070 ; un seul état pour ce qui est commun (règle de Hardy sur le code maintenable).
- **Écarté :** partager aussi la distance (elle compte autour de l'utilisateur, la page Lieux compte autour des gares) ; faire suivre la destination recherchée (Lieux montre toutes les gares).
- **Impact :** `features/explorer/filtres.ts` (`filtresDeLUrl` → `filtresPropresDeLUrl`, `lienAvecDepart` → `lienDOnglet`), `app/(app)/nav-basse.tsx`, tests `filtres.test.ts`, parcours `explorer-en-vie.e2e.ts` (deux parcours réécrits), `06` § 6, `CHANGELOG`. Aucune base, aucune route, aucun changement d'apparence. Remplace en partie D070.

## D129 — « Les incontournables » : une rangée de plus en haut de Lieux, d'après la fréquentation 2024
- **Date :** 29/11/2026
- **En clair :** en haut de la page Lieux, une rangée « Les incontournables » montre les lieux les plus visités de la liste de Hardy qu'on peut atteindre en train direct depuis sa gare, dans l'ordre de la liste, avec les mêmes filtres que les autres rangées. Les rangées des gares ne changent pas.
- **Décision (Hardy, 29/11, maquette `design/maquettes/Lieux-Plus-Visites.dc.html`) :**
  1. **une rangée de plus**, en tête de la première page, avant « Lieux à visiter » et son nombre ; elle disparaît s'il ne reste aucun lieu ; les rangées des gares gardent leur ordre (D121, D104) ;
  2. chaque carte dit sa **gare et son temps de train** ; pas de « Voir tout » ; un même lieu peut être aussi dans la rangée de sa gare ;
  3. **sous-titre exact** (« D'après la fréquentation 2024 (BFC Tourisme, Côte-d'Or Attractivité) ») et **un ⓘ qui ouvre les sources**, comme le crédit des photos ; les deux documents vont dans `config/sources.json` et l'écran Sources (règles 3 et 8) ;
  4. la liste vit dans un **fichier du dépôt** (règles manuelles, comme les doublons et les corrections), avec la marche à suivre pour la modifier à la main ; les lieux sans gare à pied restent dans le fichier ;
  5. **liste de Hardy, du plus visité au moins visité** (2024) : 1 Basilique Sainte-Marie-Madeleine (Vézelay) · 2 Hôtel-Dieu – Hospices de Beaune · 3 Cascades du Hérisson (Ménétrux-en-Joux) · 4 Citadelle (Besançon) · 5 Chantier médiéval de Guédelon (Treigny) · 6 Musée des Beaux-Arts (Dijon) · 7 Basilique du Sacré-Cœur (Paray-le-Monial) · 8 Espace Sainte-Bernadette (Nevers ; fiche « Sanctuaire de Bernadette Soubirous ») · 9 Cathédrale Saint-Étienne (Sens) · 10 Grand site de Solutré (Solutré-Pouilly) · 11 Source du Lison (Nans-sous-Sainte-Anne) · 12 Saline royale (Arc-et-Senans) · 13 Jardin de l'Arquebuse (Dijon) · 14 Abbaye de Cluny · 15 Musée François Rude (Dijon) · 16 Cité internationale de la gastronomie et du vin (Dijon) · 17 Mont d'Or (Métabief) · 18 Les Anis de Flavigny (fiche « Fabrique des Anis de Flavigny ») · 19 MuséoParc Alésia (Alise-Sainte-Reine) · 20 Source du Doubs (Mouthe) · 21 Abbaye de Fontenay (Marmagne) · 22 Cité des Climats et vins de Bourgogne (Beaune) · 23 Moutarderie Fallot (Beaune) · 24 Château du Clos de Vougeot · 25 Château de Châteauneuf · 26 Cassissium (Nuits-Saint-Georges) · 27 Musée de la Vie bourguignonne (Dijon) · 28 Château de Bussy-Rabutin (Bussy-le-Grand) · 29 Tour Philippe le Bon (Dijon) · 30 Grottes de Bèze · 31 Musée archéologique (Dijon) · 32 Musée Magnin (Dijon) · 33 Château de Commarin · 34 Basilique Saint-Andoche (Saulieu) · 35 Château de Pommard · 36 Musée du vin de Bourgogne (Beaune).
- **Raison :** l'ordre « photo d'abord, puis le plus proche à pied » mettait en avant des lieux peu connus ; réordonner toutes les rangées aurait changé la logique de la page, une rangée à part la garde.
- **Écarté :** le texte Wikipédia comme signe de notoriété (1 601 lieux : trop pour trier) ; faire monter les rangées des villes qui ont un lieu de la liste (première idée, remplacée par Hardy le 29/11) ; une rangée de ville.
- **Sources vérifiées le 29/11 :** mémento du tourisme BFC Tourisme 2025, p. 67 (trois Top 5 de 2024 : sites gratuits, payants, naturels) ; bilan 2024 de Côte-d'Or Attractivité, p. 56–57 (enquête mensuelle des sites). Aucun des deux ne donne de licence : on n'utilise que l'ordre, en citant la source. Les deux n'ont pas le même détail : la Côte-d'Or est sur-représentée (L97).
- **Réponses de Hardy à l'étude d'impact (29/11) :** pas de ⓘ de crédit photo sur les cartes (il est sur chaque fiche, D103) ; 20 lieux au plus dans la rangée, réglé dans les paramètres (les rangées des gares en montrent 8) ; le fichier ne garde pas les chiffres de fréquentation ; le ⓘ des sources ouvre une petite bulle, avec le composant du crédit des photos, et renvoie aux sources de la page « Infos ».
- **Réalisé (29/11) :** #220 (données) et #221 (page), en attente de l'essai de Hardy sur l'iPhone ; plafond `limites.incontournablesMax` (20) ; ⓘ commun `components/ui/bulle-info.tsx`.
- **Impact :** fichier `etl/src/regles/incontournables.csv`, table à part `lieu_incontournable` (migration `0019`, #220 : la commande ne touche jamais les fiches des lieux), commande `pnpm etl incontournables`, `04` ; `/api/lieux/rangees` (deuxième sorte de rangée, D121), `CarteLieuSurPhoto`, ⓘ commun avec le crédit des photos, `config/sources.json`, `03`, `05`, `06`, `GLOSSAIRE`, `CHANGELOG`.

## D130 — Un seul ordre d'affichage des catégories, réglé dans les paramètres
- **Date :** 29/11/2026
- **En clair :** les catégories s'affichent partout dans l'ordre patrimoine, nature, culture, enfants, parcs ; cet ordre est une ligne de `config/parametres.json` que Hardy peut changer sans code. Les filtres fonctionnent exactement comme avant.
- **Décision (Hardy, D127, 29/11) :** `lieux.ordreCategories` = `["patrimoine", "nature", "culture", "enfants", "parcs"]`, vérifié au démarrage (les 5 catégories, chacune une fois ; sinon l'application refuse de démarrer) ; lu par les pastilles de la carte et de « Filtres » (`PucesCategories`), les groupes de la fiche destination (`grouperParCategorie`, ouverte par « Voir la sortie »), les pastilles des cartes de destination et de la mini-fiche (`PastillesCategories`) et la page de design.
- **Raison :** l'ordre voulu met en avant ce que les visiteurs cherchent d'abord ; un réglage plutôt qu'un changement de `CATEGORIES`, dont l'ordre sert aussi aux contraintes de la base (`lieu_categorie_check`, `categorie_regle_categorie_check`) : le changer aurait demandé une migration inutile.
- **Écarté :** réordonner `CATEGORIES` (migration sans effet, à quelques jours de la soutenance) ; un ordre différent selon les écrans.
- **Impact :** `config/parametres.json`, `packages/commun/src/parametres.ts` (`ordreCategories` et sa vérification), `features/explorer/ui/puces-categories.tsx`, `features/lieux/presentation.ts`, `features/destinations/ui/pastilles-categories.tsx`, `app/design/planche.tsx` ; tests `parametres.test.ts`, `presentation.test.ts`, parcours `filtres.e2e.ts` ; `04` § 2, `06` § 2, `CHANGELOG`. Aucune base, aucune route, aucune donnée.

## D131 — Page « Y aller » : le trajet jusqu'au lieu, une adresse partageable
- **Date :** 30/11/2026
- **En clair :** « Y aller en train », sur la fiche d'un lieu, ouvre maintenant une page qui raconte tout le trajet : votre gare, le train (on peut en choisir un autre), la gare d'arrivée, la marche jusqu'au lieu, le retour, le prix estimé et le billet. Son adresse se partage. La page de la gare reste ouverte par un lien en bas, et par ses autres chemins.
- **Décision (Hardy, 30/11, étude d'impact validée, maquettes `Architecture-Y-Aller-B` et `Etats-Y-Aller`) :**
  1. **une page, pas une feuille :** `/y-aller?depuis=…&vers=…[&lieu=…][&date=…][&aller=…]` ; **l'adresse est son seul état** (`useAdresseYAller`) : « Partager » l'envoie (fenêtre de partage du téléphone, sinon lien copié), le bouton retour du téléphone marche seul, **jamais la position** (règle 5) ;
  2. **aucune nouvelle donnée :** la page assemble les demandes qui existent (`useFicheDestination`, `useGare`, `useFicheLieu`, `useTrains`, la position seulement si elle est déjà connue, `useGaresProches`, `useCommune`) dans un seul crochet (`useYAller`) ; les décisions sont des fonctions pures testées en paires (`trajet.ts`) ;
  3. **le train choisi :** celui de l'adresse s'il n'est pas parti, sinon le prochain ; 3 pastilles d'horaires (`limites.pastillesHoraires`) qui ne bougent pas quand on en touche une, « Tous » pour la liste ;
  4. **le retour :** « Dernier direct » et « + N retours après <arrivée> » (règle de Hardy) ; `/api/trains` donne désormais `nbRetours`, le nombre **avant** la limite de la liste (`limites.trains`), et la page le redemande à partir du train choisi ;
  5. **« Faisable dans la journée » pour le train choisi, sans heure affichée :** le dernier retour part au moins `journee.dureeVisiteMin` (+ la marche aller et retour jusqu'au lieu) après l'arrivée ; sinon « Retour tôt, plutôt sur 2 jours » ;
  6. **à pied, depuis la gare d'arrivée :** « Itinéraire à pied » ouvre Plans ou Google Maps **en mode à pied**, de la gare au lieu (`lienItineraire` avec un départ) ; jamais un trajet en voiture depuis chez soi ;
  7. **les états :** chargement, erreur, plus de train aujourd'hui (« Voir demain »), autre jour (« horaires prévus »), position inconnue (le trajet commence à la gare), lieu dans la ville de départ (la marche seule, sans billet), hors ligne (horaires de la dernière visite), adresse abîmée ; **le pied est celui de la fiche destination, tel quel** (`PiedDestination` : CO₂, « Comparer », prix, billet) et « Voir la gare » un bouton `sur-marque` en bas du bloc Retour (Hardy, 30/11 : pas de code de plus) ;
  8. **pas de « Changer » sur la page** dans la première version (Hardy, 30/11) : la gare de départ ne se choisit qu'à un endroit ; on la change en revenant en arrière.
- **Raison :** « Y aller en train » menait à la page d'une ville (onglets Lieux, Trains, Sur place) : le lieu disparaissait et les horaires ne menaient nulle part, alors que des utilisateurs voulaient savoir comment y aller (retours rapportés par Hardy). Un bouton doit ouvrir ce qu'il annonce ; chaque geste doit rapprocher du but.
- **Écarté :** une feuille par-dessus la fiche (pas d'adresse à partager) ; un bouton rond sur chaque carte de lieu (deux zones à toucher sur une petite carte ; à essayer plus tard si les gens le cherchent) ; télécharger une capture (le téléphone le fait, le lien partagé reste à jour) ; la petite carte de la gare au lieu et le vrai chemin à pied (après la soutenance : un pointillé d'abord, puis un calcul fait à l'avance par un moteur d'itinéraire, `A-FAIRE` § 3) ; des horaires qu'on touche dans l'onglet Trains (troisième entrée, plus tard).
- **Impact :** `app/(app)/y-aller/page.tsx` ; `features/y-aller/` (`adresse.ts`, `trajet.ts`, `contenu.ts`, `use-adresse-y-aller.ts`, `use-y-aller.ts`, `ui/`) ; `features/lieux/ui/ecran-lieu.tsx` (le lien du bouton), `features/lieux/hooks.ts` (`actif`) ; `features/trains/` (`nbRetours`, `useTrains` avec `depuis` et `actif`) ; `features/gares/acces-gare.ts` (`ligneAcces`, `lienItineraire` à pied), `ui/lien-itineraire.tsx` (`apparence`, `aPiedDepuis`, `texte`) ; `config/parametres.json` et `packages/commun` (`limites.pastillesHoraires`) ; tests `trajet.test.ts`, `adresse.test.ts`, `acces-gare.test.ts`, intégration `/api/trains`, parcours `y-aller.e2e.ts`, `destination.e2e.ts` ; `GLOSSAIRE`, `01` § 3 bis, `04` § 2, `05` § 3.8, `06`, `A-FAIRE`, `CHANGELOG`, scénario de la démo. Aucune migration, aucune donnée.
- **Complété (30/11, PR 3/3) :** dans Explorer, une destination choisie réunit « Votre gare » et sa carte en une seule (`CarteTrajetChoisi`, maquette 3b) avec « Voir la sortie » et « Y aller » ; la liste « En train direct » n'est plus affichée dans ce cas ; le billet de « Votre gare » ne connaît plus la destination choisie (`billetVotreGare`, texte `aucunDepart` retiré) ; la liste sortie dans `DestinationsExplorer` ; **plus de défilement automatique** vers la carte d'une destination choisie (Hardy, 30/11), gardé pour la liste filtrée d'une recherche (D084).

## D132 — « Y aller » à pied depuis vous, la position jamais dans l'adresse
- **Date :** 30/11/2026
- **En clair :** un lieu tout près de vous (par exemple le Château de Pouilly depuis le rond-point de la Nation à Dijon) propose « Y aller » : la page montre vous, la marche et le lieu, sans train. Votre position sert sur le téléphone mais n'est jamais écrite dans le lien ; un lien partagé montre le lieu, et l'itinéraire part de chez la personne qui le reçoit.
- **Décision (Hardy, 30/11) :**
  1. **le bouton de la fiche d'un lieu** (`actionYAller`, fonction pure) : le lieu est à pied de vous (même règle que l'accès à sa gare, `acces.rayonPiedM`) → **« Y aller »**, `/y-aller?lieu=…` ; sinon, avec une gare de départ : le lieu est à pied de cette gare → « Y aller », la marche depuis la gare (Y10) ; à pied d'une autre gare → **« Y aller en train »** ; sinon, pas de bouton. Le même composant de bouton, une icône à pied ou de train ;
  2. **la position, seulement si elle est déjà en mémoire** (`usePosition(false)`) : ni la fiche ni la page ne la demandent ; la distance se calcule sur le téléphone (`distanceVolOiseauM`, haversine) ;
  3. **« Itinéraire à pied » sans point de départ** : Plans ou Google Maps en mode à pied, c'est le téléphone qui sait où il est (`lienItineraire(…, aPied)`) ;
  4. **les cartes de « Près de vous » et « Près de la gare de… »** ouvrent la fiche avec la gare de départ et la date, comme les rangées de Lieux : la fiche peut proposer le trajet.
- **Raison :** le Château de Pouilly n'a aucune gare à pied : aucune règle fondée sur les gares ne lui donnait de bouton ; or c'est exactement le lieu que Hardy voyait « près de lui ». Une adresse partageable ne peut pas porter la position (règle 5).
- **Écarté :** mettre la position dans l'adresse (règle 5) ; la demander depuis la fiche (fenêtre du système sans raison visible, D113) ; renommer seulement le bouton (le bouton n'était pas affiché : la fiche ne connaissait pas la gare de départ).
- **Impact :** `features/y-aller/action-lieu.ts` (+ tests), `adresse.ts` (`lienYAllerAPied`, `lireLieuAPied`), `use-adresse-y-aller.ts`, `contenu.ts`, `ui/page-a-pied.tsx`, `ui/page-probleme.tsx` (sortie d'`ecran-y-aller.tsx`), `ui/ligne-trajet.tsx` (`LigneAcces` commune) ; `features/lieux/ui/ecran-lieu.tsx`, `section-a-pied.tsx`, `carte-lieu-sur-photo.tsx` ; `features/explorer/ui/resultats-explorer.tsx` ; `features/gares/acces-gare.ts`, `ui/lien-itineraire.tsx` (`aPied`) ; `lib/geo/distances.ts` (`distanceVolOiseauM`) ; parcours `y-aller.e2e.ts` ; `06` § 4 sexies et septies, `GLOSSAIRE`, `LECONS` L99, `CHANGELOG`. Aucune route, aucune donnée.

## D133 — Les études d'architecture gardent tout le détail dans `docs/etudes/`
- **Date :** 01/12/2026
- **En clair :** quand on trouve la solution d'un problème après un audit et une comparaison, tout le détail (chiffres, options, décision, plan du code, tests, risques) va dans un fichier de `docs/etudes/` ; `DECISIONS.md` n'en garde qu'une entrée courte avec le lien. Rien ne se perd si le code vient des semaines plus tard.
- **Décision (Hardy, 01/12) :** un dossier `docs/etudes/`, un fichier par problème (`kebab-case`), en-tête avec un **statut** (`étude`, `décidé, à réaliser`, `réalisé`, `abandonné`), plan conseillé et sommaire dans `docs/etudes/README.md`. Première étude : `perimetre-gares.md` (D134). `docs/audits/` reste tel quel (un audit du 13/11).
- **Raison :** l'audit du périmètre et l'étude d'impact du 01/12 n'existaient que dans la conversation, alors que leur réalisation est prévue après la soutenance ; une entrée de `DECISIONS.md` est trop courte pour garder les chiffres, les portes sœurs et les tests prévus, et `DECISIONS.md` dépasse déjà 1 500 lignes.
- **Écarté :** tout mettre dans `DECISIONS.md` (trop long, et le détail s'y perd) ; un fichier par décision pour toutes les décisions (à envisager après la soutenance, en découpant `DECISIONS.md`) ; ranger l'étude dans `docs/audits/` (un audit ne contient pas la décision ni le plan).
- **Impact :** `docs/etudes/README.md` (nouveau), `01` § 3 bis, `CLAUDE.md` § 6 et § 7 (`HISTORIQUE-CLAUDE`), `GLOSSAIRE` (« Étude d'architecture »).

## D134 — Gare desservie et gare de la région la plus proche (après la soutenance)
- **Date :** 01/12/2026
- **En clair :** une gare où aucun train ne passe pendant la période chargée (Corbigny, Flez-Cuzy – Tannay, cars seulement) n'est plus proposée, sans être supprimée ; elle revient seule si les trains reviennent. Et quelqu'un qui est dans la région se voit toujours proposer la gare de la région la plus proche où passe un train, même loin, au lieu de l'écran « hors région » (146 communes concernées).
- **Décision (Hardy, 01/12) :** une règle calculée, jamais une liste de communes ; rien n'est supprimé. **B** (PR 1) : « gare desservie » = au moins une liaison directe au départ sur la période chargée, une seule écriture SQL partagée, appliquée aux gares proches, à la recherche par nom, aux gares de la fiche d'un lieu et à la gare lue dans une adresse. **A** (PR 2) : si la position est dans un contour de commune de la région, la gare de la région desservie la plus proche est proposée, même au-delà de `gareConseillee.distanceMaxM`, avec la règle d'accès actuelle ; calculé dans la requête de `/api/gares/proches`. Réalisées **après la soutenance**, B puis A.
- **Raison :** audit du 01/12 (`etudes/perimetre-gares.md`) : les données sont justes, les défauts viennent des règles de choix de la gare de départ ; une gare peut ouvrir ou fermer, la règle doit suivre les imports toute seule.
- **Écarté :** supprimer les gares sans train (règle de Hardy, D093, D124) ; une liste des 146 communes ; réutiliser la commune de `/api/geocodage/inverse` (service externe, requête de plus, repli faux près de la limite) ; ne plus rattacher les lieux aux gares sans train dans le traitement des données (données à recharger en production) ; accepter un départ hors région (option A3, hors D008).
- **Impact (prévu) :** `lib/db/requetes-partagees.ts`, `features/gares/server/requetes.ts`, `features/gares/conseil.ts` (+ tests), `features/localisation/server/requetes.ts`, `features/lieux/server/requetes-fiche.ts`, la lecture d'une gare par son code ; `03`, `05`, `06` § 3, `GLOSSAIRE` (« Gare desservie », ajouté le 01/12), `CHANGELOG`. Ni migration ni données.

## D135 — Temps réel (F18) après la soutenance, flux GTFS-RT de la SNCF recommandé
- **Date :** 01/12/2026
- **En clair :** afficher « +7 min » ou « Supprimé » sur les prochains trains d'aujourd'hui attendra la fin de la soutenance ; l'étude est prête, avec ses mesures, pour le faire ensuite sans tout rechercher.
- **Décision (Hardy, 01/12) :** F18 reportée **après la soutenance** ; l'étude complète est dans `etudes/temps-reel-sncf.md`. Source recommandée : le **flux GTFS-RT ouvert** de la SNCF (sans clé, ODbL, toutes les 2 minutes, trains des 60 prochaines minutes) plutôt que l'API Navitia à clé. La version (complète ≈ 10–14 h, ou « Y aller » seule ≈ 6–8 h, estimations), les écrans, le seuil d'affichage et les alertes seront choisis par Hardy à la réalisation.
- **Raison :** mesuré le 01/12 : 96 % des trains de la région du flux (98 sur 102) correspondent à nos trajets, sans clé ni quota ; mais c'est une nouveauté après le gel du 27/11, avec une dépendance nouvelle et un flux externe en production, et un « Supprimé » imprévu gênerait une démo en direct.
- **Écarté :** le construire avant le 03/12 (calendrier, risque en démo) ; l'API Navitia comme source principale (clé à gérer, quota, identifiants à rapprocher).
- **Impact :** `etudes/temps-reel-sncf.md` (nouveau), `etudes/README.md` ; renvois dans `00` (F18), `02` § 3.2, `05` § 3.15, `06` § 4, `07` § 3, `BACKLOG` (F18), `A-FAIRE` (§ 2, § 2 bis, § 3). D021 reste en vigueur jusqu'à la réalisation, qui la remplacera pour l'horizon.

## D136 — Textes du départ dans les barres, « Où allez-vous ? »
- **Date :** 01/12/2026
- **En clair :** la barre d'Explorer disait « Autour de Dijon » même quand on avait choisi une gare, et « Dijon » pouvait être la commune comme la gare. Elle dit maintenant « Ma position » ou « Gare de Dijon » ; l'onglet Lieux dit « Au départ de Dijon », la gare dont dépend sa liste ; « Où aller ? » devient « Où allez-vous ? », comme la page Trajet.
- **Décision (Hardy, 01/12) :** barre d'Explorer, sur une ligne comme sur deux (D115) : « Ma position » (départ par la position) ou « Gare de <gare> » (gare choisie), fonction pure `departExplorer` ; bouton de Lieux et page du départ : « Au départ de <gare> », la gare proposée ou choisie, `libelleDepart` ; partie destination vide : « Où allez-vous ? ». Textes dans `contenu-trajet.ts` seulement. La ligne « … a plus de trains, sans perdre de destination » ne change pas (Hardy).
- **Raison :** un professeur a relevé l'écart « Où aller ? » / « Où allez-vous ? » ; « Autour de <commune> » décrivait une zone alors que la barre fixe un point de départ, et la liste de Lieux dépend de la gare (D121), pas de la commune.
- **Écarté :** « Depuis Dijon-Ville » (doublon avec l'étiquette « Départ », et la gare s'appelle « Dijon » dans le fichier SNCF) ; garder la commune de la position (ambiguë avec le nom de la gare).
- **Impact :** `features/explorer/contenu-trajet.ts`, `depart.ts` (+ tests), `hooks.ts` (la commune n'est plus demandée pour la barre), `ui/barre-trajet.tsx`, `ui/trajet-explorer.tsx`, `ui/page-trajet.tsx` ; parcours `explorer`, `accueil`, `filtres` ; `06` § 3, `GLOSSAIRE`, `CHANGELOG`.

## D137 — « Mon espace » : aperçu visuel de deux pages d'exemple
- **Date :** 01/12/2026
- **En clair :** l'onglet « Mon espace » montrait un écran vide « bientôt ». Il montre maintenant à quoi ressembleront les parcours, les favoris et les badges, avec des exemples clairement annoncés comme tels, sous une fenêtre « Bientôt » : on voit le potentiel sans croire que ça marche déjà.
- **Décision (Hardy, 01/12) :** maquette `Mon-Espace-Parcours`, visuelle seulement : les deux pages côte à côte, glissées de côté une à la fois, deux points d'état ; défilement vertical possible derrière la fenêtre fixe ; **couche sombre** sur le fond (choix de Hardy, plutôt qu'un bord) ; publiée avec la version de la soutenance.
- **Raison :** montrer au jury et aux premiers utilisateurs la suite prévue (parcours sur plusieurs jours, favoris sans compte, badges), sans rien coder de faux.
- **Écarté :** une adresse à part (l'onglet existait déjà, vide) ; copier la photo de la maquette (licence inconnue) ; des données réelles (aucune fonction derrière).
- **Impact :** `features/mon-espace/` (`contenu.ts`, `page-visible.ts` + tests, `ui/`), `app/(app)/mon-espace/page.tsx` ; parcours `mon-espace.e2e.ts` ; `06` § 3 (6), `CHANGELOG`. Ni route, ni base, ni donnée.
