import { Check, Moon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { libelleFaisable } from '@/features/destinations/presentation';
import { formaterHeure } from '@/features/trains/presentation';
import type { Train } from '@/features/trains/schemas';
import { TEXTES_Y_ALLER as T } from '../contenu';
import type { BilanRetour } from '../trajet';

/**
 * Le retour du train choisi (maquettes Y1, Y8) : le dernier direct, le nombre de retours après l'arrivée, et la
 * pastille de la journée, sans aucune heure de visite affichée.
 */
export function BlocRetour({ retour, choisi }: { retour: BilanRetour; choisi: Train }) {
  const arrivee = formaterHeure(choisi.arrivee);
  return (
    <section
      aria-labelledby="y-aller-retour"
      className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-carte bg-carte-sur-marque-bg p-3.5 text-carte-sur-marque-texte shadow-carte"
    >
      <div className="flex min-w-0 flex-col">
        <h2
          id="y-aller-retour"
          className="text-xs font-bold tracking-wide text-carte-sur-marque-texte-muted uppercase"
        >
          {T.retour}
        </h2>
        {retour.dernier && (
          <span className="tabular font-bold">
            {T.dernierDirect(formaterHeure(retour.dernier.depart))}
          </span>
        )}
        {retour.nombre !== null && (
          <span className="tabular text-sm text-carte-sur-marque-texte-muted">
            {T.retoursApres(retour.nombre, arrivee)}
          </span>
        )}
      </div>
      <Badge variante={retour.faisable ? 'eco' : 'neutre'}>
        {retour.faisable ? <Check aria-hidden="true" /> : <Moon aria-hidden="true" />}
        {libelleFaisable(retour.faisable)}
      </Badge>
    </section>
  );
}
