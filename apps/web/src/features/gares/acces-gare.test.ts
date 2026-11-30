import { describe, expect, it } from 'vitest';
import {
  accesGare,
  accesGareProche,
  lienItineraire,
  ligneAcces,
  parkingVeloUtile,
} from './acces-gare';

// Paramètres du dépôt (`acces`, D091) : marche 4,5 km/h, détour 1,3, à pied jusqu'à 2 000 m mesurés avec le
// détour, soit 1 538 m à vol d'oiseau.
describe('accesGare : trajet de l’utilisateur à sa gare de départ (D096)', () => {
  it('à 1 538 m à vol d’oiseau (2 000 m à pied) : la durée à pied, même avec un parking vélo', () => {
    const attendu = { dureeMarcheMin: 27, dureeVeloMin: null, distance: '1,5 km' };
    expect(accesGare(1538, false)).toEqual(attendu);
    expect(accesGare(1538, true)).toEqual(attendu);
  });

  it('à 1 540 m (plus de 2 000 m à pied), sans parking vélo : la distance seule, sans durée', () => {
    expect(accesGare(1540, false)).toEqual({
      dureeMarcheMin: null,
      dureeVeloMin: null,
      distance: '1,5 km',
    });
  });

  // D097 : la même règle que les gares proches, pour que la même gare ne s'affiche pas de deux façons.
  it('entre 2 et 6 km avec un parking vélo : la durée à vélo ; sans parking, aucune', () => {
    expect(accesGare(3200, true)).toEqual({
      dureeMarcheMin: null,
      dureeVeloMin: 17,
      distance: '3,2 km',
    });
    expect(accesGare(3200, false)).toEqual({
      dureeMarcheMin: null,
      dureeVeloMin: null,
      distance: '3,2 km',
    });
  });

  it('plus de 6 000 m à vélo avec le détour : la distance seule, même avec un parking', () => {
    expect(accesGare(4615, true).dureeVeloMin).toBe(24);
    expect(accesGare(4616, true)).toEqual({
      dureeMarcheMin: null,
      dureeVeloMin: null,
      distance: '4,6 km',
    });
  });
});

// Vélo (D097) : 15 km/h, détour 1,3, jusqu'à 6 000 m mesurés avec le détour, soit 4 615 m à vol d'oiseau.
describe('accesGareProche : listes de gares proches', () => {
  it('à pied jusqu’à 2 000 m à pied, même avec un parking vélo', () => {
    expect(accesGareProche(1538, false)).toEqual({
      texte: '≈ 27 min à pied',
      distance: null,
      aVelo: false,
    });
    expect(accesGareProche(1538, true)).toEqual({
      texte: '≈ 27 min à pied',
      distance: null,
      aVelo: false,
    });
  });

  it('au-delà, sans parking vélo : la distance seule', () => {
    expect(accesGareProche(3200, false)).toEqual({
      texte: "3,2 km à vol d'oiseau",
      distance: null,
      aVelo: false,
    });
  });

  it('au-delà, avec un parking vélo : la durée à vélo et la distance en dessous, jusqu’à 6 000 m', () => {
    expect(accesGareProche(3200, true)).toEqual({
      texte: '≈ 17 min à vélo',
      distance: '3,2 km',
      aVelo: true,
    });
    expect(accesGareProche(4615, true)).toEqual({
      texte: '≈ 24 min à vélo',
      distance: '4,6 km',
      aVelo: true,
    });
  });

  it('plus de 6 000 m à vélo : la distance seule, même avec un parking', () => {
    expect(accesGareProche(4616, true)).toEqual({
      texte: "4,6 km à vol d'oiseau",
      distance: null,
      aVelo: false,
    });
  });
});

describe('lienItineraire : la gare seule, jamais la position (règle 5)', () => {
  const gare = { lat: 47.32319, lon: 5.02731 };

  it('Plans : la gare en destination', () => {
    const lien = new URL(lienItineraire(gare, 'plans'));
    expect(lien.origin).toBe('https://maps.apple.com');
    expect(lien.searchParams.get('daddr')).toBe('47.32319,5.02731');
    expect([...lien.searchParams.keys()]).toEqual(['daddr']);
  });

  it('Google Maps : la gare en destination', () => {
    const lien = new URL(lienItineraire(gare, 'google'));
    expect(lien.origin).toBe('https://www.google.com');
    expect(lien.pathname).toBe('/maps/dir/');
    expect(lien.searchParams.get('destination')).toBe('47.32319,5.02731');
    expect([...lien.searchParams.keys()].sort()).toEqual(['api', 'destination']);
  });
});

// Page « Y aller » : de la gare d'arrivée au lieu, deux points connus d'avance, jamais la position.
describe('lienItineraire avec un départ : à pied, de la gare d’arrivée au lieu', () => {
  const gare = { lat: 47.02193, lon: 4.83901 };
  const lieu = { lat: 47.02101, lon: 4.83749 };

  it('Plans : départ, arrivée et mode à pied', () => {
    const lien = new URL(lienItineraire(lieu, 'plans', gare));
    expect(lien.searchParams.get('saddr')).toBe('47.02193,4.83901');
    expect(lien.searchParams.get('daddr')).toBe('47.02101,4.83749');
    expect(lien.searchParams.get('dirflg')).toBe('w');
  });

  it('Google Maps : départ, arrivée et mode à pied, jamais en voiture', () => {
    const lien = new URL(lienItineraire(lieu, 'google', gare));
    expect(lien.searchParams.get('origin')).toBe('47.02193,4.83901');
    expect(lien.searchParams.get('destination')).toBe('47.02101,4.83749');
    expect(lien.searchParams.get('travelmode')).toBe('walking');
  });
});

describe('lienItineraire à pied sans départ : depuis la position du téléphone, jamais écrite (règle 5)', () => {
  const lieu = { lat: 47.33, lon: 5.04 };

  it('Google Maps : mode à pied, aucune origine ; sans « à pied » : aucun mode', () => {
    const aPied = new URL(lienItineraire(lieu, 'google', undefined, true));
    expect(aPied.searchParams.get('travelmode')).toBe('walking');
    expect(aPied.searchParams.has('origin')).toBe(false);
    expect(new URL(lienItineraire(lieu, 'google')).searchParams.has('travelmode')).toBe(false);
  });

  it('Plans : mode à pied, aucune origine', () => {
    const lien = new URL(lienItineraire(lieu, 'plans', undefined, true));
    expect(lien.searchParams.get('dirflg')).toBe('w');
    expect(lien.searchParams.has('saddr')).toBe(false);
  });
});

describe('parkingVeloUtile : la ligne « Parking vélo à la gare » de « Votre gare » (D097)', () => {
  it('à 3,2 km avec un parking vélo : la ligne s’affiche ; sans parking, non', () => {
    expect(parkingVeloUtile(3200, true)).toBe(true);
    expect(parkingVeloUtile(3200, false)).toBe(false);
  });

  it('à pied (1 538 m) : pas de ligne, même avec un parking ; sans distance connue : jamais', () => {
    expect(parkingVeloUtile(1538, true)).toBe(false);
    expect(parkingVeloUtile(null, true)).toBe(false);
  });
});

describe('ligneAcces : la ligne d’accès de « Votre gare » et de la page « Y aller »', () => {
  it('à 1 538 m : à pied, avec la distance ; à 1 540 m sans parking : à vol d’oiseau', () => {
    expect(ligneAcces(1538, false)).toEqual({
      mode: 'pied',
      fort: '≈ 27 min à pied',
      discret: '· 1,5 km',
    });
    expect(ligneAcces(1540, false)).toEqual({
      mode: 'volOiseau',
      fort: '1,5 km',
      discret: "à vol d'oiseau",
    });
  });

  it('à 3,2 km avec un parking vélo : à vélo ; sans parking : à vol d’oiseau', () => {
    expect(ligneAcces(3200, true)).toEqual({
      mode: 'velo',
      fort: '≈ 17 min à vélo',
      discret: '· 3,2 km',
    });
    expect(ligneAcces(3200, false).mode).toBe('volOiseau');
  });
});
