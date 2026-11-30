// Le bouton de la fiche d'un lieu (D132) : « Y aller » à pied, ou « Y aller en train ». Décision pure : la
// position vient de la mémoire de l'app (règle 5 : jamais dans une adresse), les gares de la fiche du lieu.
import { ligneAcces } from '@/features/gares/acces-gare';
import type { ContexteTrajet } from '@/features/lieux/liens';
import { distanceVolOiseauM } from '@/lib/geo/distances';
import { lienYAller, lienYAllerAPied } from './adresse';
import { TEXTES_Y_ALLER as T } from './contenu';

type Point = { lat: number; lon: number };

export type ActionYAller = { libelle: string; lien: string; aPied: boolean };

/**
 * 1. Le lieu est à pied de vous (même règle que l'accès à sa gare, `rayonPiedM`) : « Y aller », à pied depuis vous.
 * 2. Sinon, avec une gare de départ : le lieu est à pied de cette gare (Dijon depuis Dijon) : « Y aller », la
 *    marche depuis la gare ; ou à pied d'une autre gare : « Y aller en train » vers la plus proche du lieu.
 * 3. Sinon : pas de bouton.
 */
export function actionYAller(entree: {
  cle: string;
  lieu: Point;
  garesProches: readonly { uic: string }[];
  trajet: ContexteTrajet | null;
  position: Point | null;
}): ActionYAller | null {
  const { cle, lieu, garesProches, trajet, position } = entree;
  if (position && ligneAcces(distanceVolOiseauM(position, lieu), false).mode === 'pied') {
    return { libelle: T.boutonAPied, lien: lienYAllerAPied(cle), aPied: true };
  }
  const gare = garesProches[0];
  if (trajet === null || gare === undefined) return null;
  const { depuis, date } = trajet;
  if (garesProches.some((g) => g.uic === depuis)) {
    return {
      libelle: T.boutonAPied,
      lien: lienYAller({ depuis, vers: depuis, lieu: cle, date }),
      aPied: true,
    };
  }
  return {
    libelle: T.boutonTrain,
    lien: lienYAller({ depuis, vers: gare.uic, lieu: cle, date }),
    aPied: false,
  };
}
