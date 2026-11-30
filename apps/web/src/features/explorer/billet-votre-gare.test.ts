// Billet de « Votre gare » : le prochain train et la destination « vers » laquelle il va. Tests en paires.
import { describe, expect, it } from 'vitest';
import type { Destination } from '@/features/destinations/schemas';
import { billetVotreGare } from './billet-votre-gare';

const heure = (s: number, texte: string) => ({ s, texte, lendemain: false });
const destination = (titre: string, prochain: ReturnType<typeof heure> | null) =>
  ({ titre, prochainDepart: prochain }) as Destination;
const beaune = destination('Beaune', heure(36_420, '10:07'));
const dole = destination('Dole', heure(40_000, '11:06'));

describe('billetVotreGare', () => {
  it('sans destination choisie : le train qui part le plus tôt, vers sa destination', () => {
    expect(billetVotreGare([dole, beaune])).toEqual({
      valeur: '10:07',
      vers: 'Beaune',
    });
  });

  it('limite : aucune destination avec un train restant, ou liste pas encore arrivée → pas de billet', () => {
    expect(billetVotreGare([destination('Dole', null)])).toBeNull();
    expect(billetVotreGare(undefined)).toBeNull();
  });
});
