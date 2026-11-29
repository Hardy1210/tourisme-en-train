// « Les incontournables » (D129, docs/04-traitement-donnees.md § 4.6 quinquies) : lecture de
// `regles/incontournables.csv`, vérification de chaque ligne contre les fiches de la base, puis
// remplacement complet de `lieu_incontournable`. Les fiches des lieux ne sont jamais touchées.
import { fileURLToPath } from 'node:url';
import { sources } from '@tourisme/commun';
import type pg from 'pg';
import { z } from 'zod';
import { lireCsv } from './base';

export const FICHIER_INCONTOURNABLES = new URL('../regles/incontournables.csv', import.meta.url);

const CODES_SOURCES = new Set(sources.sources.map((s) => s.code));

const schemaLigne = z.object({
  rang: z.coerce.number().int().min(1, 'Le rang commence à 1.'),
  cle: z.string().trim().min(1, 'Clé de la fiche manquante.'),
  nom: z.string().trim(),
  source: z
    .string()
    .trim()
    .refine((code) => CODES_SOURCES.has(code), 'Source inconnue de config/sources.json.'),
});

export type LigneIncontournable = { rang: number; cle: string; nom: string };

/** Les lignes du fichier ; une ligne illisible est une erreur, jamais ignorée (elle changerait la liste). */
export async function lireIncontournables(
  chemin = fileURLToPath(FICHIER_INCONTOURNABLES),
): Promise<LigneIncontournable[]> {
  const { lignes, bilan } = lireCsv(chemin, schemaLigne, { delimiteur: ';', commentaire: '#' });
  const resultat: LigneIncontournable[] = [];
  for await (const l of lignes) resultat.push({ rang: l.rang, cle: l.cle, nom: l.nom });
  if (bilan.rejets.length > 0) {
    const detail = bilan.rejets.map((r) => `ligne ${r.ligne} : ${r.raison}`).join(' ; ');
    throw new Error(`Lignes illisibles dans regles/incontournables.csv : ${detail}`);
  }
  return resultat;
}

/** Ce que la base sait d'une fiche citée dans la liste. */
export type FicheConnue = {
  id: number;
  /** Fusionnée dans une autre fiche, cachée, partie d'un site ou fiche de ville : jamais montrée. */
  cachee: boolean;
  aPiedDUneGare: boolean;
};

export type BilanIncontournables = {
  aCharger: { lieuId: number; rang: number }[];
  /** Bloquantes : rien n'est chargé tant qu'il en reste une. */
  erreurs: string[];
  /** Lieux gardés dans la liste, mais qui n'apparaîtront pas : aucune gare à pied. */
  sansGare: string[];
};

/** Vérifie la liste contre la base (fonction pure). */
export function verifierIncontournables(
  lignes: readonly LigneIncontournable[],
  fiches: ReadonlyMap<string, FicheConnue>,
): BilanIncontournables {
  const bilan: BilanIncontournables = { aCharger: [], erreurs: [], sansGare: [] };
  const rangsVus = new Set<number>();
  const clesVues = new Set<string>();
  for (const { rang, cle, nom } of [...lignes].sort((a, b) => a.rang - b.rang)) {
    const nomLu = `rang ${rang} (${nom || cle})`;
    if (rangsVus.has(rang)) bilan.erreurs.push(`${nomLu} : rang déjà utilisé.`);
    if (clesVues.has(cle)) bilan.erreurs.push(`${nomLu} : fiche déjà dans la liste.`);
    rangsVus.add(rang);
    clesVues.add(cle);
    const fiche = fiches.get(cle);
    if (fiche === undefined) {
      bilan.erreurs.push(`${nomLu} : fiche introuvable (${cle}).`);
      continue;
    }
    if (fiche.cachee) {
      bilan.erreurs.push(
        `${nomLu} : fiche fusionnée ou cachée, mettre la clé de la fiche gardée (${cle}).`,
      );
      continue;
    }
    if (!fiche.aPiedDUneGare) bilan.sansGare.push(nomLu);
    bilan.aCharger.push({ lieuId: fiche.id, rang });
  }
  if (bilan.erreurs.length > 0) bilan.aCharger = [];
  return bilan;
}

/** Les fiches citées, lues dans la base. */
export async function lireFichesCitees(
  client: pg.PoolClient,
  cles: readonly string[],
): Promise<Map<string, FicheConnue>> {
  const { rows } = await client.query<{
    id: string;
    cle: string;
    cachee: boolean;
    a_pied: boolean;
  }>(
    `SELECT l.id, l.cle,
            (l.doublon_de IS NOT NULL OR l.site_de IS NOT NULL OR l.masque OR l.fiche_ville) AS cachee,
            EXISTS (SELECT 1 FROM lieu_gare lg WHERE lg.lieu_id = l.id) AS a_pied
     FROM lieu l WHERE l.cle = ANY($1::text[])`,
    [cles],
  );
  return new Map(
    rows.map((r) => [r.cle, { id: Number(r.id), cachee: r.cachee, aPiedDUneGare: r.a_pied }]),
  );
}

/** Remplace toute la table par la liste vérifiée ; renvoie le nombre de lignes chargées. */
export async function remplacerIncontournables(
  client: pg.PoolClient,
  aCharger: BilanIncontournables['aCharger'],
): Promise<number> {
  await client.query('DELETE FROM lieu_incontournable');
  if (aCharger.length === 0) return 0;
  const { rowCount } = await client.query(
    `INSERT INTO lieu_incontournable (lieu_id, rang)
     SELECT * FROM unnest($1::bigint[], $2::smallint[])`,
    [aCharger.map((l) => l.lieuId), aCharger.map((l) => l.rang)],
  );
  return rowCount ?? 0;
}
