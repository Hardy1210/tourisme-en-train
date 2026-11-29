import 'server-only';
import { sql } from 'drizzle-orm';
import { z } from 'zod';

import { db } from '@/lib/db/client';

import { lieuxDesGaresAtteintes, type FiltresAccessibles } from './requetes-accessibles';
import { colonnesPhoto, jointurePhoto } from './requetes-photo';
import { schemaLigneLieuResume } from './resume';

const schemaLigneIncontournable = schemaLigneLieuResume.extend({
  rang: z.number().int(),
  gare_uic: z.string(),
  gare_nom: z.string(),
  duree_train_min: z.number().int(),
});

/**
 * « Les incontournables » (D129) : les lieux de `lieu_incontournable` parmi ceux de l'onglet Lieux, avec les
 * mêmes filtres et les mêmes exclusions que les rangées (`lieuxDesGaresAtteintes`). Un lieu à pied de deux
 * gares n'y est qu'une fois, avec la plus rapide (train + marche) ; l'ordre est celui de la liste.
 */
export async function incontournablesAtteints(
  options: FiltresAccessibles & {
    max: number;
    /** Date du jour (Paris) : une photo se montre si ses droits sont en cours (D100). */
    datePhoto: string;
  },
): Promise<z.infer<typeof schemaLigneIncontournable>[]> {
  const { rows } = await db.execute(sql`
    WITH candidats AS (
      SELECT lg.lieu_id, lg.distance_m, lg.duree_marche_min, ld.duree_min AS duree_train_min,
             g.uic AS gare_uic, g.nom AS gare_nom
      ${lieuxDesGaresAtteintes(options)}
    ),
    un_par_lieu AS (
      SELECT DISTINCT ON (c.lieu_id) c.*
      FROM candidats c JOIN lieu_incontournable li ON li.lieu_id = c.lieu_id
      ORDER BY c.lieu_id, c.duree_train_min + c.duree_marche_min, c.gare_nom, c.gare_uic
    )
    SELECT li.rang, l.cle, l.nom, l.categorie, l.sous_categorie, l.qualite_tourisme, l.source,
           ${colonnesPhoto}, ST_Y(l.geom::geometry) AS lat, ST_X(l.geom::geometry) AS lon,
           u.distance_m, u.duree_marche_min, u.gare_uic, u.gare_nom, u.duree_train_min
    FROM un_par_lieu u
    JOIN lieu_incontournable li ON li.lieu_id = u.lieu_id
    JOIN lieu l ON l.id = u.lieu_id
    ${jointurePhoto(options.datePhoto)}
    ORDER BY li.rang
    LIMIT ${options.max}`);
  return z.array(schemaLigneIncontournable).parse(rows);
}
