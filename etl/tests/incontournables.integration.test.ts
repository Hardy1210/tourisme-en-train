// « Les incontournables » (D129) sur la base de test : lecture des fiches citées, remplacement complet de
// `lieu_incontournable`, et règles que la base garantit seule (rang positif et unique, lieu supprimé →
// rang supprimé). Chaque test travaille dans une transaction annulée ; les lieux créés ici sont des
// données d'exemple qui ne survivent pas au test.
import type pg from 'pg';
import { afterAll, describe, expect, it } from 'vitest';
import { lireFichesCitees, remplacerIncontournables } from '../src/chargement/incontournables';
import { creerPool, enTransaction } from '../src/db';

function urlTestEtl(): string {
  if (!process.env.BDD_URL_ETL) throw new Error('BDD_URL_ETL manquante (voir .env.example).');
  const adresse = new URL(process.env.BDD_URL_ETL);
  adresse.pathname = `${adresse.pathname}_test`;
  return adresse.toString();
}

const pool = creerPool(urlTestEtl());
afterAll(() => pool.end());
class Annulation extends Error {}

async function dansTransaction(travail: (client: pg.PoolClient) => Promise<void>): Promise<void> {
  await expect(
    enTransaction(pool, async (client) => {
      await travail(client);
      throw new Annulation();
    }),
  ).rejects.toBeInstanceOf(Annulation);
}

/** Lieu d'exemple ; `aPied` le rattache à une gare de la base de test. */
async function creerLieu(
  client: pg.PoolClient,
  idSource: string,
  options: { aPied?: boolean; doublonDe?: number } = {},
): Promise<{ id: number; cle: string }> {
  const { rows } = await client.query<{ id: string; cle: string }>(
    `INSERT INTO lieu (source, id_source, nom, categorie, geom, doublon_de)
     VALUES ('echantillon', $1, 'Lieu d''exemple', 'patrimoine',
             ST_SetSRID(ST_MakePoint(5.03, 47.32), 4326)::geography, $2)
     RETURNING id, cle`,
    [idSource, options.doublonDe ?? null],
  );
  const lieu = { id: Number(rows[0]?.id), cle: String(rows[0]?.cle) };
  if (options.aPied) {
    await client.query(
      `INSERT INTO lieu_gare (lieu_id, gare_id, distance_m, duree_marche_min)
       SELECT $1, id, 500, 7 FROM gare ORDER BY id LIMIT 1`,
      [lieu.id],
    );
  }
  return lieu;
}

const rangs = async (client: pg.PoolClient) =>
  (
    await client.query<{ lieu_id: string; rang: number }>(
      'SELECT lieu_id, rang FROM lieu_incontournable ORDER BY rang',
    )
  ).rows.map((r) => ({ lieuId: Number(r.lieu_id), rang: r.rang }));

describe('lireFichesCitees', () => {
  it('dit si une fiche est montrée et si elle est à pied d’une gare', async () => {
    await dansTransaction(async (client) => {
      const visible = await creerLieu(client, 'incontournable-visible', { aPied: true });
      const sansGare = await creerLieu(client, 'incontournable-sans-gare');
      const doublon = await creerLieu(client, 'incontournable-doublon', {
        aPied: true,
        doublonDe: visible.id,
      });
      const fiches = await lireFichesCitees(client, [
        visible.cle,
        sansGare.cle,
        doublon.cle,
        'cle-inconnue',
      ]);
      expect(fiches.get(visible.cle)).toEqual({
        id: visible.id,
        cachee: false,
        aPiedDUneGare: true,
      });
      expect(fiches.get(sansGare.cle)).toMatchObject({ cachee: false, aPiedDUneGare: false });
      expect(fiches.get(doublon.cle)).toMatchObject({ cachee: true });
      expect(fiches.has('cle-inconnue')).toBe(false);
    });
  });
});

describe('remplacerIncontournables', () => {
  it('remplace toute la liste : un lieu retiré du fichier n’a plus de rang', async () => {
    await dansTransaction(async (client) => {
      const a = await creerLieu(client, 'incontournable-a', { aPied: true });
      const b = await creerLieu(client, 'incontournable-b', { aPied: true });
      await remplacerIncontournables(client, [{ lieuId: a.id, rang: 1 }]);
      expect(await remplacerIncontournables(client, [{ lieuId: b.id, rang: 2 }])).toBe(1);
      expect(await rangs(client)).toEqual([{ lieuId: b.id, rang: 2 }]);
    });
  });

  it('une liste vide vide la table', async () => {
    await dansTransaction(async (client) => {
      const a = await creerLieu(client, 'incontournable-a', { aPied: true });
      await remplacerIncontournables(client, [{ lieuId: a.id, rang: 1 }]);
      expect(await remplacerIncontournables(client, [])).toBe(0);
      expect(await rangs(client)).toEqual([]);
    });
  });
});

describe('lieu_incontournable : ce que la base garantit', () => {
  it('refuse un rang nul / accepte le rang 1', async () => {
    await dansTransaction(async (client) => {
      const a = await creerLieu(client, 'incontournable-a');
      await client.query('SAVEPOINT s');
      await expect(
        client.query('INSERT INTO lieu_incontournable (lieu_id, rang) VALUES ($1, 0)', [a.id]),
      ).rejects.toThrow(/lieu_incontournable_rang_check/);
      await client.query('ROLLBACK TO SAVEPOINT s');
      await client.query('INSERT INTO lieu_incontournable (lieu_id, rang) VALUES ($1, 1)', [a.id]);
      expect(await rangs(client)).toEqual([{ lieuId: a.id, rang: 1 }]);
    });
  });

  it('refuse deux lieux au même rang', async () => {
    await dansTransaction(async (client) => {
      const a = await creerLieu(client, 'incontournable-a');
      const b = await creerLieu(client, 'incontournable-b');
      await client.query('INSERT INTO lieu_incontournable (lieu_id, rang) VALUES ($1, 1)', [a.id]);
      await client.query('SAVEPOINT s');
      await expect(
        client.query('INSERT INTO lieu_incontournable (lieu_id, rang) VALUES ($1, 1)', [b.id]),
      ).rejects.toThrow(/lieu_incontournable_rang_unique/);
      await client.query('ROLLBACK TO SAVEPOINT s');
    });
  });

  it('un lieu supprimé perd son rang', async () => {
    await dansTransaction(async (client) => {
      const a = await creerLieu(client, 'incontournable-a');
      await client.query('INSERT INTO lieu_incontournable (lieu_id, rang) VALUES ($1, 1)', [a.id]);
      await client.query('DELETE FROM lieu WHERE id = $1', [a.id]);
      expect(await rangs(client)).toEqual([]);
    });
  });
});
