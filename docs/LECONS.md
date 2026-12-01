# Leçons réutilisables

> **Version** 1.34 · **Date** 01/12/2026
> **Dépend de :** `DECISIONS.md`, `JOURNAL.md`
> **Utilisé par :** Hardy (révision, soutenance, futurs projets) ; aucun document ni code n'en dépend
> **Rôle :** ce que le projet nous a appris **et qui servira ailleurs** : problème → cause → solution → comment l'éviter. `DECISIONS.md` dit ce qu'on a choisi **pour ce projet** ; ici, on garde ce qui est **transposable**.
> **Règle :** une leçon par entrée, en langage simple, avec un renvoi vers la décision ou l'étape d'origine. Complété quand une session apporte une leçon nouvelle ; ce n'est jamais une étape obligatoire du développement.

---

## Dates et heures

### L01 — « Aujourd'hui » dépend du fuseau horaire
- **Problème :** entre minuit et 1 h–2 h, l'application aurait affiché les trains de la veille.
- **Cause :** les serveurs et Docker sont à l'heure UTC ; « aujourd'hui » en UTC n'est pas « aujourd'hui » à Paris.
- **Solution :** calculer la date du jour une seule fois, explicitement à Paris, puis la passer en paramètre aux fonctions.
- **À retenir :** une fonction qui lit l'horloge elle-même n'est ni fiable ni testable. Tester une date d'été **et** une date d'hiver. Ne jamais « corriger » en changeant le fuseau du serveur : ça cache le défaut au lieu de le régler.
- **Origine :** `CLAUDE.md` § 3, D031.

### L02 — Un train peut partir à « 25 h 10 »
- **Problème :** les horaires SNCF (GTFS) dépassent 24 h pour les trains de nuit.
- **Cause :** un horaire GTFS se compte depuis minuit **du jour de service**, pas du jour calendaire.
- **Solution :** garder les horaires en secondes depuis minuit + la date de service, sans jamais les convertir en date-heure.
- **À retenir :** lire la spécification d'un format avant de le convertir vers « le format habituel ».
- **Origine :** `CLAUDE.md` § 3, E03.

## Données ouvertes

### L03 — Fichier complet ou API : tout dépend de l'usage
- **Problème :** choisir entre télécharger le CSV DATAtourisme ou interroger son API.
- **Cause :** l'application doit **croiser tous les lieux avec toutes les gares** ; une API répond à une question à la fois.
- **Solution :** fichier complet téléchargé et chargé en base ; API seulement pour ce qui doit être frais à la minute (temps réel).
- **À retenir :** une API convient pour peu de résultats très frais ; un fichier complet convient pour croiser, trier, compter. L'API n'est pas lente en soi : elle le devient quand chaque écran lui pose des dizaines de questions.
- **Origine :** D002, session du 01/11.

### L04 — Un identifiant de source peut changer sans prévenir
- **Problème :** Paris Gare de Lyon a été recréée en double après une mise à jour du fichier des gares.
- **Cause :** le fichier SNCF avait inversé l'ordre des codes UIC de la gare ; on la reconnaissait par son premier code.
- **Solution :** reconnaître une gare par **n'importe lequel** de ses codes, et bloquer le chargement si une ligne correspond à plusieurs gares.
- **À retenir :** ne jamais supposer qu'un identifiant fourni par un tiers est stable ; ajouter un contrôle qui bloque plutôt qu'une donnée fausse en silence.
- **Origine :** D039.

### L05 — Des doublons qui n'en sont pas : les trains en jumelage
- **Problème :** un même train était compté deux fois (deux numéros, mêmes horaires).
- **Cause :** deux trains attachés roulent ensemble puis se séparent ; le fichier les décrit comme deux trajets.
- **Solution :** compter les couples (heure de départ, heure d'arrivée), pas les trajets, et afficher les deux numéros.
- **À retenir :** avant de dédoublonner ou de compter, comprendre **pourquoi** une donnée apparaît deux fois dans le monde réel.
- **Origine :** D040.

### L06 — Comparer avec un service de référence avant de « corriger »
- **Problème :** SNCF Connect affichait un premier train Dijon → Paris à 5 h 35, absent de nos résultats pour Paris Gare de Lyon.
- **Cause :** ce train arrive à Paris Bercy ; SNCF Connect regroupe les gares d'une même ville. Nos données étaient justes.
- **Solution :** aucune correction du calcul ; le regroupement par ville devient un choix d'affichage.
- **À retenir :** un écart avec la référence n'est pas forcément un bug. Retrouver le cas précis (numéro du train, gare) avant de modifier quoi que ce soit.
- **Origine :** E04, `A-FAIRE` § 1.

### L07 — Tester la couverture d'une source avant de l'adopter
- **Problème :** GéoDataMine, recommandé par le défi, semblait couvrir tous les lieux OpenStreetMap utiles.
- **Cause :** il ne propose que 2 de nos 5 familles de lieux (aires de jeux, patrimoine).
- **Solution :** Overpass pour tout, avec une seule requête construite à partir de nos règles de catégories.
- **À retenir :** une petite extraction réelle et quelques comptages valent mieux qu'une description de site web.
- **Origine :** audit E05, D041.

### L08 — Une même information, trois formats selon la source
- **Problème :** la commune d'un lieu arrive en code INSEE (GéoDataMine), en « code postal#nom » (DATAtourisme) ou pas du tout (Overpass).
- **Cause :** chaque producteur publie à sa façon ; le croisement code postal + nom échoue pour 8 % des lieux (communes fusionnées ou déléguées).
- **Solution :** une méthode unique pour toutes les sources : le point du lieu tombe dans le contour d'une commune.
- **À retenir :** quand plusieurs sources se contredisent, chercher une méthode qui ne dépend d'aucune d'elles (ici, la géographie).
- **Origine :** audit E05, D041.

### L13 — Plusieurs petites requêtes plutôt qu'une grosse vers un service partagé
- **Problème :** une seule requête Overpass pour toute la région échouait (délai dépassé à 306 s), sur le serveur principal comme sur deux miroirs.
- **Cause :** un service gratuit et partagé limite le temps de chaque requête, et il était saturé ce jour-là ; Node coupe aussi une réponse qui ne commence pas en 300 s.
- **Solution :** une requête par famille de lieux, chacune avec son délai et ses nouvelles tentatives (attente doublée), puis réunion des résultats.
- **À retenir :** découper un gros téléchargement en morceaux qu'on peut refaire un par un ; ne jamais charger une réponse marquée incomplète.
- **Origine :** E05, D041.

### L14 — Zéro résultat n'est pas une erreur… mais c'est suspect
- **Problème :** aucune cascade OpenStreetMap trouvée dans toute la région, sans aucun message d'erreur.
- **Cause :** la règle cherchait `natural=waterfall`, alors que les cascades sont décrites par `waterway=waterfall`.
- **Solution :** règle corrigée ; le journal affiche le nombre d'éléments reçus pour chaque requête.
- **À retenir :** compter les résultats de chaque règle ; un total à zéro dans une région entière se vérifie toujours dans la documentation de la source.
- **Origine :** E05, D041.

### L15 — Un service public gratuit a des règles d'usage
- **Problème :** Overpass répondait « serveur saturé » ; sa page précise qu'il n'est pas fait pour un usage automatique fréquent.
- **Cause :** service partagé par tout le monde, financé par des bénévoles.
- **Solution :** extraction une fois par semaine au plus, fichier gardé entre-temps (`--hors-ligne`), requêtes une par une, programme identifié par son nom et l'adresse du dépôt.
- **À retenir :** lire les conditions d'usage d'un service avant de le programmer chaque nuit, et prévoir de travailler sur une copie locale.
- **Origine :** E05, D041 point 10.

### L16 — Le même objet peut arriver deux fois dans un fichier officiel
- **Problème :** 16 lieux DATAtourisme avaient deux lignes identiques.
- **Cause :** le même lieu était publié par deux diffuseurs (un office de tourisme et une plateforme régionale).
- **Solution :** le contrôle d'unicité a bloqué le chargement ; on garde la première ligne et on compte les autres dans le rapport.
- **À retenir :** un contrôle bloquant qui échoue est une bonne nouvelle : il montre un défaut de la source avant qu'il n'arrive en base.
- **Origine :** E05.

## Traitement des données

### L17 — Des règles dans un tableau, pas dans le code
- **Problème :** classer 269 classes DATAtourisme et des dizaines de tags OSM en 5 catégories, et pouvoir corriger sans programmer.
- **Solution :** un fichier `categories.csv` éditable, une règle par valeur, avec une priorité : **exclusion forte** (un hôtel installé dans un château reste un hôtel), **exclusion faible** (un circuit qui passe par un sommet reste un site naturel). Les tests vérifient le vrai fichier.
- **À retenir :** séparer les connaissances métier (les règles) du mécanisme (le code) ; la personne qui connaît le métier peut alors corriger seule.
- **Origine :** E05, `04` § 4.5.

### L18 — Garder le fichier brut pour retraiter sans retélécharger
- **Problème :** corriger une règle ne devait pas obliger à réinterroger Overpass (17 minutes, service saturé).
- **Solution :** fichier brut gardé dans `data/brut/` ; empreinte = fichier **+ règles**, donc une règle modifiée suffit à relancer le classement ; `--hors-ligne` relit le fichier.
- **À retenir :** séparer « télécharger » et « traiter » ; le traitement doit pouvoir se rejouer à volonté sur la même copie.
- **Origine :** E05, D041 point 8.

### L22 — Une donnée ouverte brute n'est pas une donnée utile
- **Problème :** le fichier régional DATAtourisme compte 34 033 lignes, mais beaucoup ne sont pas des sorties.
- **Cause :** une source publique sert de nombreux usages (hébergement, commerce, agenda) ; aucune n'est faite pour notre question.
- **Solution :** trier par règles (événements, hébergements, commerces, puis cinémas et bibliothèques écartés) : 4 045 lieux gardés, soit 12 % ; compléter avec OpenStreetMap, qui apporte ce que DATAtourisme n'a pas (8 310 lieux : aires de jeux, grottes, sommets, Monuments historiques).
- **À retenir :** aucune source ouverte n'est pertinente telle quelle pour un projet précis : trier une source, puis la compléter avec une autre.
- **Origine :** E05, D041, D042.

### L23 — Essayer une règle sur les vraies données avant de l'ajouter
- **Problème :** la règle « attraction » OSM semblait utile ; l'exclusion faible des bibliothèques semblait suffire.
- **Cause :** l'étiquette `tourism=attraction` se validait elle-même (la condition « signe de sortie » acceptait toute étiquette `tourism`) ; et toutes les bibliothèques portaient aussi « site culturel », qui l'emportait sur l'exclusion faible.
- **Solution :** simulation avant / après sur l'extraction réelle : la règle « attraction » aurait renommé 102 Monuments historiques et réintégré 5 éléments de petit patrimoine, elle n'est pas ajoutée ; les bibliothèques reçoivent une exclusion plus forte (priorité 40).
- **À retenir :** compter l'avant et l'après sur les données réelles, et écrire les chiffres dans la décision : c'est aussi un argument prêt pour le jury.
- **Origine :** D042.

### L24 — Distinguer le but de sortie et le service utile
- **Problème :** caves, aires de pique-nique, cinémas, bibliothèques auraient été affichés au même niveau qu'un château.
- **Solution :** écartés des destinations ; gardés comme idée de « compléments de destination » (« caves de dégustation à proximité ») dans une table séparée, après le P0.
- **À retenir :** avant de classer un élément, se demander quel rôle il joue pour l'utilisateur : le but du déplacement, ou un service autour.
- **Origine :** D042, `A-FAIRE` § 3.

### L25 — Regrouper « de proche en proche » enchaîne tout un centre-ville
- **Problème :** regrouper les lieux voisins en « sites » semblait simple : tout ce qui est à moins de 150 m.
- **Cause :** le regroupement de proche en proche (DBSCAN) relie A à B, B à C… : 92 monuments du centre de Dijon formaient un seul « site ».
- **Solution :** une liste fermée de sous-catégories, chacune avec sa distance (grottes 500 m, sites archéologiques 300 m, aires de jeux 50 m) ; jamais tout le patrimoine.
- **À retenir :** un seuil de distance ne suffit pas à définir « le même endroit » ; mesurer le plus gros groupe obtenu avant d'adopter une règle.
- **Origine :** D043.

### L26 — Quand l'algorithme hésite, une décision humaine versionnée
- **Problème :** entre 0,5 et 0,6 de similarité, les paires mêlent vrais doublons (« Atelier Courbet » / « Atelier de Gustave Courbet ») et faux (« Escape game au Château » / le château) ; aucun seuil ne les sépare.
- **Solution :** un fichier `doublons_manuels.csv` (oui / non), versionné et relu à chaque chargement ; les paires sont repérées par **identifiant**, jamais par le nom ; le rapport à relire a les mêmes colonnes, une ligne se recopie telle quelle. 193 décisions ont ramené la liste à relire de 201 à 8 paires.
- **À retenir :** garder l'automatique pour les cas sûrs, et rendre la décision humaine reproductible (fichier, pas modification à la main dans la base).
- **Origine :** D044.

### L27 — Dans un catalogue national, filtrer par territoire, pas par nom
- **Problème :** chercher les réseaux de la région par mots-clés ramenait « Tanéo » de Nouméa, « TCL » de Limoges, « SITAC » de Châlons-en-Champagne, « Sablons Bus » dans l'Oise.
- **Cause :** un même nom de réseau existe dans plusieurs régions ; le texte ne dit pas où est le réseau.
- **Solution :** filtrer sur la zone couverte (région, département, commune) déclarée par le jeu, puis vérifier le résultat sur les vraies données (arrêts à pied d'une gare : « ça roule » à Autun n'en a aucun).
- **À retenir :** un nom n'est pas un lieu ; s'appuyer sur un code géographique, puis mesurer.
- **Origine :** audit E07, D046.

### L28 — Un lien de téléchargement stable plutôt qu'un fichier daté
- **Problème :** les fichiers GTFS sont publiés à des adresses datées (`…/20261029-152009/gtfs.zip`), remplacées à chaque mise à jour.
- **Solution :** garder dans `sources.json` le lien stable qui redirige vers la dernière version (`data.gouv.fr/api/1/datasets/r/<identifiant>`).
- **À retenir :** une adresse de source doit survivre aux mises à jour de la source ; sinon le traitement casse en silence quelques semaines plus tard.
- **Origine :** E07, D046.

### L33 — Appeler l'API réelle avant de coder contre sa documentation
- **Problème :** l'adresse de l'API Adresse prévue dans la documentation était **obsolète** (redirection, en-têtes `deprecation` et `sunset` au 31/01/2026), et la recherche inverse filtrée par « commune » renvoyait une **liste vide** pour Talant.
- **Solution :** un appel réel pendant l'audit, en lisant les en-têtes de la réponse : nouvelle adresse (Géoplateforme) rangée dans `sources.json`, recherche inverse sans filtre (commune de l'adresse la plus proche).
- **À retenir :** une API publique déménage et ses filtres se comportent parfois autrement que documenté ; dix secondes de `curl` avant de coder évitent une panne le jour de la démo. Garder l'adresse dans la configuration, pas dans le code.
- **Origine :** audit E09, D051.

## Base de données

### L09 — Une valeur calculée peut rester stockée, à condition d'être contrôlée
- **Problème :** `gare.dans_region` se déduit du département de la commune ; la garder est une entorse à la normalisation.
- **Cause :** presque toutes les requêtes en ont besoin ; la recalculer obligerait chacune à faire une jointure et à recevoir la liste des départements.
- **Solution :** la garder, avec un contrôle bloquant au chargement qui vérifie qu'elle correspond au département.
- **À retenir :** une dénormalisation se défend si elle est **assumée, documentée et vérifiée automatiquement**.
- **Origine :** D040, point 6.

### L10 — Une requête lente se mesure avant de se corriger
- **Problème :** le chargement des gares est passé de 4 s à 60 s.
- **Cause :** une condition `id IN (colonne_a, colonne_b)` empêchait PostgreSQL d'utiliser un index : il lisait toute la table de 268 000 liaisons pour chaque gare.
- **Solution :** deux conditions `EXISTS` séparées et un index sur la seconde colonne → 4,5 s.
- **À retenir :** comparer le temps avant et après chaque étape ; une régression se remarque tout de suite ou jamais. `EXPLAIN` montre ce que la base fait vraiment.
- **Origine :** E04, migration `0007`.

### L19 — Une information vit dans la table de ce qu'elle décrit
- **Problème :** où ranger le contour d'une commune, qui sert à trouver la commune d'un lieu ?
- **Solution :** dans `commune`, pas dans `lieu` : le contour décrit la commune. Il est stocké une fois et sert aux lieux, et plus tard aux gares ou aux arrêts.
- **À retenir :** se demander « de quoi cette donnée parle-t-elle ? » avant de choisir sa table (normalisation).
- **Origine :** D041, point 2.

### L20 — Un identifiant qui ne change pas à chaque chargement
- **Problème :** supprimer puis réinsérer tous les lieux à chaque chargement change leur identifiant, ce qui casse les liens et les favoris.
- **Solution :** mettre à jour chaque lieu par son identifiant dans la source (`source`, `id_source`), puis supprimer seulement ceux qui ont disparu.
- **À retenir :** un identifiant exposé à l'extérieur (adresse web, favori) doit rester stable.
- **Origine :** D041, point 8.

### L32 — L'identifiant interne de la base n'est pas un identifiant public
- **Problème :** même stable d'un chargement à l'autre (L20), le numéro interne d'un lieu ou d'une gare change dès que la base est **recréée** : production, données figées de la soutenance, base remise à zéro. Les liens partagés et les favoris pointeraient alors vers un autre lieu, ou nulle part.
- **Solution :** exposer l'identifiant **du monde réel** : le code UIC d'une gare (cherché parmi tous ses codes, car le code principal peut changer), la clé de la source d'un lieu (`osm-way-123456`). La clé est une **colonne générée** par la base, avec un **index unique** : une seule règle, et toute collision est refusée au chargement.
- **À retenir :** se demander « ce lien marchera-t-il encore sur une autre base ? ». Prévoir aussi l'objet qui change de statut : un lien vers un lieu devenu doublon mène au lieu gardé au lieu d'un « introuvable ».
- **Origine :** D052, question de Hardy en E09.

## Méthode de travail

### L11 — Les commandes Git qui « annulent » effacent le travail non enregistré
- **Problème :** `git checkout`, `git restore`, `git stash` ou `git reset --hard` font perdre le travail en cours.
- **Cause :** elles reviennent au dernier commit, pas à « l'état d'avant ».
- **Solution :** copier le fichier ailleurs avant de le casser pour tester, puis restaurer depuis la copie ; `git status` avant toute commande qui jette des changements.
- **Origine :** leçon reprise du projet Lexio, `CLAUDE.md` § 11.

### L21 — Ne pas coder un plan de secours pour un risque déjà couvert
- **Problème :** fallait-il prévoir le fichier Geofabrik au cas où Overpass resterait en panne ?
- **Solution :** non : il aurait fallu une nouvelle bibliothèque et un deuxième programme pour la même source, alors que le fichier gardé couvre déjà le risque. La solution est seulement notée comme écartée, avec la condition qui la rendrait utile.
- **À retenir :** noter les alternatives écartées et pourquoi ; coder seulement ce qui répond à un risque réel. C'est aussi une réponse prête pour le jury.
- **Origine :** D041, rubrique « Écarté ».

### L12 — Un seuil écrit à deux endroits finit par diverger
- **Problème :** un rayon ou une durée copiés dans l'application et dans le traitement des données ne restent pas égaux.
- **Solution :** un seul fichier de paramètres, lu par les deux à travers un seul schéma de validation.
- **À retenir :** même règle pour les adresses des sources et le nom de marque.
- **Origine :** D012, D027.

### L29 — Le framework peut écrire des données personnelles dans ses journaux
- **Problème :** notre journal ne contenait aucune position, mais le serveur Next.js écrivait chaque URL demandée (`GET /api/autour?lat=…&lon=…`) dans le sien.
- **Cause :** les outils journalisent par défaut les requêtes entrantes ; la position voyage dans l'URL.
- **Solution :** désactiver ce journal (`logging.incomingRequests: false`), puis appeler les routes et **chercher la position dans les journaux** pour le vérifier.
- **À retenir :** « aucune donnée personnelle dans les journaux » se vérifie sur la sortie réelle de **tous** les composants (framework, proxy, base), pas seulement sur son propre code.
- **Origine :** E08, D047 (point 10).

### L30 — Mesurer un seuil sur les vraies données avant de le choisir
- **Problème :** quelle durée minimale, quel nombre de lieux pour reléguer une destination ?
- **Solution :** compter ce que chaque valeur retire (5, 10, 15 min ; 1, 3, 5 lieux) et donner des exemples nommés. La durée minimale a été abandonnée (même 5 min coupait Arc-et-Senans) ; le seuil de 3 lieux a été choisi parce qu'il relègue les gares TGV sans reléguer la moitié de la région.
- **À retenir :** un seuil se choisit sur des exemples concrets ; la mesure devient la raison écrite dans la décision.
- **Origine :** D047, D050.

### L31 — Un test doit pouvoir échouer : casser le code exprès
- **Problème :** un test qui passe ne prouve rien s'il passerait aussi avec un code faux.
- **Cas réel :** le test « la gare qui a le plus de trains en tête » passait encore une fois la règle retirée, car Gare de Lyon était aussi la plus rapide ; il a fallu un cas où les deux critères divergent (Belfort et la halte de Danjoutin).
- **À retenir :** casser volontairement la règle (sur une copie du fichier) et vérifier que le test échoue ; choisir des exemples où la règle testée est la seule à décider.
- **Origine :** `08-conventions-qualite.md` § 7, E08.

### L34 — Tester la panne d'un service externe, sans réseau
- **Problème :** comment vérifier le repli hors ligne de la recherche de ville sans couper Internet, et sans que les tests dépendent du réseau ?
- **Solution :** remplacer `fetch` par une fausse version dans le test (une réponse préparée, ou un rejet « réseau coupé »), puis vérifier la réponse de repli **et** le contenu du journal (l'avertissement est là, la position n'y est pas).
- **À retenir :** un repli non testé n'existe pas ; un adaptateur unique par service externe rend ce test simple (un seul endroit à simuler).
- **Origine :** E09, `08-conventions-qualite.md` § 7 (pas de test dépendant du réseau).

### L35 — Deux écrans, un seul calcul
- **Problème :** la carte d'une destination et sa fiche affichent la même durée, le même CO₂ et le même prix ; calculés à deux endroits, ils finiraient par différer (un « ≈ 7–12 € » d'un côté, « ≈ 8–13 € » de l'autre).
- **Solution :** une seule fonction pure (`impactLiaison`) et la même règle (type de train le moins favorable) pour la carte, la fiche et `/api/impact` ; un test d'intégration compare la carte et la fiche.
- **À retenir :** quand deux écrans montrent la même valeur, tester qu'ils montrent **la même** valeur, pas seulement chacun « une » valeur.
- **Origine :** D047, D051.

### L36 — Une liste se conçoit depuis le moment du voyageur, pas depuis la table
- **Problème :** la liste des retours prenait « les 20 premiers » puis « les 20 derniers » trains du jour ; avec un départ à 16:00, elle proposait encore des retours à 14:37, avant même l'arrivée à 16:37.
- **Solution :** partir de la situation du voyageur : un retour n'est utile que s'il part **après l'arrivée** du premier aller proposé ; le dernier retour du jour reste toujours affiché (« jusqu'à quand puis-je rester ? »).
- **À retenir :** pour chaque liste, se demander « où en est la personne à ce moment-là ? » ; la vérification par un vrai utilisateur (Hardy, sur SNCF Connect) trouve ce que les tests ne cherchent pas.
- **Origine :** avis de Hardy sur E09, D051 (point 8 bis).

### L37 — Dire ce que mesure un chiffre, surtout quand deux conventions coexistent
- **Problème :** le CO₂ est calculé pour un aller-retour, le prix pour un aller simple ; rien ne le disait dans la réponse, et un seul champ « aller-retour » aurait été faux pour le prix.
- **Solution :** un champ explicite par chiffre (`trajet: { co2: "aller-retour", prix: "aller-simple" }`), écrit aussi dans le contrat de l'API.
- **À retenir :** un nombre sans unité ni périmètre finit mal affiché ; quand deux valeurs voisines suivent des conventions différentes, les nommer chacune.
- **Origine :** remarque de Hardy sur `/api/impact`, D051 (point 8 ter).

### L38 — Tester depuis l'endroit idéal cache les défauts des vrais utilisateurs
- **Problème :** tous les essais simulaient une position pile sur la gare de Dijon : 101 destinations. Chez Hardy, à quelques kilomètres, l'application partait d'une petite gare sans train vers le sud, et Beaune semblait avoir disparu.
- **Solution :** demander une capture de l'écran réel, vérifier dans les horaires bruts, puis corriger la règle de choix de la gare.
- **À retenir :** essayer aussi une position ordinaire, pas seulement le cas le plus favorable ; quand un utilisateur dit que ça manque, lire ce que son écran affiche avant de répondre que les données sont bonnes.
- **Origine :** remarque de Hardy du 05/11, D064.

### L39 — Une action sans réaction visible ressemble à une panne
- **Problème :** un filtre mettait environ 2 s à répondre, sans aucun signe. Hardy l'a cru cassé, et un test qui n'attendait que 2 s a aussi conclu à tort que le clic ne marchait pas.
- **Solution :** mesurer jusqu'à ce que l'état change avant de conclure, et prévoir une réaction dès le clic (à faire, `A-FAIRE` § 3).
- **À retenir :** un bouton doit réagir tout de suite, même si le résultat arrive après ; et un « ça ne marche pas » tiré d'un délai trop court n'est pas un résultat.
- **Origine :** diagnostic du 05/11.

### L40 — Simuler une règle sur toutes les données, pas sur le cas qui l'a fait naître
- **Problème :** la règle « la gare qui a le plus de trains » corrigeait Dijon, mais faisait perdre 26 destinations, dont Paris, à une gare TGV.
- **Solution :** appeler la vraie route sur chaque gare et autour, puis recalculer les pertes à part depuis la base.
- **À retenir :** un correctif peut recréer ailleurs le défaut qu'il corrige ; on le voit seulement en le passant sur toutes les données.
- **Origine :** D064.

### L41 — Un chiffre annoncé doit sortir d'une mesure, et dire ce qu'il compte
- **Problème :** une somme par destination a été présentée comme un nombre de trains (1 035 au lieu de 148 départs), et un pourcentage a été annoncé sans mesure.
- **Solution :** ne citer que ce qu'une requête ou un test vient de produire, et dire « non mesuré » sinon.
- **À retenir :** un chiffre faux dit avec assurance coûte plus cher que « je ne sais pas » : il finit dans les décisions.
- **Origine :** D064, demande de Hardy du 05/11.

### L42 — Des tests verts ne prouvent pas qu'un écran est dessiné
- **Problème :** avec MapLibre 6, le fond de carte était vide, mais tous les parcours passaient : ils lisaient des épingles en HTML.
- **Solution :** un test qui regarde les pixels, et qu'on fait tourner contre la version cassée pour vérifier qu'il échoue.
- **À retenir :** tester ce que l'utilisateur voit, et prouver que le test peut échouer. Relire aussi les décisions : D062 connaissait déjà cette panne.
- **Origine :** D062, D065.

### L43 — Une donnée liée à l'heure se contrôle à l'affichage, pas seulement par la durée du cache
- **Problème :** le navigateur pouvait garder 15 min une liste de trains, donc montrer des trains partis.
- **Solution :** comparer chaque train à l'heure actuelle au moment d'afficher, quel que soit l'âge de la réponse, et distinguer « mise à jour » de « plus de train ».
- **À retenir :** un cache plus court réduit le risque, seul un contrôle à l'affichage le supprime.
- **Origine :** D068.

### L44 — Ne jamais reconstruire le dossier d'un serveur en marche
- **Problème :** un écran blanc sur iPhone semblait venir de l'ajout à l'écran d'accueil. En réalité, des tests avaient reconstruit `.next` pendant que le serveur le lisait : ses scripts répondaient en erreur 500.
- **Solution :** compter les scripts servis et comparer l'heure du build à celle du démarrage ; lancer ensuite tests et builds dans une copie (`git worktree`).
- **À retenir :** quand un seul morceau de la page s'affiche, se demander ce qui existe avant le JavaScript ; et se demander aussi si son propre outil n'a pas changé l'environnement de l'autre.
- **Origine :** essai du 05/11, D071.

### L45 — Hors ligne, prévoir la sortie : pas de cul-de-sac, et ne pas se fier à l'événement `online`
- **Problème :** une page jamais ouverte menait à la page d'erreur du navigateur, sans bouton dans une PWA. Et l'événement `online` part avant que la connexion soit prête : recharger à ce moment retombait sur le message.
- **Solution :** une page de secours avec une issue, qui interroge le serveur et se recharge quand il répond vraiment.
- **À retenir :** tester le chemin complet (coupure, navigation, retour du réseau) : c'est là qu'étaient les défauts, pas dans le cas nominal.
- **Origine :** D071.

### L46 — Le cache par défaut d'un outil peut garder ce qui ne doit jamais l'être
- **Problème :** le cache par défaut de Serwist garde tout `/api/*`, donc aussi les adresses contenant la position de l'utilisateur.
- **Solution :** une liste explicite de ce qui peut être gardé, testée en paires, et un parcours qui relit le cache réel.
- **À retenir :** lire ce que fait un réglage par défaut avant de l'adopter, surtout quand une règle de confidentialité est en jeu.
- **Origine :** D071, règle 5.

## Licences et chiffres à défendre

### L47 — Une licence se lit chez le producteur, pas dans sa propre configuration
- **Problème :** `sources.json` annonçait « Licence Ouverte 2.0 » pour Impact CO2, marquée « non vérifiée » ; l'écran allait l'afficher au jury.
- **Cause :** une valeur saisie en début de projet finit par ressembler à un fait.
- **Solution :** relire chaque licence sur la page ou l'API officielle ; 24 des 26 sources affichées ont pu être confirmées ainsi le 06/11, `facteurs_co2` a été corrigée et `contours` reste à confirmer.
- **À retenir :** un champ « vérifié » à faux est un travail à faire avant d'afficher la valeur, pas un détail.
- **Origine :** D075.

### L48 — Deux pages d'un même organisme peuvent se contredire : noter ce que chacune couvre
- **Problème :** l'ADEME écrit « réutilisation non commerciale et pédagogique » sur Impact CO2, et « Licence Ouverte Etalab » sur Datagir.
- **Solution :** pour chaque page, noter ce qu'elle nomme réellement, sa version et sa date. Datagir ne nomme pas Impact CO2 : elle ne suffit pas à le justifier. Une fiche qui nomme le jeu de données, sa version et sa licence vaut mieux.
- **À retenir :** « l'ADEME dit » ne suffit pas ; il faut pouvoir dire quelle page, sur quelles données, et à quelle date. Corriger trop vite dans un sens ou dans l'autre est aussi une erreur.
- **Origine :** D075.

### L49 — Un chiffre sans périmètre ne veut rien dire
- **Problème :** pour la même voiture, l'ADEME et la SNCF publient 142, 160, 256, 119 ou 108 g/km.
- **Cause :** motorisation, année, fabrication comptée ou non, et surtout nombre de personnes à bord. 256 g par véhicule ÷ 1,6 personne = 160 g par personne : diviser encore par le nombre d'occupants compterait deux fois le remplissage.
- **Solution :** écrire le chiffre avec ce qu'il mesure : « voiture thermique moyenne (diesel), une personne à bord, usage et fabrication ».
- **À retenir :** avant d'adopter ou de comparer un facteur, lire sa décomposition et son unité.
- **Origine :** D075, L37, L41.

### L50 — À la soutenance, le meilleur chiffre est celui que le jury peut vérifier
- **Problème :** la Base Carbone avait une meilleure licence, mais donnait 25,6 kg dans le pitch contre 14,2 kg sur le site public de l'ADEME.
- **Solution :** garder le chiffre vérifiable en une minute, le moins favorable à notre thèse, et noter ce qu'il faudra revoir si le cadre change.
- **À retenir :** comparer les options sur trois points : ce qu'on peut vérifier, ce qu'on peut dire sans s'exposer, ce que ça coûte à construire. Le mieux en théorie peut être le plus fragile en pratique.
- **Origine :** D075 (choix de Hardy).

### L51 — Regarder ce que fait le marché avant de construire son propre calcul
- **Problème :** on discutait de facteurs et de sélecteurs sans avoir regardé les vraies applications.
- **Solution :** comparer les méthodes publiées et un trajet concret. Résultat : même calcul partout, et un sélecteur à quatre choix n'aurait rien apporté à la démo.
- **À retenir :** cette recherche prend moins de temps qu'un calcul sur mesure, et elle fournit des arguments. Quand on se met à ajouter des options pour résoudre un doute, c'est le moment de s'arrêter et de comparer.
- **Origine :** D075 (demande de Hardy).

### L52 — Vérifier un conseil extérieur point par point, le sien comme le nôtre
- **Problème :** un avis extérieur et mes propres réponses mêlaient des faits justes et des erreurs : une option présentée comme existante alors qu'elle n'existait pas, 105 g au lieu de 108 g, et de mon côté 108 g utilisé pour un TER au lieu de 119 g.
- **Solution :** vérifier chaque affirmation à la source, séparément. Distinguer ce qui est lu directement de ce qui vient d'un extrait de moteur de recherche, et ne pas contourner un site qui refuse la lecture automatique : l'ouvrir soi-même.
- **À retenir :** un texte sûr de lui n'est pas une preuve, et une conclusion peut être fausse même si tous ses calculs sont justes. Un avis contraire se vérifie aussi : il a révélé que le 142 était un diesel moyen.
- **Origine :** D075.

### L53 — Un contrôle à zéro ne prouve rien sans témoin
- **Problème :** deux compteurs de position à 0 sur les journaux semblaient prouver l'absence de fuite, mais le déploiement venait de remplacer le conteneur, et avec lui le journal qui contenait les requêtes de test.
- **Solution :** envoyer le témoin sur le conteneur en place, vérifier qu'il a démarré avant le témoin, puis compter.
- **À retenir :** avant de croire un résultat vide, se demander ce qu'on aurait vu si le problème existait. Et dire ce que le test ne couvre pas : ici, une vraie panne serveur reste couverte par un test automatique, pas par ce contrôle.
- **Origine :** D077.

### L54 — Une donnée inventée pour un test peut fuir dans une maquette
- **Problème :** « Bligny-lès-Beaune », inventé pour un test de recherche, a été repris dans le prompt de la maquette ; la maquette l'a affiché comme une vraie destination, alors qu'aucune gare de ce nom n'existe.
- **Solution :** vérifier dans la base chaque exemple donné à un outil de maquette ou à une présentation.
- **À retenir :** un exemple écrit pour illustrer finit par passer pour un fait. Les exemples d'un prompt viennent de la base, pas des tests.
- **Origine :** D084.

### L55 — Un test qui échoue « parfois » : le lancer d'abord sans son changement
- **Problème :** un parcours a échoué pendant la recherche de destination ; il était tentant d'accuser le nouveau code, ou de relancer jusqu'au succès.
- **Solution :** le lancer plusieurs fois sur `main`, sans le changement : 3 échecs sur 20, l'instabilité existait déjà.
- **À retenir :** répéter le test (`--repeat-each`) sur la version d'avant dit si le défaut est nouveau. Un test instable se corrige à part, avec sa cause, sans allonger les délais au hasard.
- **Origine :** journal du 10–11/11.

## Carte et choix des lieux (à défendre à la soutenance, 13–14/11)

### L56 — Un périmètre fixe cache des lieux sans le dire
- **Problème :** un testeur ne trouvait pas le château de Mâlain. Il était en base, mais à 2 178 m à pied de sa gare, au-delà des 1 500 m retenus.
- **Cause :** un seul seuil décidait de ce qui existait à l'écran. Mesuré ensuite : **81 % des lieux** (8 678 sur 10 749) étaient cachés ainsi.
- **Solution :** un audit chiffré avant de coder (D090), puis un périmètre réglable et des lieux montrés selon la zone qui compte pour l'utilisateur (D091, D094).
- **À retenir :** un filtre silencieux se mesure : combien d'éléments écarte-t-il, et lesquels ? Un retour d'utilisateur sur un seul lieu peut révéler un problème qui touche presque tout.
- **Origine :** D090, `docs/audits/carte-lieux-accessibilite.md`.

### L57 — Tout montrer sature ; ne rien montrer fait croire qu'il n'y a rien
- **Problème :** pour ne plus rien cacher, la carte a montré les 8 733 lieux de la région : fluide, mais illisible, et le filtre de distance n'y servait plus à rien.
- **Solution :** montrer la **zone utile** : autour de soi (à la distance choisie) et autour de chaque gare où le train va (D094). La carte n'est jamais vide, et chaque bulle a un sens.
- **À retenir :** entre « tout » et « trop peu », choisir selon la question de l'utilisateur (« que faire en descendant du train ? »). Essayer sur le vrai téléphone : c'est là que la saturation se voit.
- **Origine :** D092, D094.

### L58 — Cacher n'est pas supprimer
- **Problème :** pour retirer les piscines, l'import ne les « chargeait plus » ; au rechargement, cela les a **effacées de la base** (94 lieux).
- **Solution :** les charger et les **marquer** comme cachées (`lieu.masque`), chaque écran les ignore (D093).
- **À retenir :** une base de données garde tout ; l'affichage choisit. Une règle de tri doit pouvoir changer sans perdre de données, et une correction manuelle doit pouvoir passer avant.
- **Origine :** D091 (modifiée), D093.

### L59 — Un signe d'intérêt doit séparer, pas tout laisser passer
- **Problème :** pour trier les fiches vides, Wikidata semblait un bon signe d'intérêt.
- **Cause :** 1 007 monuments historiques sur 1 088 en ont un, importé en masse depuis la base Mérimée : le tri n'aurait retiré que 739 lieux sur 2 375.
- **Solution :** garder seulement l'article **Wikipédia** (quelqu'un a jugé le lieu notable), et toujours garder musées et abbayes.
- **À retenir :** avant d'adopter un critère, compter combien d'éléments il garde et regarder un échantillon de ceux qu'il retire (« Ancien lavoir » oui, « Écomusée de la Vigne et du Vin » non).
- **Origine :** D092.

### L60 — Une bibliothèque de serveur dans le code du téléphone
- **Problème :** la carte mettait plus de 5 s à s'afficher sur un téléphone simulé ; le parcours du cadrage échouait 2 fois sur 3.
- **Cause :** `react-dom/server`, utilisé pour dessiner les icônes, ajoutait 209 Ko à la carte ; et la demande de tous les lieux partait en même temps que son chargement.
- **Solution :** copier les icônes depuis des icônes cachées rendues par React, et ne demander les lieux qu'une fois la carte chargée. Le même parcours lancé sur `main` (12 sur 12) a prouvé que le défaut venait de la branche (L55).
- **À retenir :** surveiller ce qu'un import ajoute au code envoyé au téléphone. Les tests de parcours servent aussi à mesurer la vitesse, pas seulement le résultat.
- **Origine :** #114, D092.

### L61 — Un filtre doit avoir un effet visible
- **Problème :** après la carte de tous les lieux, choisir 1 km ou 10 km ne changeait rien à l'écran ; plus tôt, avec une destination choisie, la distance et le temps de train ne filtraient plus rien non plus.
- **Solution :** relier le filtre à ce qu'on voit (la zone de la carte, D094) ; cacher les filtres inutiles dans un mode donné (D089), plutôt que de les griser avec des phrases que l'utilisateur ne cherche pas.
- **À retenir :** après chaque changement d'affichage, repasser sur chaque filtre : que change-t-il maintenant ? Un réglage sans effet trompe.
- **Origine :** D089, D094.

### L62 — Les réglages visuels se décident sur le vrai téléphone
- **Problème :** le regroupement des bulles et leur position autour du point d'une gare ne se jugent pas à la lecture du code.
- **Solution :** chaque réglage dans `parametres.json` (`bullesRayonPx`, `bullesZoomMax`, `bullesDecalagePx`), réglé par Hardy sur l'iPhone, dans une copie d'essai séparée avec son propre build.
- **À retenir :** un fichier JSON est lu au moment du build : le modifier demande de reconstruire, dans la copie où tourne le serveur d'essai. Les textes d'une carte MapLibre ont un fondu de 0,3 s par défaut (`fadeDuration`).
- **Origine :** #117, #118.

### Questions probables du jury sur la carte
- *Pourquoi ne pas montrer tous les lieux ?* La carte devenait illisible ; on montre ce qu'on peut faire autour de soi et en descendant du train (L57).
- *Où sont passés les lieux retirés ?* Toujours en base ; un lieu signalé se remet avec une ligne `inclure` (L58).
- *Comment choisissez-vous les lieux ?* Règles chiffrées et réglables : distance à pied, fiche non vide ou article Wikipédia loin des gares (L59).

## Performance de la carte (à défendre à la soutenance, 16/11)

### L63 — Avant d'optimiser une requête lente, lire son plan d'exécution
- **Problème :** la requête des lieux de la carte prenait environ 0,5 à 1 s, alors que ses deux moitiés seules prenaient 18 ms et 84 ms.
- **Cause :** `EXPLAIN ANALYZE` montrait 641 ms sur 727 passés à la **compilation JIT** de PostgreSQL. Le JIT se déclenche sur le coût *estimé* de la requête (ici 523 000, au-dessus du seuil de 500 000), pas sur sa durée réelle.
- **Solution :** JIT coupé pour les connexions de l'application, en une ligne (`options: '-c jit=off'`), sans migration et facile à annuler. Résultat : 50 ms en médiane au lieu de 489.
- **À retenir :** on ne réécrit pas une requête avant d'avoir lu où part le temps. Le JIT aide les longues requêtes d'analyse, pas les petites requêtes d'une application web.
- **Origine :** D095, #123.

### L64 — Une précaution juste hier peut devenir le frein d'aujourd'hui
- **Problème :** les bulles arrivaient après toutes les tuiles de la carte.
- **Cause :** en #114 (L60), on attendait exprès la fin du chargement de la carte, parce que la demande portait alors sur **tous** les lieux de la région. Depuis D094, la réponse ne fait plus que 22 Ko, mais l'attente était restée.
- **Solution :** demander les lieux dès que la liste des destinations est connue, pendant que la carte se charge. Seul l'affichage des bulles attend la carte.
- **À retenir :** quand une donnée change de taille ou de rôle, relire les précautions prises pour l'ancienne version. Le commentaire du code disait la raison, et c'est ce qui a permis de voir qu'elle ne tenait plus.
- **Origine :** D094, D095.

### L65 — Une mesure de vitesse se compare dans les mêmes conditions, plusieurs fois
- **Problème :** un premier passage donnait 18 à 21 s avant la correction sur un téléphone simulé ; la médiane de 5 passages donne 10,3 s.
- **Solution :** les deux versions construites côte à côte (deux copies, deux ports), chargées à tour de rôle, 5 fois chacune, avec la même position et le même ralentissement ; on garde la médiane, avec le minimum et le maximum.
- **À retenir :** un seul chiffre de vitesse trompe, dans un sens comme dans l'autre. Annoncer la médiane et dire comment elle a été mesurée.
- **Origine :** D095.

### L66 — Une faille de sécurité se lit à la source, pas seulement dans `pnpm audit`
- **Problème :** `pnpm audit` et Dependabot ne connaissaient qu'une faille corrigée par Next.js 16.4.5 ; l'article officiel en listait 7, dont une classée plus grave.
- **Solution :** lire l'article de sécurité de l'éditeur et les avis de son dépôt, puis, pour chaque faille, chercher dans notre code ce qu'elle exige (fonction, réglage, type de route).
- **À retenir :** une base d'alertes a du retard. Avant de dire « nous ne sommes pas touchés », lister toutes les failles et prouver l'absence de chaque condition dans le code.
- **Origine :** D098.

### L67 — Un commit poussé après la fusion d'une PR n'arrive jamais sur `main`
- **Problème :** trois commits poussés sur la branche de sauvegarde après sa fusion (fusion « squash ») sont restés hors de `main`, sans aucun message d'erreur.
- **Solution :** vérifier l'état de la PR (`gh pr view <n> --json state`) avant de pousser sur sa branche ; si elle est fusionnée, nouvelle branche depuis `main`.
- **À retenir :** un `git push` réussi ne dit pas que le travail arrivera quelque part. Vérifier où il va.
- **Origine :** sauvegarde du 17/11.

### L68 — Un test « parfois rouge » se reproduit en ralentissant le processeur
- **Problème :** des parcours échouaient 1 fois sur 5 sous la charge, jamais seuls.
- **Solution :** rejouer le geste du test dans un navigateur au processeur ralenti ×4 : l'échec devient systématique (6 sur 6), et la trace montre la cause (épingle recouverte, vue provisoire, navigation retardée).
- **À retenir :** pour un défaut qui dépend du temps, rendre la machine lente et mesurer ce que voit l'écran ; un délai de test plus long cache le défaut que l'utilisateur, lui, verra sur un téléphone lent.
- **Origine :** audit du 16/11 (`A-FAIRE` § 1).

### L69 — Un symptôme anodin se vérifie en lisant ce que le navigateur reçoit
- **Problème :** après la mise à jour de Next.js, les parcours voyaient « une demande en double » des lieux de la carte, et la PR disait « rien de visible ». En réalité, chaque réponse arrivait illisible (compressée, sans l'en-tête qui l'annonce) : la carte n'avait plus aucune bulle, et la « deuxième demande » n'était qu'un nouvel essai après l'échec.
- **Solution :** des traces temporaires dans une copie (création du cache, montage du composant, appel, erreur de lecture), puis la réponse elle-même : ses premiers octets (`1F 8B`, gzip) et ses en-têtes. Ensuite seulement, le code de Next.js comparé entre les deux versions, et un test qui lit la réponse comme le navigateur.
- **À retenir :** un comptage (« 2 demandes au lieu d'une ») décrit un symptôme, pas une cause. Avant de dire « rien de visible », regarder ce que l'utilisateur reçoit. Et un test qui appelle la route directement ne voit pas ce que le serveur change autour d'elle.
- **Origine :** #133, 17/11 (D098).

### L70 — Compter ce qu'une source apporte vraiment avant de la choisir
- **Problème :** on avait 126 photos en base, et l'on supposait que DATAtourisme en fournissait beaucoup ; or le CSV régional n'en contient aucune.
- **Solution :** étude chiffrée avant tout code : pour chaque lieu montré, chercher les candidats de chaque source (tags OSM, article Wikipédia, fiche Wikidata, export national DATAtourisme), puis compter ce qui reste après les règles (crédit lisible, droits valides, filtre). Résultat : 3 340 lieux sur 11 180 (30 %), 40 % près des gares ; Wikipédia et Wikidata apportent la plupart des photos, DATAtourisme complète (603).
- **À retenir :** une source « qui a des photos » ne dit pas combien de **nos** lieux en auront. On compte sur nos données, avec nos règles, puis on décide.
- **Origine :** étude des photos du 17/11 (D100).

### L71 — Une photo réutilisée vient avec son auteur, sa licence et ses dates
- **Problème :** une image libre n'est réutilisable qu'avec son crédit ; certaines photos DATAtourisme ont même une date de fin de droits (34 de nos fiches n'avaient que des photos expirées).
- **Solution :** ne garder une photo que si l'auteur et la licence se lisent **automatiquement** (Commons : `Artist`, `LicenseShortName` ; DATAtourisme : `credits`), et vérifier les dates de droits **à l'affichage**, avec la date du jour, pour qu'une photo expirée disparaisse même entre deux chargements.
- **À retenir :** sans crédit lisible, pas de photo. Un droit qui expire se vérifie au moment où l'on montre, pas seulement au moment où l'on charge.
- **Origine :** D100, FAQ et CGU de DATAtourisme.

### L72 — Demander la vignette à la source, et mesurer avant d'ajouter un optimiseur
- **Problème :** les originaux DATAtourisme pèsent environ 1,5 Mo (jusqu'à 4,3 Mo) : impossible sur un téléphone en 4G. L'optimiseur d'images de Next.js semblait la solution évidente.
- **Solution :** les deux sources savent réduire elles-mêmes : Commons (vignette à la largeur demandée, ≈ 31 Ko en 320 px) et Tourinsoft (`?width=800` : 3,4 Mo → 138 Ko). On garde seulement l'adresse de la vignette, en `<img>` simple. L'optimiseur attend des mesures : il ouvrirait une famille de failles (D098), chargerait le VPS et perdrait son cache à chaque Redeploy.
- **À retenir :** avant d'ajouter un outil, regarder ce que la source sait déjà faire, et mesurer le besoin.
- **Origine :** D101.

### L73 — Interroger une API publique poliment, lire un gros fichier sans le décompresser
- **Problème :** Wikimedia a répondu « trop de requêtes » (429) ; l'export national DATAtourisme fait 1,9 Go compressés (14,2 Go en clair) et son téléchargement s'est coupé à 312 Mo.
- **Solution :** une seconde entre deux appels, le délai `Retry-After` respecté, des requêtes groupées par 50 ; un nom de client explicite, sans donnée personnelle. Reprise du téléchargement (`curl -C -`) ; lecture **en continu** dans le zip, ligne par ligne, en ne gardant que nos fiches (4 passages d'environ 2,5 min).
- **À retenir :** une API gratuite reste partagée : on la ménage. Un fichier énorme se lit en flux, pas en mémoire.
- **Origine :** étude des photos du 17/11.

### L74 — Vérifier ce que fait un mécanisme existant avant de le réutiliser
- **Problème :** pour cacher les lieux « Croix » ou « Lieu de parachutage », le fichier `noms_exclus.csv` semblait tout prêt ; mais un nom exclu **n'est pas chargé en base**, ce qui contredit la règle « on ne supprime jamais un lieu » (D093).
- **Solution :** lire le code du mécanisme (`etl/src/sources/lieux.ts`) avant de proposer de s'en servir ; utiliser le masquage (`lieu.masque`).
- **À retenir :** un outil qui « fait presque la même chose » peut faire autre chose. On lit son code avant de le réutiliser.
- **Origine :** D101.

### L75 — Un paramètre se mesure sur le trajet qu'il sert
- **Problème :** Hardy mesurait ×1,17 entre le vol d'oiseau et la route chez lui ; le code utilisait 1,3.
- **Solution :** 22 trajets réels autour de Dijon, séparés par usage : commune → gare (médiane ×1,22) et gare → lieu à pied (médiane ×1,32). Les deux valeurs sont justes, chacune pour son trajet ; 1,3 est gardé pour l'usage principal (les lieux autour des gares), deux coefficients après la soutenance.
- **À retenir :** une seule mesure, même juste, ne vaut que pour son type de trajet. Mesurer par usage avant de changer une constante qui touche les données.
- **Origine :** D102.

### L76 — Une adresse construite à la main peut cesser de marcher : prendre celle que l'API renvoie
- **Problème :** la petite vignette Commons était déduite de la grande (`/800px-` → `/400px-`). Commons ne sert plus que des tailles standard (400 → 500 px, 800 → 960 px, sur `thumb.wikimedia.org`) : l'adresse construite répondait HTTP 400, et le code ne trouvait même pas le motif.
- **Solution :** une demande à l'API par taille, adresse gardée telle quelle ; test qui reproduit le cas avec une réponse réelle.
- **À retenir :** une convention d'adresse n'est pas un contrat. On demande à la source, et on vérifie un échantillon d'adresses en vrai après le premier chargement.
- **Origine :** #143, 17/11.

### L77 — Un gros téléchargement doit pouvoir reprendre
- **Problème :** l'export national (1,9 Go) a été coupé deux fois par le serveur ; les nouvelles tentatives recommençaient à zéro et échouaient pareil.
- **Solution :** reprendre là où le fichier s'est arrêté (en-tête `Range`), repartir du début seulement si le serveur ne sait pas reprendre, remplacer le fichier précédent seulement quand le nouveau est complet ; l'étape échoue sans rien remplacer en base.
- **À retenir :** au-delà de quelques centaines de Mo, la coupure n'est pas un accident, c'est un cas normal.
- **Origine :** #143, 17/11.

### L78 — « Je ne vois presque rien » : mesurer les données avant de chercher un bug
- **Problème :** sur l'iPhone, Hardy voyait presque aucune photo autour de lui et craignait un défaut de chargement.
- **Solution :** trois mesures séparées : la base du serveur d'essai (3 322 photos), le chargement en navigateur mobile simulé (41/41 à Dijon centre, aucune au-delà de 4 s), et la couverture à trois positions types (41/50 au centre, 4/29 et 7/36 en périphérie : parcs, squares, aires de jeux).
- **À retenir :** séparer « ça ne marche pas » de « il n'y a rien à montrer » avant de corriger ; la réponse change la décision (pas de bug, mais une question de sources).
- **Origine :** 18/11.

### L79 — Une date de test ne doit jamais pouvoir devenir « aujourd'hui »
- **Problème :** le 18/11, 12 tests des trains échouaient, sur `main` aussi. L'échantillon n'avait que deux jours de circulation, dont le 18/11 : ce jour-là, la date « hiver » des tests était aujourd'hui, et l'application cachait les trains déjà partis.
- **Solution :** prouver la cause d'abord (horloge avancée au 19/11 puis au 03/12 : tout passe), puis fixer « maintenant » dans tous les tests, au même instant pour le serveur et pour le navigateur, sans toucher au code de l'application.
- **À retenir :** un test qui lit l'horloge finit par tomber un jour précis, souvent le pire. Régler l'heure vue par les tests, et la régler partout où l'heure est lue (serveur **et** navigateur).
- **Origine :** #149, 18/11.

### L80 — Un fichier de configuration des tests peut casser l'image de production
- **Problème :** le 18/11, le Redeploy de la 0.4.0 a échoué pendant `next build` dans l'image Docker, alors que tous les tests passaient. La veille, `playwright.config.ts` s'était mis à importer un fichier de `tests/`.
- **Cause :** `.dockerignore` exclut `tests/` de l'image, mais pas `playwright.config.ts` ; et `next build` vérifie les types de tous les `*.config.ts` (tsconfig). Le fichier était là, pas ce qu'il importait. L'image n'avait pas été essayée : la PR ne touchait « que les tests ».
- **Solution :** exclure de l'image les configurations des tests (`**/playwright.config.ts`, `**/vitest*.config.ts`), puis reproduire l'échec en local (`docker build`) et faire un essai complet de l'image avant le second Redeploy. La production n'avait rien eu : l'ancienne version tournait toujours.
- **À retenir :** « ça ne touche que les tests » n'est pas une garantie pour l'image : tout ce qui est copié dans l'image et vérifié par le build compte. Construire l'image dans l'intégration continue.
- **Origine :** #152, 18/11.

### L81 — Mesurer sur l'appareil réel avant de corriger une lenteur vue dans les tests
- **Problème :** dans les parcours, toucher « Voir la sortie » pendant le démarrage de la carte mettait 3 à 7 s à ouvrir la fiche ; on s'apprêtait à retarder le démarrage de la carte.
- **Cause :** le navigateur de test (Chromium sans écran) n'a pas de carte graphique : il dessine la carte avec SwiftShader, au processeur. Sur l'iPhone, l'application réagit en ≈ 20 ms ; le reste du délai est le réseau.
- **Solution :** un chronomètre temporaire dans une copie d'essai seulement (toucher → changement de page → fiche peinte, avec le temps réseau lu dans `performance`), quelques touchers sur l'iPhone et l'ordinateur, puis la règle de décision fixée par Hardy à l'avance (sous 200 ms, rien ; 200 à 500 ms, une correction légère ; au-delà, une correction plus lourde à essayer).
- **À retenir :** séparer le temps de l'application du temps du réseau, et ne corriger qu'un chiffre mesuré là où l'utilisateur le vit. Fixer la règle de décision avant de mesurer évite de corriger au jugé.
- **Origine :** #156, D107, 18/11.

### L82 — Un repère posé à côté d'une valeur se lit comme cette valeur
- **Problème :** un badge « Aujourd'hui » placé, comme sur la maquette, à côté de la ligne d'horaires « 16 nov. – 31 mars » (ou « Lun. – sam. ») se lisait « aujourd'hui, c'est le 16 novembre », alors que la ligne était juste et le badge bien dynamique.
- **Cause :** l'œil associe une étiquette au texte le plus proche, pas à la règle qu'elle représente ; la maquette montrait le bon calcul avec une mauvaise lecture.
- **Solution :** dire la chose en entier en haut du bloc (« Aujourd'hui, ven. 20 nov. », puis les heures du jour, une plage par ligne) et ne garder qu'un fond léger sur la ligne correspondante.
- **À retenir :** un repère d'état (« aujourd'hui », « en cours », « recommandé ») ne doit pas pouvoir être pris pour une valeur ; l'essai sur le téléphone par quelqu'un qui n'a pas écrit le code le révèle en une minute.
- **Origine :** #160, D108, 20/11.

### L83 — Une fenêtre modale ouverte pendant une demande d'autorisation peut empêcher celle du téléphone
- **Problème :** sur l'iPhone (Safari et Chrome), « Utiliser ma position » menait directement à « Dans quelle ville êtes-vous ? », sans la fenêtre « Autoriser … à utiliser votre position ? ». Les parcours passaient : le navigateur de test accorde la position sans rien afficher.
- **Cause :** la seule différence avec la version qui marchait (#171) : la fenêtre de l'accueil (fenêtre modale Radix, qui garde et remet le focus) restait ouverte pendant la demande. Cause probable, pas prouvée sur Safari : ce maniement du focus fait disparaître la fenêtre du système comme un refus.
- **Solution :** même aspect, mais pas de fenêtre modale pendant la demande ; elle revient une fois la gare trouvée. Un parcours vérifie qu'aucune fenêtre modale n'est ouverte au moment de la demande.
- **À retenir :** pour un défaut que seul le téléphone montre, deux adresses côte à côte (la version qui marche, la version cassée) localisent la cause en un essai ; et une demande d'autorisation du système se fait écran « calme », sans fenêtre qui retient le focus.
- **Origine :** #172, D113, 24/11.

### L84 — Un test « d'abord » doit échouer pour la bonne raison
- **Problème :** le test « aucune fenêtre au moment de la demande » échouait bien sur l'ancien code, mais aussi après la correction.
- **Cause :** il cherchait `role="dialog"`, que porte aussi la page « Trajet », toujours présente et cachée ; il échouait donc pour une autre raison que le défaut.
- **Solution :** viser la fenêtre de l'accueil seule (`[role="dialog"][data-state="open"]`), puis revérifier qu'il échoue sur l'ancien code et passe sur le nouveau.
- **À retenir :** un test qui reproduit un défaut se vérifie dans les deux sens, et avec un sélecteur qui ne désigne que l'élément visé ; sinon son échec ne prouve rien.
- **Origine :** #172, 24/11.

### L85 — Deux écritures de l'adresse dans le même geste : la seconde efface la première
- **Problème :** pour ⇅, il fallait changer la gare de départ (`?gare=`) et la destination (`?recherche=&destination=`) d'un même toucher.
- **Cause :** chaque écriture part de l'adresse **lue au rendu** ; deux écritures dans le même geste partent de la même adresse, et la seconde remplace la première sans la moindre erreur : la nouvelle gare disparaît.
- **Solution :** une seule écriture par geste ; la destination est posée ensuite, quand la liste du nouveau départ est chargée (une réaction, au même endroit que les autres).
- **À retenir :** quand l'état vit dans l'adresse de la page, changer deux parties d'un coup se fait en une seule écriture, ou en deux étapes séparées ; jamais deux écritures indépendantes dans le même geste.
- **Origine :** #180, D117, 24/11.

### L86 — Une remise en ordre se prouve par des tests qui passent avant et après
- **Problème :** la page « Trajet » avait quatre états remis à zéro un par un et une vérification en allers-retours entre deux composants ; il fallait la remettre en ordre avant d'y ajouter ⇅, sans rien changer pour l'utilisateur.
- **Cause :** sans test du cas « changer de départ avec une destination choisie », rien n'aurait prouvé que la remise en ordre ne changeait rien : c'était justement la partie réécrite.
- **Solution :** écrire d'abord les parcours manquants, les faire passer **sur `main`** (ils décrivent l'ancien comportement), puis sur la branche remise en ordre ; logique sortie en réducteur et fonctions pures, testées par paires.
- **À retenir :** avant de réécrire, chercher le trou dans les tests de la partie réécrite, et faire passer les nouveaux tests sur l'ancien code d'abord ; « les tests passent » ne prouve rien si aucun ne regarde ce qu'on change.
- **Origine :** #179, 24/11.

### L87 — Un seuil d'interface se déduit d'un critère mesuré, pas au jugé
- **Problème :** il fallait choisir le zoom où les gares deviennent des icônes de train ; Claude avait proposé 12 dans l'étude d'impact.
- **Cause :** une valeur choisie « juste avant les bulles » ne dit rien de ce que voit l'utilisateur ; à 12, une seule gare restait visible.
- **Solution :** Hardy a donné un critère d'usage (« environ 15 gares visibles autour de Dijon ») ; la mesure (vraies données, écran d'iPhone, projection de la carte) donne 18 gares à 9,5, 13 à 10 : seuil 9,75, dans `parametres.json`, à ajuster sur l'iPhone.
- **À retenir :** demander le critère d'usage, puis le mesurer avant d'écrire la valeur ; une valeur proposée « au jugé » dans une étude doit être marquée comme telle.
- **Origine :** #182, D118, 24/11.

### L88 — Une feuille qui suit le doigt : pleine hauteur, un seul décalage animé
- **Problème :** la feuille d'Explorer suivait le doigt, mais le contenu manquait pendant la montée et elle sursautait au lâcher (essai de Hardy sur l'iPhone, 25/11).
- **Cause :** la feuille gardait la hauteur de sa position (`top`) et le doigt ajoutait un décalage : seule la demi-feuille était dessinée, et au lâcher deux animations se superposaient, dont une (`top`) remettait la liste en page à chaque image. L'étude d'impact disait aussi « pas de bibliothèque » sans avoir vu que `vaul` était déjà dans le projet, et qu'il montre la bonne technique.
- **Solution :** la feuille a toujours la hauteur de l'écran, et sa position n'est qu'un `transform` ; la durée et la courbe de `vaul` pour l'animation. Le sursaut au lâcher n'est pas encore résolu (#185).
- **À retenir :** pour un élément qui suit le doigt, n'animer que `transform` (ou `opacity`) sur un élément déjà à sa taille finale ; avant d'écarter une bibliothèque, chercher celles du projet qui font déjà la même chose, et lire leur technique.
- **Origine :** #185, D120, 25/11.

### L89 — Un défaut d'animation vu seulement sur l'iPhone se cherche en retirant, sur l'iPhone
- **Problème :** le départ de chaque animation de la feuille d'Explorer est brutal sur l'iPhone ; cinq corrections essayées l'une après l'autre (ordre de React, `touch-action`, durée, méthode de `vaul`, courbes) n'ont rien changé.
- **Cause :** chaque correction partait d'une hypothèse ; les mesures image par image de Chromium (sans carte graphique, animations faites ailleurs que là où on les lit) ne montrent pas ce que Safari affiche à l'écran.
- **Solution :** une version de diagnostic où l'on retire un suspect à la fois (la carte, la longue liste), choisie par l'adresse, comparée sur l'iPhone dans des onglets séparés.
- **À retenir :** après deux corrections sans effet, arrêter de corriger et isoler : retirer les gros suspects un par un sur l'appareil où le défaut se voit, puis mesurer le coupable avant d'écrire la vraie correction.
- **Origine :** #185, D120, 25/11.

### L90 — Une classe de couleur sans jeton ne fait rien, sans aucune erreur
- **Problème :** la pastille jaune du temps de train des rangées de l'onglet Lieux n'avait pas de fond, alors que le code lui donnait `bg-accent`.
- **Cause :** avec Tailwind 4, une classe de couleur n'existe que si son jeton est déclaré dans `@theme` ; le projet n'y déclare que des jetons de rôle (`--color-pastille-train-bg`…), pas `accent`. Une classe inconnue est ignorée en silence : ni les types, ni le lint, ni les tests ne la voient.
- **Solution :** un jeton de rôle `--pastille-train-bg` (valeur `var(--accent)`) et sa classe `bg-pastille-train-bg`, vus sur une capture.
- **À retenir :** après chaque nouvelle classe de couleur, regarder l'écran (ou le CSS construit) ; une classe qui ne correspond à aucun jeton ne casse rien, elle ne fait simplement rien.
- **Origine :** #189, D121, 25/11.

### L91 — Une animation qui saute sur une longue page : compter les éléments avant d'optimiser le dessin
- **Problème :** la feuille d'Explorer partait d'un coup sur l'iPhone, puis Safari fermait la page ; une journée d'essais sur l'animation (ordre de React, `touch-action`, durées, courbes, variable non héritée, cartes hors de l'écran sautées) n'a rien réglé, et le dernier essai faisait planter Safari.
- **Cause :** la feuille portait 101 destinations et 50 lieux, soit 7 894 éléments, que le téléphone recalculait à chaque mouvement.
- **Solution :** montrer 10 destinations, puis « Voir plus » (2 808 éléments) : fluide sur l'iPhone, en quelques lignes.
- **À retenir :** devant une animation lente, compter d'abord ce qu'elle déplace (`document.querySelectorAll('*').length`) et essayer la même page avec dix fois moins de contenu ; si c'est fluide, montrer moins (ou ne fabriquer que ce qui est visible) au lieu d'optimiser le dessin. Une astuce de rendu récente peut faire plus de mal sur Safari que le défaut qu'elle corrige.
- **Origine :** #190, D122, 25/11.

### L92 — Recaler une branche à plusieurs commits : fusionner `main` plutôt que la rejouer
- **Problème :** après la fusion d'une PR voisine, le rebase de #185 s'arrêtait au premier de ses commits, puis s'arrêterait à chaque commit suivant, sur les mêmes documents (`06`, `DECISIONS`, `CHANGELOG`).
- **Cause :** un rebase rejoue les commits un par un ; chaque commit qui touche une ligne en conflit redemande la résolution.
- **Solution :** `git rebase --abort`, puis `git merge origin/main` dans la branche : une seule résolution, pas de poussée forcée ; la PR est fusionnée en un seul commit (*Squash and merge*), l'historique de `main` reste propre.
- **À retenir :** pour une branche de PR fusionnée par « squash », fusionner `main` dedans est plus simple qu'un rebase dès qu'elle a plusieurs commits ; le rebase garde son intérêt pour une branche partie d'une autre (`--onto`), qui ne doit pas emporter les commits de la première.
- **Origine :** #185, #188, 25/11.

### Chiffres pour le jury (mesurés le 16/11, base locale, départ de Dijon, 101 gares de destination)
| Mesure | Avant | Après | Gain |
|---|---|---|---|
| Requête des lieux de la carte, côté serveur (10 appels, médiane) | 489 ms | 50 ms | ≈ 10 fois plus rapide |
| Lieux reçus, navigateur sans ralentissement (5 chargements, médiane) | 3,98 s | 1,11 s | − 72 % |
| Lieux reçus, téléphone lent simulé, processeur ×4 + 4G (5 chargements, médiane) | 10,3 s | 4,6 s | − 55 % |

*Navigateur qui imite un iPhone 13, chargements à froid. Ce ne sont pas des mesures sur un vrai téléphone. La liste des destinations, elle, arrive au même moment avant et après (0,7–0,8 s et 3,0 s) : le gain vient bien de la carte.*

- *Pourquoi la carte était-elle lente ?* Deux causes mesurées : la base compilait la requête au lieu de l'exécuter (L63), et l'application attendait toute la carte avant de demander les lieux (L64).
- *Comment savez-vous que c'est mieux ?* Les deux versions mesurées côte à côte, 5 fois, médiane (L65) ; deux tests écrits avant la correction, qui échouaient avant et passent après.

## Dossier CO₂ pour la soutenance (relevé du 06/11/2026)

Lecture de pages, pas un avis juridique. À relire avant la soutenance : ces pages peuvent changer.

### Ce qu'on affiche et pourquoi
- **Calcul :** distance × facteur par personne, en estimation. Pour 100 km : **voiture thermique moyenne (diesel), une personne à bord 14,2 kg** ; TER 2,77 kg. [Impact CO2, transport](https://impactco2.fr/outils/transport) · [TER](https://impactco2.fr/outils/transport/ter).
- **Honnêteté :** à quatre en voiture, 3,6 kg par personne, contre 2,8 kg en TER. L'application montre aussi la voiture partagée (D011).
- **Licence :** « réutilisation non commerciale et pédagogique », en citant l'ADEME : [mentions légales](https://impactco2.fr/mentions-legales), mises à jour le 29/05/2024. Convient à un projet d'école gratuit ; à revoir pour un usage commercial (`A-FAIRE`).

### Ce que font les autres
| Application | Train | Voiture, par personne | Remplissage | Source |
|---|---|---|---|---|
| Wagoo (Impact CO2) | TER 27,7 · TGV 2,93 | 142 | 1 personne | ADEME |
| [SNCF, méthode 2024](https://www.sncf-voyageurs.com/medias-publics/2025-01/sncf_voyageurs_methodologiegenerale-infoges_2024.pdf), parcours TER, usage seul | TER 19,4 | 119 | 1,6 personne | Base Empreinte 2018 |
| Même document, longue distance, avec fabrication et maintenance | TER 24,4 · TGV 2,9 | 108 | 2,2 personnes | SNCF, Base Empreinte, Carbone 4 |
| [SNCF Connect](https://www.sncf-connect.com/train/comparateurco2), page non datée | TER 30,4 · TGV 3,5 | 108 | 2,2 personnes | SNCF |
| [Google](https://support.google.com/travel/answer/13571996?hl=fr) | 19 | 148 | non précisé | Agence internationale de l'énergie |
| [Trainline](https://thetrainline.com/terms/sustainability-faqs) | 35,1 (Royaume-Uni) | 116 | 1,5 personne | Gouvernement britannique |

Valeurs en g CO₂e/km.

**Dijon → Beaune, aller simple, affiché par des sites :** [Mappy](https://fr.mappy.com/itineraire/21000-dijon/21200-beaune) : train 0 kg, voiture 5 kg ou 10 à 11 kg selon le tableau · [KelBillet](https://kelbillet.com/itineraire/dijon-beaune-v29955-31533.html) : voiture moyenne 8 à 9 kg · [Virail](https://www.virail.com/train-dijon-beaune) : train 2,38 kg, et 0 kg ailleurs sur la page. Wagoo : 1,2 kg en TER, 6,1 kg en voiture, sur 43,2 km.

### Questions probables
- **« Pourquoi pas la Base Carbone ? »** Étudiée (V23.6, [Licence Ouverte 2.0](https://www.data.gouv.fr/datasets/65bd0b310a81ca31f396a59a)). TER (43255, 27,7 g) et TGV (43256, 2,93 g) y sont identiques aux nôtres. Pour la voiture, elle donne 256 g par véhicule (43791) ou 160 g par passager à 1,6 personne (43809). On a gardé le calculateur public, vérifiable et moins favorable au train.
- **« Pourquoi 142 et pas 256 ? »** Ce ne sont pas les mêmes voitures : diesel moyen dans un modèle de 2025 d'un côté, moyenne du parc de l'autre. **Ne pas aller plus loin :** l'écart n'est pas entièrement expliqué, la note de méthode d'Impact CO2 n'a pas pu être lue.
- **« Pourquoi une personne seule, alors que la SNCF en compte 1,6 ou 2,2 ? »** C'est le cas par défaut d'Impact CO2, et l'application montre la voiture partagée. L'écart avec la SNCF vient surtout de là.
- **« Même méthode que la SNCF ? »** Même principe, pas les mêmes facteurs.
- **« Votre distance est-elle exacte ? »** C'est une estimation : vol d'oiseau × coefficient, soit 43,2 km pour Dijon → Beaune, contre 36 à 37 km en train selon Trainline et Rome2Rio, et 41,8 km par la route selon Rome2Rio. Le train y est un peu surestimé.

### Encore à confirmer
- **97 Mt et 69 % :** affichés le 07/11, lus dans le communiqué de l'ADEME, dont Hardy a copié le texte : ce site refuse la lecture automatique. **Question probable :** la page du ministère écrit « soit 11 % » juste après les 97 Mt. Le communiqué rapporte ces 11 % aux 46 Mt émises sur le territoire (`equipe/pitch.md`). Nous n'affichons pas ces 11 %.
- **Non vu :** les applications mobiles, et les pages Omio, Kombo, EcoPassenger, SNCF Voyageurs et le trajet sur SNCF Connect, inaccessibles. Aucune méthode trouvée pour Citymapper.
- **Licence de `contours` (IGN) :** non confirmée. C'est pourquoi l'écran dit « données publiques », et pas « données ouvertes ».

### L93 — Regarder les cas réels avant d'afficher des données venues d'ailleurs
- **Problème :** les contrôles des textes Wikipédia (même fiche Wikidata, pas d'homonymie, pas l'article de la commune) passaient, mais un « Puits de mine » recevait le texte de sa commune.
- **Cause :** son lien OSM visait une section de l'article de la commune (`Bethoncourt#Les_mines_de_fer`), et sa fiche Wikidata était, à tort, celle de la commune : les deux sources se trompaient ensemble.
- **Solution :** relire les cas particuliers des vraies données (liens avec `#`) avant d'afficher ; contrôle « lien vers une section » ajouté, test d'abord.
- **À retenir :** des contrôles qui croisent deux sources ne protègent pas d'une erreur commune aux deux ; un échantillon au hasard ne suffit pas, il faut aussi chercher les formes inhabituelles.
- **Origine :** #200, 26/11.

### L94 — Compter dans la bonne colonne avant de conclure
- **Problème :** « 4 lieux retirés à la main » annoncé à Hardy ; il n'y en avait qu'un.
- **Cause :** recherche de `;retirer;` dans tout le fichier CSV : le mot est aussi une valeur de la colonne « catégorie secondaire ».
- **Solution :** lire les lignes trouvées, colonne par colonne, avant de donner un chiffre.
- **À retenir :** un chiffre tiré d'un `grep` sur un CSV compte un mot, pas une colonne ; vérifier sur les lignes elles-mêmes (règle « chiffres mesurés seulement »).
- **Origine :** #203, 26/11.

---

### L95 — L'ordre d'une liste se lit dans son tri, pas dans un comptage en base
- **Problème :** dans le brouillon de la démo, « avec le filtre Enfants, Chalon, Auxerre et Mâcon passent devant » ; faux, Hardy l'a vu.
- **Cause :** déduit d'un comptage des lieux « enfants » par destination en base, sans lire le code qui trie : le filtre cache les destinations sans lieu de cette envie, met à la fin celles qui en ont moins de 3, puis trie par temps de train.
- **Solution :** lire la fonction de tri (`regrouper.ts`) avant de dire ce que l'écran montrera.
- **À retenir :** ce que l'écran affiche se vérifie dans le code qui l'ordonne, ou sur l'écran lui-même ; un comptage en base ne dit rien de l'ordre.
- **Origine :** #215, 27/11.

### L96 — Reprendre depuis l'état publié, pas depuis la copie locale
- **Problème :** à la reprise du 28/11, le résumé et le plan proposés (profil « démo » d'E16) dataient de midi la veille ; le soir, ce plan avait été reporté et un scénario de démo écrit. Hardy l'a vu : « tu ne te rappelles pas de tout ».
- **Cause :** `CLAUDE.md` lu dans la copie de travail, restée sur un `main` en retard de deux fusions (#214, #215) ; la dernière sauvegarde (#216) attendait encore la fusion : la consigne « `git pull` d'abord » était écrite… dans cette sauvegarde.
- **Solution :** `git fetch`, comparer `main` à `origin/main`, lister les PR ouvertes et lire § 9 dans la plus récente sauvegarde, puis résumer.
- **À retenir :** quand chaque sauvegarde passe par une PR fusionnée plus tard, l'état vrai n'est pas forcément sur le disque ; on le cherche là où il est publié avant de parler.
- **Origine :** reprise du 28/11.

### L97 — Un classement fait de deux sources de détail différent penche vers la plus détaillée
- **Problème :** la liste des lieux les plus visités de la région mêlait les 5 premiers sites par catégorie pour toute la région et tous les sites d'un seul département ; le sous-titre « les plus visités de la région » allait être lu par le jury.
- **Cause :** chaque chiffre était juste, mais la Côte-d'Or entrait jusqu'à 16 806 visiteurs, les autres départements seulement au-dessus de 82 140 : un musée de Beaune y figurait, aucun site du Doubs ou du Jura hors des Top 5.
- **Solution :** dire d'où vient la liste dans le texte affiché (sous-titre exact, ⓘ qui ouvre les deux documents) ; n'utiliser que l'ordre, en citant la source, puisque aucun document ne donne de licence.
- **À retenir :** avant d'afficher un classement, comparer le seuil d'entrée de chaque source ; s'ils diffèrent, le texte doit le dire.
- **Origine :** liste des « incontournables », 29/11 (D129).

### L98 — Un défaut d'écran se constate sur l'écran, pas dans sa configuration
- **Problème :** le 27/11, deux lignes de l'écran Sources (« API SNCF temps réel », « Lignes par région ») ont été notées comme à corriger devant le jury.
- **Cause :** elles avaient été lues dans `config/sources.json`, où elles existent pour plus tard, marquées `affichee: false` : l'écran ne les montre pas.
- **Solution :** vérifier ce que reçoit vraiment l'utilisateur (la route `/api/sources` du site en ligne : 30 sources, aucune des deux) avant de signaler.
- **À retenir :** un fichier de configuration dit ce qui peut s'afficher, l'écran dit ce qui s'affiche ; un défaut se prouve là où l'utilisateur le verrait.
- **Origine :** écran Sources, 29/11.

### L99 — Se servir de la position sans jamais la transmettre (question probable du jury)
- **Problème :** la page « Y aller » doit montrer « Vous → 12 min à pied → Château de Pouilly », et son lien se partage ; or la règle 5 interdit d'enregistrer ou d'envoyer la position de l'utilisateur.
- **Cause :** l'habitude est de mettre tout l'état d'une page dans son adresse (pratique pour partager) ; la position y serait alors écrite, puis copiée, envoyée, gardée dans l'historique.
- **Solution :** l'adresse ne contient que des choses publiques (gares, lieu, date, train). La position reste **en mémoire dans le téléphone, le temps de la visite** : la page la relit pour calculer la distance, sur le téléphone lui-même, sans appel au serveur. « Itinéraire à pied » ouvre Plans ou Google Maps en mode à pied **sans donner de point de départ** : c'est le téléphone qui sait où il est. Un lien partagé ne transmet donc rien : la personne qui le reçoit voit le lieu, et l'itinéraire part de chez elle.
- **À dire au jury :** « La position ne quitte jamais le téléphone : ni la base, ni les journaux, ni les liens partagés. On s'en sert sur place, puis elle disparaît. Les tests le vérifient : l'adresse copiée par Partager ne contient ni latitude ni longitude. »
- **À retenir :** séparer ce qui se partage (l'adresse) de ce qui est personnel (la mémoire de l'app) ; un calcul qui peut se faire sur le téléphone n'a pas besoin d'envoyer la donnée.
- **Origine :** page « Y aller » à pied, 30/11 (D132, règle 5, D058).

### L100 — Une mesure faite sur des données d'exemple incomplètes peut cacher un défaut réel
- **Problème :** l'onglet Lieux ne « sautait » pas au chargement dans les tests (0,001), mais sautait sur le téléphone avec les vraies données (0,334).
- **Cause :** l'échantillon de test n'a aucun « incontournable » ; le bloc qui arrivait en retard et poussait tout vers le bas n'existait donc pas dans la mesure.
- **Solution :** mesurer aussi sur les vraies données (en injectant deux incontournables dans le parcours), puis réserver la place de tout ce qui peut arriver : un squelette complet, remplacé d'un bloc.
- **À retenir :** un chiffre mesuré ne vaut que pour les données sur lesquelles on l'a mesuré ; avant de conclure « aucun défaut », vérifier que l'échantillon contient bien le cas qui pourrait le provoquer.
- **Origine :** chargement sans saut (Y3), #230, 30/11.

### L101 — Un chiffre de présentation se remesure après chaque changement de données
- **Problème :** les chiffres du pitch, vérifiés le 19/11, étaient faux le 01/12 : 4 367 liaisons devenues 4 338, 11 180 lieux devenus 10 597, des sources citées jamais chargées.
- **Cause :** entre-temps, nouveaux horaires (30/11), doublons fusionnés et lieux masqués ; une diapo ne se met pas à jour toute seule.
- **Solution :** remesurer chaque chiffre à sa source juste avant la présentation (requête, GitHub, fichier), avec sa date ; arrondir vers le bas les chiffres d'accroche (« plus de 250 ») pour qu'ils restent vrais après le prochain import.
- **À retenir :** un chiffre affiché a une date de mesure ; s'il vient de données qui changent, soit on le recalcule à l'affichage, soit on l'arrondit prudemment et on le remesure avant chaque usage.
- **Origine :** vérification du pitch, 01/12.

---


## Historique

| Date | Version | Modification |
|---|---|---|
| 01/11/2026 | 1.0 | Création : L01 → L13 |
| 01/11/2026 | 1.1 | L14 → L21 (E05 : résultat à zéro, règles d'usage d'Overpass, doublons de diffuseurs, règles dans un tableau, fichier brut gardé, table d'une information, identifiant stable, plan de secours écarté) |
| 02/11/2026 | 1.2 | L22 → L24 (donnée brute triée et complétée, règle simulée avant ajout, but de sortie et service utile) |
| 02/11/2026 | 1.3 | L25, L26 (regroupement de proche en proche, décisions humaines versionnées) |
| 02/11/2026 | 1.4 | L27, L28 (catalogue national filtré par territoire, lien de téléchargement stable) |
| 03/11/2026 | 1.5 | L29 → L31 (journaux du framework, seuil mesuré avant d'être choisi, test qui doit pouvoir échouer) |
| 03/11/2026 | 1.6 | L32 → L35 (identifiant public, API réelle appelée avant de coder, panne d'un service externe testée, un seul calcul pour deux écrans) |
| 03/11/2026 | 1.7 | L36, L37 (liste pensée depuis le moment du voyageur, périmètre de chaque chiffre) |
| 05/11/2026 | 1.8 | L38, L39 (tester depuis une position ordinaire, action sans réaction visible) |
| 05/11/2026 | 1.9 | L40 → L43 (règle simulée sur toutes les données, chiffre mesuré, écran vraiment dessiné, donnée liée à l'heure) |
| 05/11/2026 | 1.10 | L44 → L46 (serveur en marche, sortie du hors-ligne, cache par défaut) |
| 06/11/2026 | 1.11 | L47 → L52 et dossier CO₂ (licence lue à la source, portée d'une page, périmètre d'un chiffre, chiffre vérifiable, marché d'abord, conseil vérifié point par point) |
| 07/11/2026 | 1.12 | L53 (contrôle à zéro et témoin) |
| 11/11/2026 | 1.13 | L54, L55 (exemple inventé qui fuit, test instable lancé sans son changement) |
| 14/11/2026 | 1.14 | L56 → L62 et questions du jury sur la carte (périmètre qui cache, saturation, cacher n'est pas supprimer, signe d'intérêt, poids du code, filtre visible, réglages sur le téléphone) |
| 16/11/2026 | 1.15 | L63 → L65 et chiffres de la performance de la carte (plan d'exécution et JIT, précaution devenue frein, mesure comparée) |
| 17/11/2026 | 1.16 | L66 → L68 (failles lues à la source, commit après fusion, test lent reproduit en ralentissant le processeur) |
| 17/11/2026 | 1.17 | L69 (symptôme anodin, lire ce que le navigateur reçoit) |
| 17/11/2026 | 1.18 | L70 → L75 (couverture d'une source, crédit et droits des photos, vignette à la source, API publique et gros fichier, mécanisme existant, paramètre mesuré par usage) |
| 18/11/2026 | 1.19 | L76 → L78 (adresse renvoyée par l'API, téléchargement qui reprend, mesurer les données avant de chercher un bug) |
| 18/11/2026 | 1.20 | L79 (une date de test ne doit jamais pouvoir devenir « aujourd'hui ») |
| 18/11/2026 | 1.21 | L80 (une configuration des tests peut casser l'image), L81 (mesurer sur l'appareil réel avant de corriger une lenteur) |
| 20/11/2026 | 1.22 | L82 (un repère posé à côté d'une valeur se lit comme cette valeur) |
| 24/11/2026 | 1.23 | L83 (une fenêtre modale pendant une demande d'autorisation), L84 (un test « d'abord » doit échouer pour la bonne raison) |
| 24/11/2026 | 1.24 | L85 (deux écritures de l'adresse dans le même geste), L86 (une remise en ordre se prouve par des tests avant et après) |
| 24/11/2026 | 1.25 | L87 (un seuil d'interface se déduit d'un critère mesuré) |
| 25/11/2026 | 1.26 | L88 (une feuille qui suit le doigt), L89 (un défaut vu seulement sur l'iPhone se cherche en retirant), L90 (une classe de couleur sans jeton ne fait rien) |
| 25/11/2026 | 1.27 | L91 (une animation qui saute sur une longue page : compter les éléments), L92 (recaler une branche à plusieurs commits par une fusion de `main`) |
| 26/11/2026 | 1.28 | L93 (regarder les cas réels avant d'afficher des données venues d'ailleurs), L94 (compter dans la bonne colonne) |
| 27/11/2026 | 1.29 | L95 (l'ordre d'une liste se lit dans son tri) |
| 28/11/2026 | 1.30 | L96 (reprendre depuis l'état publié, pas depuis la copie locale) |
| 29/11/2026 | 1.31 | L97 (un classement fait de deux sources de détail différent) |
| 30/11/2026 | 1.32 | L98 (un défaut d'écran se constate sur l'écran) |
| 30/11/2026 | 1.33 | L99 (se servir de la position sans jamais la transmettre) |
| 01/12/2026 | 1.34 | L100 (une mesure sur des données d'exemple incomplètes peut cacher un défaut) |
