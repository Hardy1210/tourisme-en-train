// « Les incontournables » (D129) dans /api/lieux/rangees, sur l'échantillon (db/echantillon/echantillon.sql,
// données d'exemple). Les rangs ci-dessous sont des données d'exemple posées le temps de ces tests seulement
// (rôle propriétaire de la base de test), puis retirés : les autres tests ne voient aucun incontournable.
import pg from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { parametres } from '@/config/parametres';
import { schemaReponseRangeesLieux, type Rangee } from '@/features/lieux/schemas';

import { appeler, urlTest, type Route } from './outils-api';

const DIJON = 'EX000001';
const HIVER = '2026-11-18';
const cle = (identifiant: string) => `echantillon-${identifiant}`;

/** Rangs d'exemple : L03 est à Dijon (ville de départ), L10 n'a pas de gare à pied. */
const RANGS: readonly [string, number][] = [
  ['ECH_L11', 1],
  ['ECH_L40', 2],
  ['ECH_L18', 3],
  ['ECH_L03', 4],
  ['ECH_L10', 5],
];

const proprietaire = new pg.Pool({ connectionString: urlTest('BDD_URL_MIGRATIONS') });
let route: Route;

beforeAll(async () => {
  route = await import('@/app/api/lieux/rangees/route');
  await proprietaire.query('DELETE FROM lieu_incontournable');
  await proprietaire.query(
    `INSERT INTO lieu_incontournable (lieu_id, rang)
     SELECT l.id, r.rang FROM unnest($1::text[], $2::int[]) AS r (id_source, rang)
     JOIN lieu l ON l.source = 'echantillon' AND l.id_source = r.id_source`,
    [RANGS.map(([id]) => id), RANGS.map(([, rang]) => rang)],
  );
});

afterAll(async () => {
  await proprietaire.query('DELETE FROM lieu_incontournable');
  await proprietaire.end();
});

type RangeeGare = Extract<Rangee, { type: 'gare' }>;
type RangeeIncontournables = Extract<Rangee, { type: 'incontournables' }>;

async function lire(suite = '') {
  const reponse = await appeler(route, `/api/lieux/rangees?gare=${DIJON}&date=${HIVER}${suite}`);
  expect(reponse.statut).toBe(200);
  const { rangees } = schemaReponseRangeesLieux.parse(reponse.corps);
  const enTete = rangees.filter((r): r is RangeeIncontournables => r.type === 'incontournables');
  const gares = rangees.filter((r): r is RangeeGare => r.type === 'gare');
  // Jamais plus d'une rangée d'incontournables, et toujours la première.
  expect(enTete.length).toBeLessThanOrEqual(1);
  if (enTete.length === 1) expect(rangees[0]?.type).toBe('incontournables');
  return { incontournables: enTete[0], gares };
}

/** Ce que les rangées des gares disent qu'on peut atteindre : la référence des incontournables. */
const atteints = (gares: readonly RangeeGare[]) =>
  new Set(gares.flatMap((r) => r.lieux.map((l) => l.cle)));

describe('« Les incontournables » (D129)', () => {
  it('en tête de la première page, dans l’ordre de la liste, seulement les lieux atteignables', async () => {
    const { incontournables, gares } = await lire();
    const attendus = RANGS.map(([id]) => cle(id)).filter((c) => atteints(gares).has(c));
    expect(attendus.length).toBeGreaterThanOrEqual(2);
    expect(incontournables?.lieux.map((l) => l.cle)).toEqual(attendus);
  });

  it('limite : ni un lieu de la ville de départ, ni un lieu sans gare à pied', async () => {
    const { incontournables } = await lire();
    const cles = incontournables?.lieux.map((l) => l.cle) ?? [];
    expect(cles).not.toContain(cle('ECH_L03'));
    expect(cles).not.toContain(cle('ECH_L10'));
  });

  it('un lieu à pied de deux gares n’y est qu’une fois, avec la plus rapide (train + marche)', async () => {
    const { incontournables, gares } = await lire();
    const avecLeLieu = gares.flatMap((r) =>
      r.lieux
        .filter((l) => l.cle === cle('ECH_L40'))
        .map((l) => ({ uic: r.gare.uic, total: r.dureeTrainMin + l.dureeMarcheMin })),
    );
    expect(avecLeLieu.length).toBe(2);
    const plusRapide = [...avecLeLieu].sort((a, b) => a.total - b.total)[0];
    const cartes = incontournables?.lieux.filter((l) => l.cle === cle('ECH_L40')) ?? [];
    expect(cartes).toHaveLength(1);
    expect(cartes[0]?.gare.uic).toBe(plusRapide?.uic);
  });

  it('chaque carte dit sa gare et son temps de train, ceux de sa rangée de gare', async () => {
    const { incontournables, gares } = await lire();
    const hospices = incontournables?.lieux.find((l) => l.cle === cle('ECH_L11'));
    const rangee = gares.find((r) => r.gare.uic === hospices?.gare.uic);
    expect(rangee?.lieux.map((l) => l.cle)).toContain(cle('ECH_L11'));
    expect(hospices?.dureeTrainMin).toBe(rangee?.dureeTrainMin);
  });

  it('mêmes filtres que les rangées : une catégorie ne garde que ses lieux', async () => {
    const { incontournables } = await lire('&categories=nature');
    expect(incontournables?.lieux.map((l) => l.cle)).toEqual([cle('ECH_L40')]);
  });

  it('limite : sans aucun lieu de la liste avec ce filtre, la rangée disparaît', async () => {
    const { incontournables, gares } = await lire('&categories=culture');
    expect(incontournables).toBeUndefined();
    expect(gares.length).toBeGreaterThan(0);
  });

  it('seulement en première page', async () => {
    expect((await lire('&page=2')).incontournables).toBeUndefined();
  });

  it(`au plus limites.incontournablesMax lieux (${parametres.limites.incontournablesMax})`, async () => {
    const avant = parametres.limites.incontournablesMax;
    Object.assign(parametres.limites, { incontournablesMax: 1 });
    try {
      const { incontournables, gares } = await lire();
      const premier = RANGS.map(([id]) => cle(id)).find((c) => atteints(gares).has(c));
      expect(incontournables?.lieux.map((l) => l.cle)).toEqual([premier]);
    } finally {
      Object.assign(parametres.limites, { incontournablesMax: avant });
    }
  });

  it('le ⓘ reçoit les deux documents de la fréquentation, depuis config/sources.json', async () => {
    const { incontournables } = await lire();
    expect(incontournables?.sources).toHaveLength(2);
    for (const source of incontournables?.sources ?? []) {
      expect(source.url).toMatch(/^https:\/\//);
      expect(source.producteur.length).toBeGreaterThan(0);
    }
  });
});
