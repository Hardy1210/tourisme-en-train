# Wagoo — tourisme-en-train

Application web installable (PWA), gratuite et sans inscription : elle montre ce qu'on peut faire autour de soi et **comment y aller en train direct** — lieux à visiter, trains aller et retour, transports sur place, prix estimé, CO₂ économisé.

Projet réalisé pour le défi data.gouv.fr **« Tourisme en train »** (Fondation SNCF / Open Data University). Région pilote : Bourgogne-Franche-Comté (les 8 départements). En ligne : <https://wagoo.hardylino.com>.

> Nom de code technique : `tourisme-en-train` (dépôt, base, conteneurs). Nom de marque : **Wagoo**, provisoire, défini uniquement dans `apps/web/src/config/marque.ts`.

---

## 1. Démarrer en 5 minutes (poste déjà installé, base déjà remplie)

```bash
docker compose up -d        # la base PostgreSQL + PostGIS
pnpm dev                    # l'application sur http://localhost:3000
```

Version de production en local (plus rapide, comme en ligne) :

```bash
pnpm --filter @tourisme/web build
pnpm --filter @tourisme/web exec next start -p 3200    # http://localhost:3200
```

Sans Internet, l'application tourne avec la base locale, mais **le fond de carte (OpenFreeMap), les photos (Wikimedia, DATAtourisme) et la recherche d'adresse (IGN) ne s'affichent pas** : ils viennent d'Internet. Les trains, les lieux et les fiches restent disponibles.

---

## 2. Installer le projet sur un nouveau poste

### Prérequis
- **Node.js 24** (`.nvmrc`) et **pnpm 11** (`corepack enable` ; version fixée dans `package.json`)
- **Docker** (base PostgreSQL 16 + PostGIS 3)
- **Git**, et `gh` pour les pull requests

### Étapes
```bash
git clone <adresse du dépôt> tourisme-en-train && cd tourisme-en-train
pnpm install
cp .env.example .env        # puis remplir les mots de passe (lettres, chiffres, . _ ~ -)
docker compose up -d        # base de données (port BDD_PORT_HOTE, 5432 par défaut)
pnpm db:migrer              # crée les rôles et les tables (relançable sans risque)
```

### Remplir la base : deux façons
- **A. Depuis un export (recommandé)** : un fichier `.dump` fait sur un autre poste (§ 5). La restauration prend quelques secondes (5 s mesurées en production le 06/11).
  ```bash
  infra/scripts/restaurer-base.sh tourisme-en-train-db-1 tourisme.dump --oui
  ```
- **B. Tout recalculer depuis les sources ouvertes (long, Internet nécessaire)** : plusieurs sources se téléchargent en centaines de Mo (l'export national DATAtourisme des photos fait 1,9 Go).
  ```bash
  pnpm etl all
  ```
  `photos` et `descriptions_wikipedia` demandent `URL_CONTACT` dans `.env` (adresse de contact exigée par Wikimedia).

Puis `pnpm dev`. Vérifier : <http://localhost:3000/api/sante> doit répondre `"statut":"ok"`.

---

## 3. Comment on travaille

1. **Une tâche = une branche = une pull request** (une PR, un sujet). Jamais de commit direct sur `main`, qui est protégée.
2. **Une copie de travail par PR** (`git worktree add ../tourisme-<sujet> -b <branche> origin/main`) : chaque copie a son propre build, et le serveur de développement du dépôt n'est jamais dérangé.
3. **Avant de pousser : `pnpm verifier`** (types, lint, format, tests). Un bug commence par un test qui le reproduit.
4. **GitHub refait tout sur la PR** : `verifier`, `integration` (base de test) et `image` (construction Docker) doivent être verts ; `parcours` (navigateur) tourne aussi, sans bloquer.
5. **Hardy relit et fusionne** (*Squash and merge*). Chaque PR visible ajoute sa ligne à `CHANGELOG.md` (rubrique « Non publié »).
6. **Mise en ligne** : une PR « Version x.y.z », puis **Redeploy** dans Coolify, puis contrôle : `infra/README.md`.
7. **Décider par écrit** : tout choix important devient une décision (`docs/DECISIONS.md`) ; une solution étudiée en détail, une étude (`docs/etudes/`).

Conventions de code, de tests et de commits : `docs/08-conventions-qualite.md`. Règles absolues du projet : `CLAUDE.md` § 2.

---

## 4. Commandes

| Action | Commande |
|---|---|
| Installer les dépendances | `pnpm install` |
| Démarrer la base | `docker compose up -d` |
| Arrêter la base (les données restent) | `docker compose down` |
| Appliquer les migrations (crée aussi les rôles) | `pnpm db:migrer` |
| Générer une migration après une modification de `schema.ts` | `pnpm db:generer` |
| Repartir d'une base vide (local, demande confirmation) | `pnpm db:reinitialiser` |
| Lancer l'application (développement) | `pnpm dev` → <http://localhost:3000> |
| Construire et lancer la version de production | `pnpm --filter @tourisme/web build` puis `pnpm --filter @tourisme/web exec next start -p 3200` |
| Tout vérifier (types, lint, format, tests) | `pnpm verifier` |
| Tests unitaires | `pnpm test` |
| Tests d'intégration (base de test recréée) | `pnpm test:integration` |
| Parcours dans le navigateur (Playwright) | `pnpm test:e2e` (une fois avant : `pnpm --filter @tourisme/web exec playwright install chromium`) |
| Formater | `pnpm format` |
| Traitement des données | `pnpm etl <source\|all> [--force] [--hors-ligne]` (`pnpm etl --help`) |
| Contrôler la production | `infra/scripts/controler-production.sh https://wagoo.hardylino.com` (code retour 0 si tout va bien) |

### Consulter la base avec Adminer
```bash
docker compose --profile outils up -d
```
Puis <http://localhost:8080> (ou le port `ADMINER_PORT_HOTE` de `.env`) : système **PostgreSQL**, serveur **`db`**, utilisateur et mot de passe de `.env` (`POSTGRES_USER`, `POSTGRES_PASSWORD`), base **`tourisme`** (`POSTGRES_DB`). Arrêter : `docker compose --profile outils stop adminer`.

En ligne de commande, sans Adminer :
```bash
docker exec -it tourisme-en-train-db-1 sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
```

---

## 5. Sauvegarder et restaurer la base

**Sur le poste**, depuis la racine du dépôt :

| Action | Commande |
|---|---|
| Sauvegarder (export complet, fichier hors de Git) | `mkdir -p ~/sauvegardes && infra/scripts/exporter-base.sh ~/sauvegardes/tourisme-$(date +%F).dump` |
| Vérifier le fichier | `sha256sum ~/sauvegardes/tourisme-*.dump` |
| Compter les lignes (comparer deux bases) | `docker exec -i tourisme-en-train-db-1 sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -x' < infra/scripts/compter-lignes.sql` |
| Restaurer (remplace les tables ; migrations passées d'abord) | `infra/scripts/restaurer-base.sh tourisme-en-train-db-1 <fichier>.dump --oui` |
| Essayer quelque chose sans toucher la base | une copie : `createdb` + `pg_dump \| pg_restore`, puis `BDD_URL_ETL=… pnpm etl …`, puis `dropdb` |

⚠️ Ne pas lancer `pg_restore --clean` à la main : il supprime les tables puis s'arrête sur les extensions PostGIS. Le script `restaurer-base.sh` le fait correctement.

**En production** (VPS) : sauvegarde avant toute migration ou tout changement de données, restauration, retour en arrière : **`infra/README.md`** § 4 à § 6. **Aucune sauvegarde automatique planifiée pour l'instant** : à mettre en place avec la planification du traitement des données (`docs/07-contrat-infra.md` § 5).

---

## 6. Mettre à jour les données

Chaque source est une commande ; l'ordre compte (chacune s'appuie sur les précédentes) :

```
sources → communes → contours → gares → gtfs_sncf → liaisons → regles → datatourisme → osm
→ rattachements → incontournables → photos → descriptions → descriptions_wikipedia → transport_local
```

| Besoin | Commande |
|---|---|
| Horaires SNCF (le plus fréquent : la fenêtre chargée couvre 60 jours) | `pnpm etl gtfs_sncf` puis `pnpm etl liaisons` |
| Une source, même si le fichier n'a pas changé | `pnpm etl <source> --force` |
| Recharger depuis le fichier déjà téléchargé, sans Internet | `pnpm etl <source> --hors-ligne` |
| OpenStreetMap | `pnpm etl osm` **une fois par semaine au plus** (service Overpass partagé), sinon `--hors-ligne` |
| Après `datatourisme`, `osm` ou `rattachements` | relancer `incontournables`, `photos`, `descriptions_wikipedia` (et `descriptions` après `datatourisme`) |
| Tout | `pnpm etl all` |

Après un traitement : compter et regarder quelques lignes, puis envoyer les données en production (export → copie → restauration : `infra/README.md` § 4).

**Automatique : pas encore.** La planification (chaque nuit les sources une par une, `osm` une fois par semaine, alerte si un traitement échoue) est prévue dans Coolify (`docs/07-contrat-infra.md` § 5, phase 2), mais pas construite. Aujourd'hui, tout se lance à la main.

---

## 7. Organisation du code

Espace de travail pnpm, un seul langage (TypeScript + SQL) :

| Dossier | Rôle |
|---|---|
| `apps/web` | Application Next.js : pages et routes API (`app/`), une fonctionnalité par dossier (`features/`), composants (`components/ui/`), accès base et API externes (`lib/`) |
| `etl` | Traitement des données : télécharger, valider (Zod), charger (`COPY`), transformer en SQL (PostGIS) |
| `packages/commun` | Code partagé : schéma de `parametres.json`, dates à Paris, journal |
| `config/` | `parametres.json` (seuils métier) et `sources.json` (adresses et licences des sources) |
| `db/` | `migrations/` et `echantillon/` (données d'exemple pour les tests) |
| `infra/` | Production : `compose.prod.yml`, scripts, dossier d'exploitation |
| `docs/` | Toute la documentation (ci-dessous) |

---

## 8. Documentation

| Je veux… | Lire |
|---|---|
| Le cap, les règles, l'état actuel | `CLAUDE.md` |
| Le produit et son périmètre | `docs/00-vision.md` |
| L'architecture | `docs/01-architecture.md` |
| Les sources, le traitement, la base, l'API, les écrans | `docs/02` → `docs/06` |
| L'infrastructure et la mise en ligne | `docs/07-contrat-infra.md`, `infra/README.md` |
| Les conventions de code et de tests | `docs/08-conventions-qualite.md` |
| Pourquoi un choix a été fait | `docs/DECISIONS.md` |
| Le détail d'une solution étudiée | `docs/etudes/` |
| Ce qui reste à faire | `docs/A-FAIRE.md`, `docs/BACKLOG.md` |
| Ce qui a changé, version par version | `CHANGELOG.md` |

## Données
Uniquement des données publiques ouvertes : SNCF (gares, horaires, tarifs), DATAtourisme, OpenStreetMap, Wikimedia, INSEE et IGN (communes, contours), transport.data.gouv.fr (réseaux locaux), ADEME (CO₂). Licences et attributions : `docs/02-sources-donnees.md` et l'écran « Sources » de l'application.
