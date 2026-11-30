import { describe, expect, it } from 'vitest';
import { lienYAller, lireAdresseYAller } from './adresse';

const lire = (chemin: string) =>
  lireAdresseYAller(new URL(chemin, 'https://exemple.fr').searchParams);

describe('lienYAller : l’adresse partageable de la page « Y aller »', () => {
  it('depuis la fiche d’un lieu : gares, lieu et date', () => {
    expect(
      lienYAller({ depuis: '87713040', vers: '87713412', lieu: 'osm-way-123', date: '2026-12-06' }),
    ).toBe('/y-aller?depuis=87713040&vers=87713412&lieu=osm-way-123&date=2026-12-06');
  });

  it('depuis Explorer, aujourd’hui : les deux gares seules', () => {
    expect(lienYAller({ depuis: '87713040', vers: '87713412' })).toBe(
      '/y-aller?depuis=87713040&vers=87713412',
    );
  });
});

describe('lireAdresseYAller : l’adresse relue, ou null si elle est abîmée', () => {
  it('relit ce que lienYAller écrit, train choisi compris', () => {
    const chemin = lienYAller({
      depuis: '87713040',
      vers: '87713412',
      lieu: 'osm-way-123',
      date: '2026-12-06',
      aller: 36420,
    });
    expect(lire(chemin)).toEqual({
      depuis: '87713040',
      vers: '87713412',
      lieu: 'osm-way-123',
      date: '2026-12-06',
      aller: 36420,
    });
  });

  it('sans gare d’arrivée, ou avec une heure illisible : null', () => {
    expect(lire('/y-aller?depuis=87713040')).toBeNull();
    expect(lire('/y-aller?depuis=87713040&vers=87713412&aller=10h07')).toBeNull();
  });

  it('jamais de position : une adresse avec lat et lon les ignore', () => {
    expect(lire('/y-aller?depuis=87713040&vers=87713412&lat=47.3&lon=5.0')).toEqual({
      depuis: '87713040',
      vers: '87713412',
      lieu: null,
      date: null,
      aller: null,
    });
  });
});
