import { Lightbulb } from 'lucide-react';
import { Bouton } from '@/components/ui/bouton';

import { accesGareProche } from '../acces-gare';

/** La gare la plus proche, quand la gare proposée ne l'est pas (D064), et le geste pour y revenir. */
export type PlusProche = {
  nom: string;
  distanceM: number;
  parkingVelo: boolean;
  surChoix: () => void;
};

/**
 * Conseil « Plus proche » sous « Votre gare » (D064) : la gare proposée a plus de trains. Son trajet suit la même
 * règle que partout (D097) : à pied, à vélo avec un parking, ou la distance.
 */
export function ConseilPlusProche({
  nomGare,
  plusProche,
}: {
  nomGare: string;
  plusProche: PlusProche;
}) {
  return (
    <div className="flex flex-col gap-2.5 border-t border-trait-sur-marque pt-3">
      <p className="flex gap-2 text-sm text-hero-muted">
        <Lightbulb aria-hidden="true" className="mt-px size-4.5 flex-none text-action-sur-marque" />
        <span className="tabular flex flex-col">
          <strong className="font-semibold text-hero-foreground">
            Plus proche : {plusProche.nom},{' '}
            {accesGareProche(plusProche.distanceM, plusProche.parkingVelo).texte}
          </strong>
          <span>{nomGare} a plus de trains, sans perdre de destination</span>
        </span>
      </p>
      <Bouton variante="secondaire" className="w-full" onClick={plusProche.surChoix}>
        Partir de {plusProche.nom}
      </Bouton>
    </div>
  );
}
