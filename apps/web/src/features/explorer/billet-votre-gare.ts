// Billet de « Votre gare » (maquette Explorer-B-Max-2) : une décision pure, testable sans écran.
import { prochainTrainDirect } from '@/features/destinations/presentation';
import type { Destination } from '@/features/destinations/schemas';

export type BilletVotreGare = { valeur: string; vers: string };

/**
 * Le train direct qui part le plus tôt parmi toutes les destinations, ou rien. Une destination choisie a sa
 * propre carte, avec son train (`CarteTrajetChoisi`, D131) : « Votre gare » n'est alors plus affichée.
 */
export function billetVotreGare(
  destinations: readonly Destination[] | undefined,
): BilletVotreGare | null {
  const train = destinations ? prochainTrainDirect(destinations) : null;
  return train && { valeur: train.heure, vers: train.vers };
}
