// /api/lieux/rangees (onglet Lieux en rangées, D121) sur l'échantillon : section E11 de
// db/echantillon/echantillon.sql (données d'exemple) : les lieux à pied des gares atteintes, rangés par gare.
import { beforeAll, describe, expect, it } from 'vitest';

import { parametres } from '@/config/parametres';
import { schemaReponseRangeesLieux, type Rangee } from '@/features/lieux/schemas';

import { appeler, erreurDe, type Route } from './outils-api';

let route: Route;
const DIJON = 'EX000001';
const BEAUNE = 'EX000002';
const DOLE = 'EX000003';
const BESANCON = 'EX000004';
const CHALON = 'EX000005';
const PORTE_NEUVE = 'EX000023';
const HIVER = '2026-11-18';
const ETE = '2026-07-15';

const estGare = (r: Rangee): r is Extract<Rangee, { type: 'gare' }> => r.type === 'gare';

/** L'échantillon n'a pas d'incontournables (D129, testés à part) : seulement des rangées de gare ici. */
async function lire(gare: string, suite = '', date = HIVER) {
  const reponse = await appeler(route, `/api/lieux/rangees?gare=${gare}&date=${date}${suite}`);
  expect(reponse.statut).toBe(200);
  const corps = schemaReponseRangeesLieux.parse(reponse.corps);
  expect(corps.rangees.every(estGare)).toBe(true);
  return { ...corps, rangees: corps.rangees.filter(estGare) };
}
type Reponse = Awaited<ReturnType<typeof lire>>;
const cle = (identifiant: string) => `echantillon-${identifiant}`;
const cles = (reponse: Reponse) => reponse.rangees.flatMap((r) => r.lieux.map((l) => l.cle));
const rangeeDe = (reponse: Reponse, uic: string) => reponse.rangees.find((r) => r.gare.uic === uic);
/** Une rangée a une photo si l'un de ses lieux en a une (ils sont en tête de la rangée, D104). */
const aPhoto = (rangee: Reponse['rangees'][number]) => rangee.lieux.some((l) => l.photo !== null);
/** Rang attendu d'une rangée : celles qui ont une photo d'abord, puis la plus courte en train. */
const ordre = (rangee: Reponse['rangees'][number]) =>
  (aPhoto(rangee) ? 0 : 10_000) + rangee.dureeTrainMin;
const position = (reponse: Reponse, uic: string) =>
  reponse.rangees.findIndex((r) => r.gare.uic === uic);

/** Change des réglages le temps d'un test (l'échantillon a peu de lieux par gare), puis les remet. */
async function avecReglages<O extends object, T>(
  reglages: O,
  valeurs: Partial<O>,
  test: () => Promise<T>,
): Promise<T> {
  const avant = { ...reglages };
  Object.assign(reglages, valeurs);
  try {
    return await test();
  } finally {
    Object.assign(reglages, avant);
  }
}

beforeAll(async () => {
  route = await import('@/app/api/lieux/rangees/route');
});

describe('/api/lieux/rangees', () => {
  it('une rangée par gare, avec un cache d’une heure', async () => {
    const reponse = await appeler(route, `/api/lieux/rangees?gare=${DIJON}&date=${HIVER}`);
    expect(reponse.cache).toBe('public, max-age=3600');
    const toutes = schemaReponseRangeesLieux.parse(reponse.corps).rangees;
    expect(toutes.every((r) => r.type === 'gare')).toBe(true);
    const rangees = toutes.filter(estGare);
    expect(rangees.length).toBeGreaterThan(1);
    expect(new Set(rangees.map((r) => r.gare.uic)).size).toBe(rangees.length);
    expect(rangees.find((r) => r.gare.uic === BEAUNE)).toMatchObject({
      gare: { uic: BEAUNE, nom: 'Beaune' },
      dureeTrainMin: 22,
    });
  });

  it('les rangées qui ont une photo d’abord, puis la plus courte en train (D104) : l’été, Besançon (60 min, une photo) passe devant Dole et Chalon', async () => {
    const reponse = await lire(DIJON, '', ETE);
    const rangs = reponse.rangees.map(ordre);
    expect(rangs).toEqual([...rangs].sort((a, b) => a - b));
    expect(rangeeDe(reponse, BESANCON)).toMatchObject({ dureeTrainMin: 60 });
    expect(aPhoto(rangeeDe(reponse, DOLE)!)).toBe(false);
    expect(position(reponse, BESANCON)).toBeLessThan(position(reponse, DOLE));
    expect(position(reponse, BESANCON)).toBeLessThan(position(reponse, CHALON));
  });

  it('sans « photos d’abord » (`photos.enPremier` à false) : la plus courte en train d’abord, rien d’autre', async () => {
    await avecReglages(parametres.photos, { enPremier: false }, async () => {
      const reponse = await lire(DIJON, '', ETE);
      const durees = reponse.rangees.map((r) => r.dureeTrainMin);
      expect(durees).toEqual([...durees].sort((a, b) => a - b));
      expect(position(reponse, BESANCON)).toBeGreaterThan(position(reponse, CHALON));
    });
  });

  it('au plus `lieuxParRangee` lieux par rangée ; une rangée plus courte les montre tous', async () => {
    const complet = await lire(DIJON);
    const grande = complet.rangees.find((r) => r.total >= 3);
    const petite = complet.rangees.find((r) => r.total === 1);
    expect(grande).toBeDefined();
    expect(petite).toBeDefined();
    await avecReglages(parametres.limites, { lieuxParRangee: 2 }, async () => {
      const limite = await lire(DIJON);
      expect(rangeeDe(limite, grande!.gare.uic)).toMatchObject({ total: grande!.total });
      expect(rangeeDe(limite, grande!.gare.uic)?.lieux).toHaveLength(2);
      expect(rangeeDe(limite, petite!.gare.uic)?.lieux).toHaveLength(1);
    });
    for (const r of complet.rangees)
      expect(r.lieux).toHaveLength(Math.min(r.total, parametres.limites.lieuxParRangee));
  });

  it('dans une rangée : les lieux avec photo d’abord, puis la marche la plus courte (D104)', async () => {
    for (const { lieux } of (await lire(DIJON)).rangees) {
      const marche = (avecPhoto: boolean) =>
        lieux.filter((l) => (l.photo !== null) === avecPhoto).map((l) => l.dureeMarcheMin);
      expect(lieux.map((l) => l.dureeMarcheMin)).toEqual([
        ...marche(true).sort((a, b) => a - b),
        ...marche(false).sort((a, b) => a - b),
      ]);
    }
  });

  it('un lieu à pied de deux gares est dans les deux rangées, et compté une fois au total', async () => {
    const reponse = await lire(DIJON);
    const avecLeLieu = reponse.rangees.filter((r) => r.lieux.some((l) => l.cle === cle('ECH_L40')));
    expect(avecLeLieu.length).toBe(2);
    expect(avecLeLieu.map((r) => r.gare.uic)).toContain(CHALON);
    // Toutes les rangées et tous leurs lieux d'un coup : le total compte chaque lieu une fois.
    await avecReglages(
      parametres.limites,
      { lieuxParRangee: 100, rangeesParPage: 100 },
      async () => {
        const tout = await lire(DIJON);
        expect(new Set(cles(tout)).size).toBe(tout.total);
        expect(cles(tout).length).toBeGreaterThan(tout.total);
      },
    );
  });

  it('écarte la gare de départ et les gares de sa commune, pas les autres', async () => {
    const reponse = await lire(PORTE_NEUVE);
    expect(rangeeDe(reponse, DIJON)).toBeUndefined(); // même commune que Porte-Neuve
    expect(rangeeDe(reponse, BEAUNE)).toBeDefined();
    expect(cles(reponse)).toContain(cle('ECH_L11'));
    expect(cles(reponse)).not.toContain(cle('ECH_L41')); // à pied de la gare de départ
  });

  it('applique la durée maximale, limite comprise', async () => {
    const trente = cles(await lire(DIJON, '&dureeMax=30', ETE));
    expect(trente).toContain(cle('ECH_L24')); // Dole : 30 min
    expect(trente).not.toContain(cle('ECH_L20')); // Besançon : 60 min
  });

  it('dépend de la date : pas de rangée sans train ce jour-là', async () => {
    expect(cles(await lire(DIJON))).not.toContain(cle('ECH_L24'));
  });

  it('filtre par catégorie : seulement ces lieux, et des rangées qui en ont', async () => {
    const { rangees } = await lire(DIJON, '&categories=culture');
    expect(rangees.length).toBeGreaterThan(0);
    for (const r of rangees) {
      expect(r.total).toBeGreaterThan(0);
      expect(r.lieux.every((l) => l.categorie === 'culture')).toBe(true);
    }
  });

  it('un lieu de catégorie secondaire apparaît aussi sous cette envie, et sous sa catégorie (D060)', async () => {
    const enfants = (await lire(DIJON, '&categories=enfants')).rangees.flatMap((r) => r.lieux);
    expect(enfants.find((l) => l.cle === cle('ECH_L47'))).toMatchObject({ categorie: 'nature' });
    expect(cles(await lire(DIJON, '&categories=nature'))).toContain(cle('ECH_L47'));
  });

  it('limite : un lieu sans catégorie secondaire n’apparaît pas sous cette envie ; sans filtre, une fois par rangée', async () => {
    expect(cles(await lire(DIJON, '&categories=enfants'))).not.toContain(cle('ECH_L48'));
    for (const { lieux } of (await lire(DIJON)).rangees)
      expect(lieux.filter((l) => l.cle === cle('ECH_L47')).length).toBeLessThanOrEqual(1);
  });

  it('écarte les aires de jeux sans nom propre et les fiches de ville (D057)', async () => {
    const tous = cles(await lire(DIJON));
    expect(tous).not.toContain(cle('ECH_L44'));
    expect(tous).toContain(cle('ECH_L45'));
    expect(tous).not.toContain(cle('ECH_L42'));
  });

  it('page par page : la suite des rangées, sans doublon, puis plus de page suivante', async () => {
    await avecReglages(parametres.limites, { rangeesParPage: 2 }, async () => {
      const premiere = await lire(DIJON);
      expect(premiere.rangees).toHaveLength(2);
      expect(premiere.pageSuivante).toBe(2);
      const deuxieme = await lire(DIJON, '&page=2');
      expect(ordre(deuxieme.rangees[0]!)).toBeGreaterThanOrEqual(ordre(premiere.rangees[1]!));
      const uics = [...premiere.rangees, ...deuxieme.rangees].map((r) => r.gare.uic);
      expect(new Set(uics).size).toBe(uics.length);
      const derniere = Math.ceil(premiere.totalRangees / 2);
      expect((await lire(DIJON, `&page=${derniere}`)).pageSuivante).toBeNull();
    });
  });

  it('garde les totaux au-delà de la dernière page, sans page suivante', async () => {
    const { total, totalRangees } = await lire(DIJON);
    const loin = await lire(DIJON, '&page=99');
    expect(loin).toMatchObject({ rangees: [], total, totalRangees, pageSuivante: null });
  });

  it.each([
    ['une date hors des horaires', `gare=${DIJON}&date=2020-01-01`, 400],
    ['une page invalide', `gare=${DIJON}&page=0`, 400],
    ['une durée hors des options', `gare=${DIJON}&dureeMax=45`, 400],
    ['une gare manquante', '', 400],
    ['une gare inconnue', `gare=ZZ000000&date=${HIVER}`, 404],
  ])('refuse %s', async (_cas, requete, statut) => {
    const reponse = await appeler(route, `/api/lieux/rangees?${requete}`);
    expect(reponse.statut).toBe(statut);
    expect(erreurDe(reponse.corps).message).not.toBe('');
  });
});
