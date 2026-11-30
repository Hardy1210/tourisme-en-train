import { Check, ChevronRight, Moon } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Bouton } from '@/components/ui/bouton';
import { Squelette } from '@/components/ui/squelette';
import { libelleFaisable } from '@/features/destinations/presentation';
import { formaterHeure } from '@/features/trains/presentation';
import type { Train } from '@/features/trains/schemas';
import { TEXTES_Y_ALLER as T } from '../contenu';
import type { BilanRetour } from '../trajet';

/**
 * Le retour du train choisi (maquettes Y1, Y8) : le dernier direct, le nombre de retours après l'arrivée, et la
 * pastille de la journée, sans aucune heure de visite affichée. En bas, « Voir la gare de Beaune » vers tous ses
 * trains (bouton `sur-marque` du design system, Hardy, 30/11).
 */
export function BlocRetour({
  retour,
  choisi,
  gare,
}: {
  retour: BilanRetour;
  choisi: Train;
  gare: { nom: string; lien: string };
}) {
  const arrivee = formaterHeure(choisi.arrivee);
  return (
    <section
      aria-labelledby="y-aller-retour"
      className="flex flex-col gap-3 rounded-carte bg-carte-sur-marque-bg p-3.5 text-carte-sur-marque-texte shadow-carte"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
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
      </div>
      <Bouton variante="sur-marque" asChild className="w-full">
        <Link href={gare.lien}>
          {T.voirGare(gare.nom)}
          <ChevronRight aria-hidden="true" className="size-4" />
        </Link>
      </Bouton>
    </section>
  );
}

/** Le bloc Retour pendant le chargement (maquette Y3) : même carte, mêmes lignes, le bouton en attente. */
export function BlocRetourSquelette() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col gap-3 rounded-carte bg-carte-sur-marque-bg p-3.5 shadow-carte"
    >
      <div className="flex flex-col gap-1.5">
        <Squelette className="h-3.5 w-16" />
        <Squelette className="h-5 w-40" />
        <Squelette className="h-4 w-32" />
      </div>
      <Squelette className="h-touch w-full rounded-pill" />
    </div>
  );
}
