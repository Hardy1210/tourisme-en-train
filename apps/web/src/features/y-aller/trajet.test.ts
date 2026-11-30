import { describe, expect, it } from 'vitest';
import type { ReponseTrains, Train } from '@/features/trains/schemas';
import { secondesVersHeure } from '@/lib/dates/heures';
import { etatTrains, faisableAvecTrain, heureApi, pastillesAller, trainChoisi } from './trajet';

// Horaires d'exemple (Dijon → Beaune, 18 min) ; le réglage du dépôt : 180 min de visite, 3 pastilles.
const h = (texte: string) => {
  const [heures = 0, minutes = 0] = texte.split(':').map(Number);
  const s = heures * 3600 + minutes * 60;
  return { s, ...secondesVersHeure(s) };
};
const train = (depart: string, arrivee: string): Train => ({
  trajetIds: [`T-${depart}`],
  depart: h(depart),
  arrivee: h(arrivee),
  dureeMin: 18,
  typeTrain: 'TER',
  numeros: [],
  terminusEnRegion: true,
});
const T1007 = train('10:07', '10:25');
const T1107 = train('11:07', '11:25');
const T1237 = train('12:37', '12:55');
const T1407 = train('14:07', '14:25');
const R2239 = train('22:39', '22:57');

const reponse = (date: string, aller: Train[], nbRetours: number | null = 15): ReponseTrains => ({
  date,
  aller,
  retour: [],
  dernierRetour: R2239,
  nbRetours,
});
const MATIN = { dateDuJour: '2026-12-03', heureActuelleS: 9 * 3600 };

describe('trainChoisi : le train de l’adresse, sinon le premier proposé', () => {
  it('11:07 dans l’adresse et encore proposé : 11:07', () => {
    expect(trainChoisi([T1007, T1107], T1107.depart.s)).toBe(T1107);
  });

  it('un train de l’adresse déjà parti, ou aucun : le premier ; aucune proposition : null', () => {
    expect(trainChoisi([T1107, T1237], T1007.depart.s)).toBe(T1107);
    expect(trainChoisi([T1107], null)).toBe(T1107);
    expect(trainChoisi([], null)).toBeNull();
  });
});

describe('pastillesAller : les premiers horaires, le choisi toujours visible', () => {
  it('le choisi parmi les 3 premiers : les pastilles ne bougent pas', () => {
    expect(pastillesAller([T1007, T1107, T1237, T1407], T1107, 3)).toEqual([T1007, T1107, T1237]);
  });

  it('un choisi plus loin (« Tous ») prend la dernière place', () => {
    expect(pastillesAller([T1007, T1107, T1237, T1407], T1407, 3)).toEqual([T1007, T1107, T1407]);
  });
});

describe('heureApi : l’heure du train choisi pour l’API', () => {
  it('« 10:07 » ; après minuit (25:10), aucune', () => {
    expect(heureApi(T1007)).toBe('10:07');
    expect(heureApi({ ...T1007, depart: { s: 90600, ...secondesVersHeure(90600) } })).toBeNull();
  });
});

describe('faisableAvecTrain : le dernier retour laisse le temps de la visite et de la marche', () => {
  // Arrivée 10:25, 16 min à pied : il faut un retour à 10:25 + 180 + 2 × 16 = 13:57 au plus tôt.
  it('dernier retour à 13:57 : faisable ; à 13:56 : non', () => {
    expect(faisableAvecTrain(h('10:25').s, train('13:57', '14:15'), 16, 180)).toBe(true);
    expect(faisableAvecTrain(h('10:25').s, train('13:56', '14:14'), 16, 180)).toBe(false);
  });

  it('sans lieu visé : la visite seule ; aucun retour : jamais', () => {
    expect(faisableAvecTrain(h('10:25').s, train('13:25', '13:43'), null, 180)).toBe(true);
    expect(faisableAvecTrain(h('10:25').s, null, null, 180)).toBe(false);
  });
});

describe('etatTrains : les états de la page (maquette Y1, Y3, Y7, Y8, Y9, Y12)', () => {
  const base = { erreur: false, reponseDuChoisi: undefined, departChoisiS: null, marcheMin: 16 };

  it('chargement, puis erreur (Y3, Y12)', () => {
    expect(etatTrains({ ...base, reponse: undefined, maintenant: MATIN })).toEqual({
      etat: 'chargement',
    });
    expect(etatTrains({ ...base, erreur: true, reponse: undefined, maintenant: MATIN })).toEqual({
      etat: 'erreur',
    });
  });

  it('aujourd’hui : le premier train à venir, 15 retours, faisable (Y1)', () => {
    const etat = etatTrains({
      ...base,
      reponse: reponse('2026-12-03', [T1007, T1107, T1237, T1407]),
      maintenant: MATIN,
    });
    expect(etat).toMatchObject({
      etat: 'pret',
      aujourdhui: true,
      choisi: T1007,
      pastilles: [T1007, T1107, T1237],
      retour: { dernier: R2239, nombre: 15, faisable: true },
    });
  });

  it('un autre train choisi : ses retours viennent de la réponse demandée à partir de lui', () => {
    const etat = etatTrains({
      ...base,
      reponse: reponse('2026-12-03', [T1007, T1107]),
      reponseDuChoisi: reponse('2026-12-03', [T1107], 12),
      departChoisiS: T1107.depart.s,
      maintenant: MATIN,
    });
    expect(etat).toMatchObject({ choisi: T1107, retour: { nombre: 12 } });
  });

  it('le soir, plus aucun train à venir : « aucun » aujourd’hui (Y7) ; un autre jour, toute la journée (Y9)', () => {
    const soir = { dateDuJour: '2026-12-03', heureActuelleS: 23 * 3600 };
    expect(
      etatTrains({ ...base, reponse: reponse('2026-12-03', [T1007]), maintenant: soir }),
    ).toEqual({ etat: 'aucun', aujourdhui: true });
    expect(
      etatTrains({ ...base, reponse: reponse('2026-12-06', [T1007]), maintenant: soir }),
    ).toMatchObject({ etat: 'pret', aujourdhui: false, choisi: T1007 });
  });

  it('aller tard, dernier retour trop tôt : pas faisable (Y8)', () => {
    const tard = train('21:07', '21:25');
    const etat = etatTrains({
      ...base,
      reponse: { ...reponse('2026-12-03', [tard], 0), dernierRetour: train('21:45', '22:03') },
      maintenant: MATIN,
    });
    expect(etat).toMatchObject({ retour: { nombre: 0, faisable: false } });
  });
});
