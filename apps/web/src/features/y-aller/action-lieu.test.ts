import { describe, expect, it } from 'vitest';
import { actionYAller } from './action-lieu';

// Réglage du dépôt : à pied jusqu'à 2 000 m mesurés avec le détour 1,3, soit 1 538 m à vol d'oiseau. 1° de latitude
// vaut 111 195 m (rayon moyen de la Terre) : un point décalé de m mètres vers le nord.
const lieu = { lat: 47.33, lon: 5.04 };
const auNord = (metres: number) => ({ lat: lieu.lat + metres / 111_195, lon: lieu.lon });
const base = { cle: 'osm-way-238109665', lieu, garesProches: [], trajet: null };

describe('actionYAller : le bouton de la fiche d’un lieu (D132)', () => {
  it('vous à 1 500 m : « Y aller » à pied, une adresse sans position ; à 1 600 m et sans gare : rien', () => {
    expect(actionYAller({ ...base, position: auNord(1500) })).toEqual({
      libelle: 'Y aller',
      lien: '/y-aller?lieu=osm-way-238109665',
      aPied: true,
    });
    expect(actionYAller({ ...base, position: auNord(1600) })).toBeNull();
  });

  it('la gare de départ est à pied du lieu : « Y aller », la marche depuis la gare (Y10)', () => {
    expect(
      actionYAller({
        ...base,
        garesProches: [{ uic: 'EX000002' }],
        trajet: { depuis: 'EX000002', date: null },
        position: null,
      }),
    ).toEqual({
      libelle: 'Y aller',
      lien: '/y-aller?depuis=EX000002&vers=EX000002&lieu=osm-way-238109665',
      aPied: true,
    });
  });

  it('une autre gare est à pied du lieu : « Y aller en train » vers la plus proche ; sans départ : rien', () => {
    const gares = [{ uic: 'EX000002' }, { uic: 'EX000003' }];
    expect(
      actionYAller({
        ...base,
        garesProches: gares,
        trajet: { depuis: 'EX000001', date: '2026-12-06' },
        position: auNord(1600),
      }),
    ).toEqual({
      libelle: 'Y aller en train',
      lien: '/y-aller?depuis=EX000001&vers=EX000002&lieu=osm-way-238109665&date=2026-12-06',
      aPied: false,
    });
    expect(actionYAller({ ...base, garesProches: gares, position: null })).toBeNull();
  });
});
