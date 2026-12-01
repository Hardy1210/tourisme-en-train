import { describe, expect, it } from 'vitest';
import type { GareProche } from '@/features/gares/schemas';
import {
  attenteDestination,
  calculerDepart,
  departExplorer,
  libelleDepart,
  plusProcheDifferente,
  type Depart,
  type EntreesDepart,
} from './depart';

const VIDE = { donnees: undefined, statutErreur: null };
const gareProche = (dansRegion: boolean): GareProche => ({
  uic: '87713040',
  nom: 'Dijon',
  commune: 'Dijon',
  lat: 47.32,
  lon: 5.03,
  distanceM: 900,
  dureeMarcheMin: 15,
  dureeVeloMin: 5,
  dureeVoitureMin: 3,
  parkingVelo: false,
  dansRegion,
});
const entrees = (partiel: Partial<EntreesDepart>): EntreesDepart => ({
  uicChoisi: null,
  gareChoisie: VIDE,
  position: { etat: 'attente' },
  proches: VIDE,
  ...partiel,
});
const TROUVEE = { etat: 'trouvee', lat: 47.3, lon: 5 } as const;
const gareChoisie = (dansRegion: boolean) => ({
  ...VIDE,
  donnees: { uic: 'A', nom: 'Beaune', lat: 47, lon: 4.8, dansRegion, commune: { nom: 'Beaune' } },
});

describe('calculerDepart, depuis la position', () => {
  it('attend la réponse du navigateur, puis celle des gares', () => {
    expect(calculerDepart(entrees({}))).toEqual({ etat: 'chargement' });
    expect(calculerDepart(entrees({ position: TROUVEE }))).toEqual({ etat: 'chargement' });
  });

  it('part de la gare la plus proche, avec sa distance', () => {
    const depart = calculerDepart(
      entrees({ position: TROUVEE, proches: { ...VIDE, donnees: [gareProche(true)] } }),
    );
    expect(depart).toMatchObject({
      etat: 'pret',
      origine: 'position',
      gare: { uic: '87713040', distanceM: 900 },
      point: { lat: 47.3, lon: 5 },
    });
  });

  it('annonce le hors région si la gare la plus proche n’est pas dans la région', () => {
    const depart = calculerDepart(
      entrees({ position: TROUVEE, proches: { ...VIDE, donnees: [gareProche(false)] } }),
    );
    expect(depart).toEqual({ etat: 'hors_region' });
  });

  it.each(['refusee', 'indisponible'] as const)('position %s → recherche de ville', (etat) => {
    expect(calculerDepart(entrees({ position: { etat } }))).toEqual({
      etat: 'sans_position',
      raison: etat,
    });
  });

  it('signale une panne de l’API, et aucune gare trouvée', () => {
    expect(
      calculerDepart(entrees({ position: TROUVEE, proches: { ...VIDE, statutErreur: 500 } })),
    ).toEqual({ etat: 'erreur' });
    expect(
      calculerDepart(entrees({ position: TROUVEE, proches: { ...VIDE, donnees: [] } })),
    ).toEqual({ etat: 'erreur' });
  });
});

describe('calculerDepart, depuis une gare choisie', () => {
  it('part de cette gare sans demander la position, sans distance', () => {
    const depart = calculerDepart(entrees({ uicChoisi: 'A', gareChoisie: gareChoisie(true) }));
    expect(depart).toMatchObject({
      etat: 'pret',
      origine: 'choix',
      gare: { nom: 'Beaune', distanceM: null },
      point: { lat: 47, lon: 4.8 },
    });
  });

  it('annonce le hors région pour une gare hors de la région', () => {
    expect(calculerDepart(entrees({ uicChoisi: 'A', gareChoisie: gareChoisie(false) }))).toEqual({
      etat: 'hors_region',
    });
  });

  it('distingue un lien vers une gare inconnue d’une panne', () => {
    const avec = (statutErreur: number) =>
      calculerDepart(entrees({ uicChoisi: 'A', gareChoisie: { ...VIDE, statutErreur } }));
    expect(avec(404)).toEqual({ etat: 'sans_position', raison: 'gare_inconnue' });
    expect(avec(400)).toEqual({ etat: 'sans_position', raison: 'gare_inconnue' });
    expect(avec(500)).toEqual({ etat: 'erreur' });
  });
});

describe('gare conseillée (D064)', () => {
  const avecUic = (uic: string) => ({ ...gareProche(true), uic });
  const donnees = [avecUic('proche'), avecUic('grande')];

  it('part de la gare conseillée, pas de la plus proche', () => {
    const depart = calculerDepart(
      entrees({ position: TROUVEE, proches: { ...VIDE, donnees }, uicConseille: 'grande' }),
    );
    expect(depart).toMatchObject({ etat: 'pret', gare: { uic: 'grande' } });
  });
  it('sans conseil, part de la plus proche', () => {
    const depart = calculerDepart(
      entrees({ position: TROUVEE, proches: { ...VIDE, donnees }, uicConseille: null }),
    );
    expect(depart).toMatchObject({ etat: 'pret', gare: { uic: 'proche' } });
  });
});

describe('plusProcheDifferente', () => {
  const petite = { ...gareProche(true), uic: 'PETITE', nom: 'Petite' };
  const grande = { ...gareProche(true), uic: 'GRANDE', nom: 'Grande' };
  const pret = (uicConseille: string, proches = [petite, grande]) => {
    const depart = calculerDepart(
      entrees({
        position: TROUVEE,
        proches: { donnees: proches, statutErreur: null },
        uicConseille,
      }),
    );
    if (depart.etat !== 'pret') throw new Error('Départ attendu.');
    return depart;
  };

  it('donne la plus proche si une autre gare est proposée', () => {
    expect(plusProcheDifferente(pret('GRANDE'))?.uic).toBe('PETITE');
  });
  it('ne donne rien si la gare proposée est la plus proche', () => {
    expect(plusProcheDifferente(pret('PETITE'))).toBeNull();
  });
  it('ne propose pas une gare hors région', () => {
    const horsRegion = { ...petite, dansRegion: false };
    expect(plusProcheDifferente(pret('GRANDE', [horsRegion, grande]))).toBeNull();
  });
});

describe('calculerDepart hors ligne', () => {
  const copie = { uic: 'DIJON', nom: 'Dijon', commune: 'Dijon', lat: 47.3, lon: 5 };
  const ERREUR = { donnees: undefined, statutErreur: 500 };

  it('reprend la dernière gare si les gares proches ne répondent pas', () => {
    const depart = calculerDepart(
      entrees({ position: TROUVEE, proches: ERREUR, gareHorsLigne: copie }),
    );
    expect(depart).toMatchObject({ etat: 'pret', origine: 'choix', gare: { uic: 'DIJON' } });
  });
  it('ne garde jamais la position de l’utilisateur comme point de départ', () => {
    const depart = calculerDepart(
      entrees({ position: TROUVEE, proches: ERREUR, gareHorsLigne: copie }),
    );
    expect(depart).toMatchObject({ point: { lat: copie.lat, lon: copie.lon } });
  });
  it('sans dernière gare, reste en erreur', () => {
    expect(calculerDepart(entrees({ position: TROUVEE, proches: ERREUR })).etat).toBe('erreur');
  });
  it('une réponse du réseau passe avant la copie', () => {
    const depart = calculerDepart(
      entrees({
        position: TROUVEE,
        proches: { donnees: [gareProche(true)], statutErreur: null },
        gareHorsLigne: copie,
      }),
    );
    expect(depart).toMatchObject({ gare: { uic: '87713040' } });
  });
  it('une autre gare choisie dans le lien ne prend pas la copie', () => {
    const depart = calculerDepart(
      entrees({ uicChoisi: 'AUTRE', gareChoisie: ERREUR, gareHorsLigne: copie }),
    );
    expect(depart.etat).toBe('erreur');
  });
});

describe('departExplorer (barre d’Explorer, une ou deux lignes)', () => {
  const pret = (origine: 'position' | 'choix') =>
    ({
      etat: 'pret',
      origine,
      gare: { nom: 'Dijon' },
      point: { lat: 0, lon: 0 },
      proches: [],
    }) as unknown as Extract<Depart, { etat: 'pret' }>;

  it('départ par la position : « Ma position », jamais « Autour de … » ni la commune', () => {
    expect(departExplorer(pret('position'))).toBe('Ma position');
  });
  it('gare choisie : « Gare de Dijon »', () => {
    expect(departExplorer(pret('choix'))).toBe('Gare de Dijon');
  });
  it('départ pas encore connu : « Choisir une ville »', () => {
    expect(departExplorer({ etat: 'chargement' } as Depart)).toBe('Choisir une ville');
  });
});

describe('libelleDepart (bouton de Lieux, page du départ)', () => {
  const pret = (origine: 'position' | 'choix') =>
    ({
      etat: 'pret',
      origine,
      gare: { nom: 'Dijon' },
      point: { lat: 0, lon: 0 },
      proches: [],
    }) as unknown as Extract<Depart, { etat: 'pret' }>;

  it('départ par la position : la gare proposée, « Au départ de Dijon »', () => {
    expect(libelleDepart(pret('position'))).toBe('Au départ de Dijon');
  });
  it('gare choisie : la même forme, « Au départ de Dijon »', () => {
    expect(libelleDepart(pret('choix'))).toBe('Au départ de Dijon');
  });
  it('départ pas encore connu : « Choisir une ville »', () => {
    expect(libelleDepart({ etat: 'chargement' } as Depart)).toBe('Choisir une ville');
  });
});

describe('attenteDestination (page « Trajet », départ pas prêt)', () => {
  it('le départ se cherche : les destinations arrivent', () => {
    expect(attenteDestination('chargement')).toBe('chargement');
  });
  it('limite : sans position, hors région ou en erreur, rien n’arrivera : choisir un départ', () => {
    for (const etat of ['sans_position', 'hors_region', 'erreur'] as const)
      expect(attenteDestination(etat)).toBe('choisirDepart');
  });
});
