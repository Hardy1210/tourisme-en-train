# Études d'architecture

> **Version** 1.1 · **Date** 01/12/2026
> **Dépend de :** `DECISIONS.md`, `01-architecture.md`
> **Utilisé par :** les PR qui réalisent une étude, `A-FAIRE.md`, la préparation de la soutenance
> **Rôle :** garder **tout le détail** d'une solution trouvée à un problème : l'audit, les chiffres mesurés, les options pesées, la décision de Hardy, l'architecture retenue, les tests prévus et les risques. Rien ne se perd entre la décision et le code, même si le code vient des semaines plus tard (D133).

---

## Quand écrire une étude

- Un problème demande de **comparer plusieurs solutions** avant de coder (audit, étude d'impact, choix d'architecture).
- La décision est prise mais **réalisée plus tard** (après la soutenance, à la prochaine étape).
- Un document de référence (`03`, `05`, `06`…) ne garderait que le résultat, et on perdrait le pourquoi et les chiffres.

Une étude ne remplace rien : `DECISIONS.md` garde une entrée **courte** qui renvoie vers l'étude ; les documents de référence décrivent ce qui est vrai **une fois le code fusionné**. Une étude n'est pas réécrite après coup : on ajoute « Réalisé le … (PR #…) » ou « Modifié après coup » avec le lien de la décision.

## Nom et forme

- Un fichier par sujet, en `kebab-case`, au nom du problème : `perimetre-gares.md`.
- En-tête obligatoire (version, date, **statut**, « Dépend de », « Utilisé par », date et conditions des mesures), historique à la fin.
- **Statuts :** `étude` (aucune décision) · `décidé, à réaliser` (avec quand) · `réalisé` (avec les PR) · `abandonné` (avec la raison).
- Plan conseillé :
  0. En bref
  1. L'audit (chiffres mesurés, ce qui ne l'est pas est dit)
  2. Les défauts ou le besoin (cause dans le code ou les données)
  3. Options étudiées (avantages, risques, choix)
  4. Décision de Hardy (ses mots)
  5. Questions posées et réponses
  6. Architecture de la solution (fichiers, règles, portes sœurs, tests, documents)
  7. Risques et points ouverts
  8. Refaire les mesures (requêtes)

## Sommaire

| Étude | Statut | Décision | Réalisation |
|---|---|---|---|
| [`perimetre-gares.md`](perimetre-gares.md) — gare desservie, gare de la région la plus proche | décidé, à réaliser après la soutenance | D134 | 2 PR (B puis A) |
| [`temps-reel-sncf.md`](temps-reel-sncf.md) — retards et suppressions des trains en temps réel (F18) | étude, à réaliser après la soutenance (version à choisir) | D135 | 1 PR (version complète ≈ 10–14 h, réduite ≈ 6–8 h) |

*`docs/audits/` garde l'audit du 13/11 (`carte-lieux-accessibilite.md`), écrit avant ce dossier.*

---

## Historique

| Date | Version | Modification |
|---|---|---|
| 01/12/2026 | 1.0 | Création du dossier (D133), première étude : périmètre des gares (D134) |
| 01/12/2026 | 1.1 | Étude du temps réel SNCF (D135) |
