# CLAUDE.md — tourisme-en-train

> Fichier maître. Claude Code le lit au début de chaque session.
> **Il dit ce qui est vrai AUJOURD'HUI.** Le pourquoi et l'historique vivent dans `docs/DECISIONS.md` et `docs/JOURNAL.md` : on n'y recopie rien ici, et on ne ramène jamais leur contenu ici.
> Il reste **court** (400 lignes maximum) : cap, règles, état actuel, puis renvoi vers `docs/`.
> Tout le projet est **en français** : documents, interface, commentaires, messages de commit.
> **Travail d'infrastructure : section 15, `docs/07-contrat-infra.md` et `infra/README.md`.**

---

## 1. Le projet en bref

Application web installable (PWA), gratuite, sans inscription. Dès l'ouverture, elle localise l'utilisateur et lui montre **ce qu'il peut faire autour de lui et comment y aller en train** : lieux (enfants, nature, parcs, patrimoine, culture), trains directs aller et retour, lieux à pied depuis la gare d'arrivée, transports en ville (bus, tram, vélos), prix estimé, CO₂ économisé.

- **Promesse :** trouver une sortie en 30 secondes, y aller en train.
- **Cadre :** défi data.gouv.fr « Tourisme en train » (Fondation SNCF / Open Data University).
- **Rendu :** jeudi 3 décembre 2026. Soutenance sur le site en ligne, jury en visio ; démo locale sous Docker reportée (D126) : en secours, partage de connexion 4G et vidéo enregistrée ; mise en ligne sur `wagoo.hardylino.com`, phase 1 anticipée (D076).
- **Équipe :** Hardy (seul développeur, full-stack + design, responsable infrastructure, D076).
- **Région pilote :** Bourgogne-Franche-Comté (code région INSEE 27). L'extension nationale n'est qu'un paramètre.
- **Pays :** France métropolitaine, fuseau `Europe/Paris`.

### Nom
| | Valeur | Où | Change ? |
|---|---|---|---|
| **Nom de code technique** | `tourisme-en-train` | dépôt, dossiers, base, conteneurs, paquets | **jamais** |
| **Nom de marque** | **Wagoo** (provisoire) | tout ce que voit l'utilisateur | quand Hardy décide |

**Source unique de la marque : `apps/web/src/config/marque.ts`** (nom, slogan, description). Le manifest PWA et les métadonnées en sont générés ; l'URL de l'application, elle, est une variable d'environnement lue côté serveur (`URL_APP`, D031). Changer de nom = ce fichier + cette ligne + le logo.

Détail du produit : `docs/00-vision.md`.

---

## 2. Règles absolues

Chaque règle dit **pourquoi** : elles sont écrites pour celui qui serait tenté de les « simplifier ».

1. **Aucune couleur, police, ombre, rayon ou durée d'animation en dur.** Tout passe par `apps/web/src/styles/globals.css`. *Sinon le design n'est plus modifiable d'une ligne.*
2. **Le nom de marque n'est jamais écrit en dur.** Toujours importé de `config/marque.ts`. *Le nom est provisoire.*
3. **Aucun seuil ou paramètre métier en dur** (rayon de 1,5 km, 3 h de visite, vitesse de marche…). Ils vivent dans `config/parametres.json`, lu par l'app **et** par le traitement des données, à travers **un seul schéma Zod** (`packages/commun`). De même, **aucune adresse de source de données en dur** : elles vivent dans `config/sources.json`. *Deux copies d'un seuil finissent toujours par diverger sans erreur visible ; et une région de plus doit se configurer, pas se programmer.*
4. **Aucun secret dans le dépôt.** Seul `.env.example` est versionné.
5. **La position de l'utilisateur n'est jamais enregistrée** (ni base, ni journaux). *Engagement RGPD, et argument de confiance devant le jury.*
6. **Trains directs uniquement, aucun calcul d'itinéraire avec correspondances.** *Exigence explicite du défi : trop complexe pour être fiable.*
7. **Le prix est toujours une estimation**, affichée comme telle, avec lien vers la billetterie. *Aucune source ouverte ne donne les prix réels.*
8. **Chaque source de données est citée** dans l'écran « Sources ». *Obligation des licences Licence Ouverte et ODbL.*
9. **L'interface n'appelle jamais la base ni une API externe.** Toujours : route → service → requête ou adaptateur. *Sinon une API qui change casse dix fichiers au lieu d'un.*
10. **Le schéma n'évolue que par migration** dans `db/migrations/`. *Une base modifiée à la main n'est plus reproductible pour la soutenance.*
11. **L'application tourne en local sans le serveur.** L'application complète démarre avec `docker compose`. *La soutenance ne dépend pas du VPS.*
12. **Pas de mention de co-auteur IA** (`Co-Authored-By`) dans les commits.

---

## 3. Dates et heures (France)

Un seul fuseau, mais trois pièges réels :

1. **« Aujourd'hui » se calcule explicitement en `Europe/Paris`, puis voyage en paramètre** (`dateDuJour: string` au format `AAAA-MM-JJ`). Jamais lu de l'horloge à l'intérieur d'une fonction : seules `dateDuJour()` et `maintenantParis()` (heure actuelle, D031) de `@tourisme/commun` la lisent. *Le serveur et Docker sont en UTC : entre minuit et 1 h–2 h, « aujourd'hui » en UTC est la veille → mauvais trains affichés. Et une fonction qui lit l'horloge n'est pas testable.*
2. **Les horaires GTFS restent des secondes depuis minuit + une date de service.** Jamais convertis en `Date` UTC. *Un train peut partir à « 25:10 » (1 h 10 le lendemain).*
3. **Tester une date d'été ET une date d'hiver.** *Le changement d'heure du 25/10/2026 tombe en plein développement ; un test qui passe en septembre peut échouer en novembre.*
4. **Ne jamais fixer `TZ=Europe/Paris` dans les conteneurs pour « corriger » un décalage.** Le fuseau se déclare dans le calcul. *Fixer TZ masque le défaut en local et le laisse actif ailleurs.*

---

## 4. Stack et rôle de chaque outil

| Couche | Outil | Rôle |
|---|---|---|
| Langage app | TypeScript strict | Typage de bout en bout |
| Framework | Next.js 16 (App Router, D029) + React 19 | Pages **et** routes API dans un seul projet |
| Style | Tailwind CSS 4 + composants façon shadcn/ui sur Radix, sans son installateur (D053) | Classes utilitaires, composants accessibles, tokens dans `globals.css` |
| Validation | Zod 4 | Paramètres des routes, réponses externes, variables d'environnement |
| Données client | TanStack Query | Cache et rechargement des réponses |
| Carte | MapLibre GL + react-map-gl + OpenFreeMap | Carte vectorielle gratuite, sans clé, stylable |
| PWA | Serwist | Installation, hors ligne |
| Base | PostgreSQL 16 + PostGIS 3 | Stockage + requêtes géographiques (« proche de quoi ? ») |
| Accès base (app) | Drizzle ORM + drizzle-kit, pilote `pg` | Requêtes typées, génération des migrations SQL (`pnpm db:generer`, D033) |
| Traitement des données | TypeScript (Node 24, `tsx`) + SQL ; csv-parse, pg, pg-copy-streams | Télécharger, lire, valider (Zod), charger (`COPY`) ; transformations lourdes en SQL (PostGIS) |
| Paquets | pnpm, en espace de travail (`apps/web` · `etl` · `packages/commun`) | Installations reproductibles ; code partagé entre l'app et le traitement |
| Conteneurs | Docker + Docker Compose | Même environnement partout, démo en une commande |
| Tests | Vitest, Playwright | Unitaires (app et traitement des données), parcours complet |
| Qualité | ESLint, Prettier | Style homogène (configurés dès E00) |
| Plus tard | Auth.js (Google) | Connexion optionnelle — **non activée en v1** |

Justifications et alternatives écartées : `docs/01-architecture.md`, `docs/DECISIONS.md`.
**Ajouter ou changer une dépendance majeure = une entrée dans `DECISIONS.md` avant de l'installer.**

---

## 5. Architecture en une image

```
Téléphone ──HTTPS──▶ [ web : Next.js ]   pages PWA + routes API
                          │  route → service → requête (PostGIS) | adaptateur externe
                          │                                        ├─ API Adresse (IGN)
                          ▼ lecture seule                          └─ API SNCF (retards, P1)
                    [ db : PostgreSQL + PostGIS ]      CO₂ et prix : calcul local (facteurs ADEME)
                          ▲ écriture
                    [ etl : TypeScript + SQL ]  télécharge → valide → charge → transforme en SQL
                          ▲
                    données ouvertes (gares, GTFS, DATAtourisme, OSM, transports…)
```

Monorepo pnpm (app · traitement des données · code commun), un seul langage : TypeScript (+ SQL) · application monolithique découpée par fonctionnalité · base et API externes isolées derrière des modules dédiés. Détail : `docs/01-architecture.md`.

---

## 6. Structure des dossiers

Détail complet, fichier par fichier : `docs/01-architecture.md` § 3 bis.

```
tourisme-en-train/
├─ config/           ← parametres.json (seuils) · sources.json (adresses et licences)
├─ docs/             ← voir § 7 · etapes/ · equipe/ · etudes/ (une solution d'architecture en détail, D133)
├─ design/           ← globals.css source, maquettes (référence, hors code)
├─ .github/          ← CODEOWNERS · modèle de pull request · dependabot.yml (D065)
├─ apps/web/src/     ← app/ · features/ · components/ui/ · config/ · lib/ · styles/globals.css
├─ apps/web/scripts/ ← scripts de base (generer · migrer · reinitialiser · preparer-base-test)
├─ packages/commun/  ← @tourisme/commun : schémas Zod, dates à Paris, journal
├─ etl/              ← @tourisme/etl : traitement des données (TypeScript + SQL)
├─ db/               ← migrations/ · echantillon/ (données d'exemple, base de test uniquement)
├─ data/             ← brut/ · traite/ (ignorés par Git)
└─ infra/            ← production : README.md (exploitation) · compose.prod.yml
```

Toute nouvelle arborescence respecte cette structure. La modifier = mettre à jour `01` § 3 bis, ce résumé et `DECISIONS.md`.

---

## 7. Carte des documents

| Je dois… | Lire |
|---|---|
| Nommer quoi que ce soit (variable, table, composant) | `GLOSSAIRE.md` |
| Comprendre le produit, le périmètre | `00-vision.md` |
| Savoir où placer du code | `01-architecture.md` |
| Traiter une source de données | `02-sources-donnees.md` + `04-traitement-donnees.md` |
| Créer ou modifier une table | `03-base-de-donnees.md` |
| Créer ou modifier une route | `05-api.md` |
| Créer ou modifier un écran | `06-interface.md` + `globals.css` |
| Toucher Docker, variables, santé | `07-contrat-infra.md` |
| Écrire du code, des tests, un commit | `08-conventions-qualite.md` |
| Relier une fonctionnalité à ses tâches, estimer, planifier un sprint | `BACKLOG.md` |
| Savoir pourquoi un choix a été fait | `DECISIONS.md` (sommaire par thème en tête) |
| Retrouver le détail d'une solution trouvée (audit, options, architecture), ou en écrire une | `etudes/` (`README.md` : règles et sommaire) |
| Réviser, préparer la soutenance, réutiliser une leçon ailleurs | `DECISIONS.md` + `LECONS.md` |
| Reprendre une session | section 9 + dernière entrée de `JOURNAL.md` |

**Ne lire que ce que l'étape en cours demande.** Chaque fiche d'étape liste ses documents.

---

## 8. Ordre de construction

⬜ à faire · 🟡 en cours · ✅ terminé · ⏸ en attente d'un retour

| Étape | Contenu | Sem. | État |
|---|---|---|---|
| E00 | Initialisation : dépôt, outils, conventions, squelette, `marque.ts`, `parametres.json` | S1 | ✅ |
| E01 | Docker local, PostGIS, schéma initial, migrations | S1 | ✅ |
| E02 | Gares | S2 | ✅ |
| E03 | Horaires GTFS SNCF | S2 | ✅ |
| E04 | Trains directs (liaisons entre gares) | S3 | ✅ |
| E05 | Lieux : DATAtourisme (CSV région) + OpenStreetMap | S3 | ✅ |
| E06 | Catégories, doublons, lieux → gares, statistiques | S4 | ✅ |
| E07 | Transports sur place, tracés des lignes, aménagements cyclables | S4 | ✅ |
| E08 | Socle API + routes gares, autour, destinations | S5 | ✅ |
| E09 | Routes lieux, trains, mobilités, impact (CO₂ et prix calculés localement), recherche de ville, sources | S5 | ✅ |
| E10 | Socle interface : design system, mise en page, composants | S6 | ✅ |
| E11 | Écran Explorer (vérifications de design et téléphone : `A-FAIRE` § 1) | S6 | ⏸ |
| E12 | Fiche destination et fiche lieu (vérifications de design et téléphone : `A-FAIRE` § 1) | S7 | ⏸ |
| E13 | Page « L'âme du produit », écran Sources, mentions légales (pitch fusionné le 29/11, #197 ; one-pager à faire) | S7 | 🟡 |
| E14 | PWA, hors ligne | S7 | 🟡 |
| E15 | Qualité : tests, accessibilité, performance, P1 restants | S8 | ⬜ |
| E16 | Livraison soutenance : images de prod, lancement en une commande, données figées (audit fait le 27/11 ; profil « démo » reporté par Hardy, D126) | S8 | ⏸ |
| E17 | Mise en ligne : phase 1 ✅ le 07/11, 0.2.0 le 16/11, 0.3.0 et 0.3.1 le 17/11, 0.4.0 le 18/11, 0.5.0 le 20/11, 0.6.0 le 27/11, **0.7.0 le 30/11**, phase 2 après le P0 | S5, puis fin | 🟡 |
| E18 | Publication de la réutilisation sur data.gouv.fr | Fin | ⬜ |
| E19 | Lieux ajoutés à la main : sites hors du périmètre, accès particulier, fiche enrichie (architecture proposée, F28) | Après la soutenance | ⬜ |

Semaines : S1 = 05/10 → 11/10 · S2 = 12 → 18/10 · S3 = 19 → 25/10 · S4 = 26/10 → 01/11 · S5 = 02 → 08/11 · S6 = 09 → 15/11 · S7 = 16 → 22/11 · S8 = 23 → 29/11 · Fin = 30/11 → 02/12.
Fiches : `docs/etapes/Exx-*.md`. Jalons : **données en base le 01/11** · **API complète le 08/11** · **P0 terminé au plus tard le 22/11** · **gel des nouvelles fonctionnalités au plus tard le 27/11** · **livraison le 30/11** · **soutenance le 03/12**. **Priorités (D099) : photos des lieux (F06) d'abord**, puis retouches de design du 23 au 25/11, limitées aux écrans de la démo ; les 26–27/11 sont une marge (un seul petit P1 décidé le 25/11 au soir, si tout est à jour). Après le gel : corrections (audit C puis A en E15) et déploiements jusqu'à la soutenance ; audit B après.

---

## 9. État actuel

> Mis à jour à chaque « garde le contexte ». **On supprime ce qui est résolu** : ce qui mérite d'être gardé part dans `JOURNAL.md` ou `DECISIONS.md`.

- **Étape en cours :** **textes et chiffres de la version de la soutenance, puis 0.8.0.** `main` (`9be4ddc`) a « Y aller » complet (#226 à #231), les mini-fiches (#233) et le bouton « Filtres » (#234), pas encore en ligne. **Ouvertes :** **#238** (textes de la barre : « Ma position », « Gare de Dijon », « Au départ de Dijon » dans Lieux, « Où allez-vous ? », D136 ; à regarder sur le téléphone puis fusionner) ; **#237** (étude du temps réel SNCF, documents seuls, D135) ; **#235** (cette sauvegarde). **Accroche de l'écran d'accueil à ajouter** (au-dessus du titre, sans toucher aux textes actuels) dès que Hardy choisit parmi 4 propositions (« Descendez du train, la visite commence. » + « Plus de 250 musées, châteaux et abbayes près des gares », conseillée) ; « à pied » écarté du premier écran (fatigue, Hardy). Ensuite : 0.8.0 (Redeploy seul), la démo (scénario D127 ; la diapo 5 doit montrer « Y aller »), vidéo, répétition. **Après la soutenance :** `docs/etudes/` (D133) : périmètre des gares (D134 : gare desservie, puis gare de la région la plus proche pour 146 communes) et temps réel SNCF (D135) ; mode sombre ; petite carte gare → lieu ; « Changer » sur « Y aller » ; horaires qu'on touche ; `A-FAIRE` § 3 et § 4. **Après chaque maquette de Hardy, étude d'impact détaillée avant tout code** ; **code maintenable : un seul état, fonctions pures, pas de cascade d'états ni de props en cascade**
- **Dernière session :** 01/12/2026 (journée) — #233 et #234 validées et fusionnées ; audit du périmètre (gares, destinations, lieux, « Côte-d'Or pilote ») et étude d'impact → dossier `docs/etudes/` (#236, fusionnée) ; étude du temps réel SNCF mesurée (#237) ; vérification de tous les chiffres du pitch ; textes de la barre (#238) ; propositions d'accroche
- **Fait :** **production en 0.7.0** (30/11, `3757442`, tag `v0.7.0`). **Données en ligne = poste :** 12 242 lieux (10 597 montrés, 2 242 à pied d'une gare, 269 musées, châteaux, abbayes et cathédrales parmi eux), 196 gares de la région (194 avec des trains), 4 338 liaisons au départ de la région vers 349 gares (horaires du 30/11, fenêtre 30/11 → 29/01), 3 321 photos, 36 incontournables. **Chiffres du pitch vérifiés le 01/12** (réponse à Hardy dans la session) : à corriger sur ses diapos : 4 338 et 349 (au lieu de 4 367 et 350), 10 597 lieux (au lieu de 11 180), 3 321 photos, 134 décisions, 184 PR, 1 150 tests + 209 parcours, 8 versions ; « lieux culturels, festivals » à retirer (non chargés) ; photos aussi chargées en direct (Wikimedia, Tourinsoft) ; voiture partagée à **3** dans l'app (4,7 kg / 100 km, pas 3,6) ; « pilote Côte-d'Or puis la Région » contredit l'app qui couvre déjà toute la région ; Impact CO2 non commercial (modèle payant → Base Carbone) ; texte officiel du défi lu par l'API data.gouv.fr (thème `68a342f531e98327ae1e6779`) : 97 Mt, 69 %, 500 km ×10, trois freins, « pas de correspondance », Mollow, Hourrail, Chronotrains
- **À valider par Hardy (02/12) :** choix de l'accroche (4 propositions) ; #238 sur le téléphone puis fusion ; #237 et #235 (documents) ; ses diapos corrigées (liste ci-dessus ; diapo 5 avec « Y aller » ; diapo des lieux : 10 597 / 2 242 / tableau « ce qu'ils sont ») ; `docs/equipe/pitch.md` à mettre à jour avec les chiffres du 01/12 (PR de documentation, à proposer) ; 0.8.0 ; `avant-donnees.dump` sur le VPS à supprimer après la 0.8.0 ; « System restart required » sur le VPS : après la soutenance ; un écran qui bouge encore au chargement sur l'iPhone : le filmer (D107) ; « · 10 lieux » ; les 4 lieux à deux fiches (`A-FAIRE` § 2) ; le scénario ; l'outil de visio du jury ; E18 ; one-pager ; textes Android pendant E14 ; `A-FAIRE` § 1
- **Bloquant :** rien. **Reprise : `git fetch` d'abord, puis § 9 lu sur `origin/main` et dans la PR de contexte encore ouverte** (L96). **`pnpm verifier` dans chaque copie avant de pousser** (oublié sur #228 et #230 le 30/11 : un test unitaire et un `console.log`). **Une mesure faite sur l'échantillon ne vaut que pour l'échantillon** : il n'a ni incontournable ni position réelle ; mesurer aussi sur les vraies données (30/11 : Lieux à 0,001 dans l'échantillon, 0,334 en vrai). **En version de production, le service worker sert les réponses** : pour ralentir ou intercepter les requêtes dans Playwright, `serviceWorkers: 'block'` (les parcours le font déjà). **Squelettes :** l'aspect vient de `components/ui/squelette.tsx` et des jetons de `globals.css` ; les hauteurs sont écrites à côté du contenu qu'elles imitent ; un squelette qui peut disparaître se remplace d'un bloc (un arbre à part), sinon le contenu remonte. **Un test d'interface reproduit le geste réel** : ouvrir l'adresse ne déclenche pas ce que déclenche la page « Trajet » ; le défilement se prouvait en comptant les `scrollIntoView` (30/11). **Une copie de travail n'a pas `data/brut`** : avant `photos` ou `descriptions_wikipedia --hors-ligne`, y copier `data/brut/wikimedia`, `wikipedia_textes` et `datatourisme_photos/photos.json`. **Tunnel refusé (429)** après plusieurs lancements dans la journée : réessayer une minute plus tard ; redémarrer le serveur derrière un tunnel garde son adresse. **Doublon vu par Hardy :** il envoie les deux adresses de fiche ; Claude écrit la ligne de `doublons_manuels.csv` (« oui »), relance `rattachements`, `incontournables`, `photos --hors-ligne`, `descriptions_wikipedia --hors-ligne`, compte, ouvre la PR. Recharger `datatourisme` remet les descriptions courtes du CSV : relancer `descriptions` (11 min). **Un essai de données qui ne doit pas toucher la base du tunnel se fait sur une copie** (`createdb` + `pg_dump | pg_restore`, puis `dropdb`), avec `BDD_URL_ETL=… pnpm etl …`. Le `.next` du dépôt garde un type de la route `/api/lieux` retirée : `tsc` dans le dépôt le signale, sans lien avec le code. **Une longue liste dans la feuille d'Explorer (≈ 100 cartes) fige son animation et fait planter Safari** (D122). Règle de Hardy : on ne supprime jamais un lieu de la base, on choisit ce qu'on montre (D093, D124). **Une seule règle pour le trajet vers une gare** : à pied jusqu'à `rayonPiedM`, à vélo avec un parking jusqu'à `rayonVeloM`, sinon « à vol d'oiseau » ; jamais « sécurisé » ; la même vers un lieu depuis vous, sans parking (D132). **La position n'entre jamais dans une adresse** : relue en mémoire (`usePosition(false)`), « Itinéraire à pied » sans point de départ (D132, L99). **Une lenteur vue dans les parcours se mesure sur l'iPhone avant toute correction** (D107, L81). Parcours instables : `explorer.e2e.ts:128`, `:145`, `:185`, `:200` (mobile, en échec aussi sur `main` le 30/11), `pwa.e2e.ts:123`, `carte-cadrage` ; **« maintenant » est fixé dans les tests** (19/11/2026 10 h) : un parcours importe `test` de `./test` ; comparer toujours avec `main` avant de conclure (L55, L65). **Toucher aux configurations des tests = vérifier l'image** (L80). Un serveur de Hardy tourne souvent sur le `.next` du dépôt : jamais de build ni d'installation de paquets dans le dépôt. **Copies détachées (`git worktree`), chacune son build :** `../tourisme-recherche` = serveur d'essai sur iPhone (port 3200) ; `../tourisme-parcours` = parcours, builds, `verifier` sur `main` ; une copie par PR (`../tourisme-<sujet>`), rangée après la fusion. Aucun commit dans les copies détachées. Le réseau de l'école bloque `api.trycloudflare.com` : tunnel depuis la maison. Arrêter un serveur ou le tunnel **par son numéro de processus** (`ss -ltnp`, `pgrep -a cloudflared`), jamais `pkill -f` ni `pgrep -f`. **Commandes données à Hardy : une ou deux à la fois, avec un titre, en disant où les taper** (son PC, invite `hardy@`, ou le VPS, invite `ubuntu@wagoo-prod`) ; il colle le résultat, Claude compare les empreintes et les chiffres. Le DNS de WSL met quelques minutes à trouver une nouvelle adresse de tunnel : `curl --doh-url https://1.1.1.1/dns-query`. Avant de pousser sur une branche de PR, vérifier qu'elle est encore ouverte (L67) ; une PR posée sur une autre se reporte sur `main` après sa fusion (`git rebase --onto origin/main <dernier commit de la base>`) ; deux PR qui ajoutent une ligne au même endroit (`CHANGELOG`, historiques) se gênent : régler le conflit à la seconde. **Défaut vu seulement sur le téléphone :** deux adresses de tunnel côte à côte, et toujours dire quelle version sert chaque adresse (L83). Premier lancement sur l'iPhone : onglet privé. Une demande d'autorisation du système se fait sans fenêtre modale ouverte (D113). Mise en ligne : aide-mémoire en tête d'`infra/README.md` ; Coolify ne déploie que sur un clic de Hardy. **Mode sombre :** la classe `.dark` n'est posée que par la page de design ; l'app est toujours en clair (après la soutenance). **Une ligne de texte partagée par les cartes d'Explorer et une fiche** (« dernier retour ») : Explorer reste dans la page, cachée (D069), un `getByText` de parcours la trouve aussi ; viser `exact` ou un nom accessible
- **Prochaine action précise (02/12) :** 1) **Reprise** : `git fetch`, § 9 lu sur `origin/main` et dans la PR de contexte encore ouverte (L96) ; résumer en 5 lignes. 2) **Accroche** : selon le choix de Hardy, ajouter les deux lignes au-dessus du titre de l'écran de bienvenue (`features/explorer/contenu-accueil.ts` + l'écran `accueil-bienvenue.tsx`), test d'interface, capture à Hardy ; dans la branche de #238 si elle est encore ouverte (même sujet : textes), sinon une PR. 3) Hardy fusionne #238 (et #237, #235). 4) **Mise en ligne 0.8.0** : PR « Version 0.8.0 » (`CHANGELOG`, `apps/web/package.json`, test d'intégration de `/api/sante`), Hardy fusionne puis **Redeploy** (sans migration ni données), contrôle, iPhone, tag `v0.8.0`, ligne dans la fiche E17. 5) `pitch.md` avec les chiffres du 01/12 si Hardy le veut ; démo, vidéo, répétition. **Serveurs :** aucun en marche (tunnels arrêtés). **Copies :** `../tourisme-textes` (#238), `../tourisme-contexte` (#235), `../tourisme-etudes` (#237 publiée, détachée, à ranger), `../tourisme-parcours` ; à ranger : `../tourisme-a-pied`, `../tourisme-carte-unique`, `../tourisme-chargement`, `../tourisme-filtres`, `../tourisme-mini-fiches` (PR fusionnées), `../tourisme-recherche` si inutile. **Mesures de la session** (requêtes dans les études) : base du poste par `docker exec tourisme-en-train-db-1 psql`, flux GTFS-RT lu par un petit lecteur Python sans dépendance
---

## 10. Réaliser une étape

1. **Lire** la fiche, puis uniquement les documents qu'elle cite.
2. **Auditer** l'existant et signaler tout écart avec la documentation.
3. **Proposer un plan court** (fichiers, ordre, risques). **Attendre la validation de Hardy.**
4. **Coder** par petits incréments.
5. **Tester** : types, lint, tests, contrôle manuel de la fiche.
6. **Regarder le résultat** : un écran n'est pas terminé tant qu'il n'a pas été ouvert dans le navigateur ; un traitement de données, tant que les lignes en base n'ont pas été comptées et échantillonnées.
7. **Vérifier les critères d'acceptation** un par un.
8. **Mettre à jour la documentation** touchée (section 13) et l'état de l'étape (section 8).
9. **Commit** en français, puis push.
10. **Mettre en ligne** quand Hardy le demande : § 15.

Fiche incomplète ou contradictoire → **s'arrêter, signaler, proposer la correction**. Ne pas improviser.

---

## 11. Règles de développement (résumé)

Détail complet : `docs/08-conventions-qualite.md`.

- **Langue du code :** vocabulaire métier en français sans accents (`gare`, `lieu`, `liaisonDirecte`, `dureeMarcheMin`) ; vocabulaire technique des outils inchangé (`page.tsx`, `route.ts`, `useQuery`).
- **Nommage :** fichiers `kebab-case`, composants `PascalCase`, fonctions et variables `camelCase`, SQL `snake_case`.
- **Couches :** `app/` → `features/*/server/` → `lib/db` | `lib/external`. Une fonctionnalité n'importe jamais le `server/` d'une autre.
- **Calculs = fonctions pures** (distance, durée, CO₂, prix, date du jour) : testables sans base ni réseau.
- **Validation** à chaque entrée : Zod, dans l'app comme dans le traitement des données.
- **Erreurs :** format unique `{ erreur: { code, message } }` ; aucun détail technique affiché à l'utilisateur.
- **Taille :** un fichier dépasse rarement 200 lignes.
- **Interdits :** `any`, code mort, `console.log` oublié.
- **Un bug commence par un test** qui le reproduit, puis la correction (D080). *Sinon rien n'empêche le bug de revenir.*
- **Tests en paires :** le cas **et** sa limite (« un lieu à 1,4 km apparaît » **et** « un lieu à 1,6 km n'apparaît pas »). *Sans la limite, une fonction qui répond toujours « oui » passe.*
- **Données d'exemple** toujours signalées comme telles (commentaire + dossier `db/echantillon/`), jamais mélangées aux vraies.
- **Construire du nouveau = se demander quelles protections existantes deviennent insuffisantes** (validation, filtre, test). Chercher les « portes sœurs » avant d'en fermer une.
- **Bug étrange dans le navigateur pendant une session d'édition :** redémarrer `pnpm dev` et reproduire **avant** de diagnostiquer.
- **Un correctif ne doit pas défaire la demande précédente** : vérifier avant de corriger un effet secondaire.
- **Commits :** `type(portee): description` en français. Types : `feat` `fix` `refactor` `docs` `test` `chore` `data`.
- **Branches :** une par étape (`etape/E04-trains-directs`), fusion dans `main` par pull request en fin d'étape.

### Git : protocole de sécurité
**Jamais** `git checkout`, `git restore`, `git stash`, `git clean -fd` ou `git reset --hard` sur un fichier contenant du travail non commité. *Ces commandes restaurent le dernier commit, pas « l'état d'avant » : tout le travail en cours est perdu.* Pour tester en cassant du code : **copier le fichier ailleurs → modifier → tester → restaurer depuis la copie**. Toujours `git status` avant une commande qui jette des changements.

### Design
- La maquette Claude Design est un **conseil** : on copie son **aspect**, jamais son comportement sans le vérifier.
- On travaille **un écran à la fois**, celui que Hardy indique, et on le lui montre avant de passer au suivant.
- Hardy apporte l'**expérience d'usage** ; l'implémentation est proposée par Claude Code.
- Une demande de design qui obligerait à toucher la logique ou les données est **signalée avant** : Hardy décide.

---

## 12. ❌ Ce qui n'existe pas dans ce projet

```
❌ Pages Router, Prisma, Redux, CSS Modules, styled-components
❌ Python dans le projet (traitement des données en TypeScript + SQL, D024)
❌ Deuxième schéma de parametres.json — un seul, dans packages/commun
❌ Couleur, police, rayon, ombre en dur — tokens de globals.css uniquement
❌ Nom de marque en dur — config/marque.ts uniquement
❌ Seuil métier en dur — config/parametres.json uniquement
❌ Adresse de source de données en dur — config/sources.json uniquement
❌ Calcul d'itinéraire avec correspondances
❌ Prix présenté comme réel
❌ Compte utilisateur, connexion, table users en v1 (Auth.js prévu plus tard, non activé)
❌ Position de l'utilisateur en base ou dans les journaux
❌ Appel à la base ou à une API externe depuis un composant d'interface
❌ Import du dossier server/ d'une autre fonctionnalité
❌ Modification du schéma hors migration
❌ new Date().toISOString() pour obtenir la date du jour
❌ Horaire GTFS converti en Date UTC
❌ TZ fixé dans un conteneur pour masquer un décalage
❌ Secret dans le dépôt
❌ Donnée d'exemple mélangée aux vraies données
❌ git checkout/restore/stash/clean/reset --hard sur du travail non commité
❌ Co-Authored-By dans les commits
❌ Modification de infra/ sans pull request
```

---

## 13. Documents vivants : les faire évoluer sans conflit

1. **Un sujet = un document de référence.** Tables → `03`, routes → `05`, écrans → `06`, etc. Les autres **renvoient**, ils ne recopient pas.
2. **Ordre de mise à jour** quand on découvre un manque (ex. : une colonne) : document de référence → migration → documents listés dans « Utilisé par » → fiche d'étape si encore à faire → `DECISIONS.md`.
3. **En-tête obligatoire** de chaque document : version, date, « Dépend de », « Utilisé par ». **Historique** en fin de document.
4. **Une étape terminée n'est pas réécrite** : on ajoute « Modifié après coup » + lien vers la décision.
5. **Contradiction entre deux documents :** le document de référence du sujet l'emporte ; signaler et corriger l'autre.
6. **`A-FAIRE.md` :** chaque élément dit **quoi**, **pourquoi il est reporté** et **ce qui déclenchera sa réalisation**.
7. **Un document qui dépasse ~400 lignes** devient un dossier (ex. `06-interface/` avec un fichier par écran + un sommaire). Les liens sont mis à jour dans le même commit.
8. **Nouveau terme métier :** l'ajouter à `GLOSSAIRE.md` avant de l'utiliser.

---

## 14. Protocole « garde le contexte »

Quand Hardy écrit **« garde le contexte »**, exécuter dans l'ordre :

1. **Vérifier** : typecheck, lint, tests. En cas d'échec, ne rien masquer : le noter.
2. **Section 9 « État actuel »** : étape, fait, à valider, bloquant, **prochaine action précise** (fichier + tâche). Supprimer ce qui est résolu.
3. **Section 8** : état des étapes.
4. **Fiche d'étape** : cocher l'avancement.
5. **`docs/BACKLOG.md`** : passer à ✅ les fonctionnalités dont toutes les tâches sont fusionnées.
6. **`docs/JOURNAL.md`** : nouvelle entrée (date, étape, fait, décisions, problèmes, à valider).
7. **`docs/DECISIONS.md`** : décisions de la session (avec la ligne « En clair ») ; **`docs/LECONS.md`** seulement si la session apporte une leçon réutilisable.
8. **`docs/A-FAIRE.md`** : à valider par Hardy, actions humaines, reporté, idées.
9. **Historique** de chaque document d'architecture modifié.
10. **Commit** `docs(contexte): sauvegarde de session du JJ/MM` puis **push**.
11. **Résumé à Hardy :** ✅ fait · ⏸ à valider · ⬜ reste à faire · ▶ première action de la prochaine session.

**Reprise :** lire la section 9, la dernière entrée de `JOURNAL.md` et la fiche en cours, puis **résumer la situation en 5 lignes à Hardy avant toute action**.

---

## 15. Infrastructure

- **Responsable infrastructure : Hardy** (D076). Le rôle peut être repris par un coéquipier.
- **Production :** un VPS séparé géré par Coolify, en Docker Compose, sur `wagoo.hardylino.com`. Le domaine ne dépend que d'`URL_APP` et du réglage Coolify.
- **Le lien app ↔ infrastructure est fixé par `docs/07-contrat-infra.md`** (variables, `/api/sante`, Dockerfiles, migrations, journaux). Exploitation : `infra/README.md`. Plan et mesures : `docs/etapes/E17-mise-en-ligne-v1.md`.
- **La démo locale d'E16 reste le filet de sécurité de la soutenance.**

### Protocole « mets en ligne »
Quand Hardy écrit **« mets en ligne »**, suivre **`infra/README.md`, section « Mettre en ligne une mise à jour »**, dans l'ordre, une étape à la fois. Cette phrase vaut accord pour la branche, le commit, le push et la pull request. Claude Code ne fusionne pas et ne clique pas dans Coolify : il donne à Hardy le geste exact.

1. **Classer** le changement : le tableau dit quoi vérifier et s'il faut un Redeploy (documents seuls : non). **Changement de structure ou de présentation : plan court validé par Hardy d'abord, et essai sur téléphone avant la fusion.**
2. **Vérifier** : tests du sujet dans une copie ; essai de l'image si le tableau le demande. GitHub refait toute la suite sur la PR (D110).
3. **Publier** : commit, push, pull request qui dit ce que Hardy devra faire. Chaque PR visible ajoute sa ligne à `CHANGELOG.md` ; avant le Redeploy, Hardy relit « Non publié » et choisit le numéro de version (D080).
4. **Hardy** saisit les variables éventuelles dans Coolify, fusionne **quand `verifier`, `integration` et `image` sont verts** (bypass, *Squash and merge*, *Confirm*), sauvegarde la base si migration, clique sur **Redeploy**.
5. **Contrôler** : `infra/scripts/controler-production.sh https://wagoo.hardylino.com` (code retour 0), puis la nouveauté dans un navigateur.
6. **Hardy** essaie sur l'iPhone. **Noter** dans les documents touchés.

Données, panne, retour en arrière : mêmes sections d'`infra/README.md`. **Jamais de mot de passe dans une conversation.**
- `main` est protégée : tout passe par une pull request. Organisation GitHub : `docs/equipe/travail-en-equipe.md`.

---

## 16. Commandes utiles

> Complétées en E00–E02, quand elles existent réellement.

| Action | Commande |
|---|---|
| Installer les dépendances | `pnpm install` (Node 24, pnpm 11.24 fixé) |
| Démarrer la base locale | `docker compose up -d` (Adminer : `docker compose --profile outils up -d`, http://localhost:<ADMINER_PORT_HOTE>, 8080 par défaut) |
| Appliquer les migrations (crée aussi les rôles) | `pnpm db:migrer` |
| Générer une migration | `pnpm db:generer` (personnalisée : `pnpm db:generer --custom --name=<nom>`) |
| Repartir d'une base vide (local) | `pnpm db:reinitialiser` |
| Tests d'intégration (base de test recréée) | `pnpm test:integration` |
| Lancer l'app en développement | `pnpm dev` (lit le `.env` de la racine ; http://localhost:3000) |
| Tests de parcours (Playwright, base de test, version de production) | `pnpm test:e2e` (une seule fois avant : `pnpm --filter @tourisme/web exec playwright install chromium`) |
| Tout vérifier (types, lint, format, tests) | `pnpm verifier` |
| Lancer les tests | `pnpm test` (tous les paquets) |
| Formater | `pnpm format` |
| Lancer le traitement des données | `pnpm etl <source\|all> [--force] [--hors-ligne]` · `pnpm etl --help` · disponibles : `sources`, `communes`, `contours`, `gares`, `gtfs_sncf`, `liaisons`, `regles`, `datatourisme`, `osm`, `rattachements`, `incontournables`, `photos`, `descriptions`, `descriptions_wikipedia`, `transport_local` (dans cet ordre ; `incontournables` relit `etl/src/regles/incontournables.csv` en moins d'une seconde, à relancer après `datatourisme`, `osm` ou `rattachements`, `04` § 4.6 quinquies ; `photos` et `descriptions_wikipedia` demandent `URL_CONTACT`, une fois par mois, et se relancent après `datatourisme`, `osm` ou `rattachements` ; `descriptions` relit l'export que `photos` a téléchargé, 11 min, à relancer après `datatourisme`) |
| Essayer sur le téléphone (tunnel Cloudflare) | **Dans la copie `../tourisme-recherche`, `pnpm dev` peut continuer dans le dépôt** : elle a son propre `.next`. Les parcours tournent dans `../tourisme-parcours`, jamais dans cette copie : sinon ils refont son build sous le serveur. **Dans le dépôt lui-même, arrêter `pnpm dev` d'abord.** Puis `pnpm --filter @tourisme/web build` et `pnpm --filter @tourisme/web exec next start -p 3200` ; dans un autre terminal : `~/cloudflared tunnel --url http://localhost:3200`, dont l'adresse change à chaque lancement. `pnpm dev` peut être relancé une fois le build terminé |
| Essayer la production en local (depuis la racine) | `docker compose -p essai-prod --project-directory . --env-file <fichier> -f infra/compose.prod.yml up -d --build` ; export et restauration : `infra/README.md` |
| Sauvegarder la base locale | `infra/scripts/exporter-base.sh ~/sauvegardes/tourisme-$(date +%F).dump` (restaurer : `infra/scripts/restaurer-base.sh tourisme-en-train-db-1 <fichier> --oui` ; jamais `pg_restore --clean` à la main) ; production : `infra/README.md` § 5 |
| Démarrer, travailler, mettre à jour les données (pas à pas) | `README.md` |
| Contrôler la production depuis l'extérieur | `infra/scripts/controler-production.sh https://wagoo.hardylino.com` (lecture seule, code retour 0 si tout est bon) |
| Lancer le traitement dans Docker | `docker compose run --rm etl <source\|all> [--force] [--hors-ligne]` (image reconstruite : `docker compose build etl`) |

---

## Historique des modifications

Dans `docs/HISTORIQUE-CLAUDE.md` : toute modification de ce fichier s'y note, pas ici (D066).
