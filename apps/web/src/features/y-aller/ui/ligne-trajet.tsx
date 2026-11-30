import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Squelette } from '@/components/ui/squelette';
import { ligneAcces } from '@/features/gares/acces-gare';
import { ICONES_ACCES } from '@/features/gares/ui/acces-votre-gare';
import { cn } from '@/lib/classes';

// Ligne du trajet de la page « Y aller » (maquette B, 3a) : des points (vous, les gares, le lieu) reliés par des
// tronçons ; pointillés quand on marche ou pédale, trait plein jaune pour le train, comme la feuille d'Explorer.

/** Un point du trajet : rond plein pour une gare, cerclé pour vous et le lieu. */
export function PointTrajet({
  Icone,
  titre,
  detail,
  plein = false,
}: {
  Icone: LucideIcon;
  titre: string;
  detail?: ReactNode;
  plein?: boolean;
}) {
  return (
    <li className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className={cn(
          'flex size-7 flex-none items-center justify-center rounded-pill',
          plein
            ? 'bg-page-marque-texte text-page-marque-bg'
            : 'border-3 border-page-marque-texte text-page-marque-texte',
        )}
      >
        <Icone className="size-3.5" />
      </span>
      <div className="flex min-w-0 flex-col">
        <span className="text-md font-bold">{titre}</span>
        {detail && <span className="text-sm text-page-marque-texte-muted">{detail}</span>}
      </div>
    </li>
  );
}

/** Le tronçon entre deux points : `pied` en pointillés, `train` en trait plein jaune. */
export function TronconTrajet({ mode, children }: { mode: 'pied' | 'train'; children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden="true" className="flex w-7 flex-none justify-center">
        <span
          className={cn(
            'h-full border-l-3',
            mode === 'train'
              ? 'border-solid border-action-sur-marque'
              : 'border-dotted border-page-marque-texte-muted',
          )}
        />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-2 pt-1.5 pb-3.5">{children}</div>
    </li>
  );
}

/** Un point du trajet pendant le chargement (maquette Y3) : même rond, même hauteur, le nom en attente. */
export function PointSquelette() {
  return (
    <li className="flex items-center gap-3">
      <span aria-hidden="true" className="size-7 flex-none rounded-pill bg-tuile-sur-marque-bg" />
      <div className="flex flex-col gap-1.5 py-0.5">
        <Squelette className="h-4.5 w-36" />
        <Squelette className="h-3.5 w-24" />
      </div>
    </li>
  );
}

/**
 * Accès, même règle que « Votre gare » (D097) : à pied, à vélo avec un parking, ou la distance à vol d'oiseau.
 * Vers sa gare de départ, ou vers le lieu depuis vous (sans parking : à pied ou la distance, D132).
 */
export function LigneAcces({
  distanceM,
  parkingVelo,
}: {
  distanceM: number;
  parkingVelo: boolean;
}) {
  const { mode, fort, discret } = ligneAcces(distanceM, parkingVelo);
  const Icone = ICONES_ACCES[mode];
  return (
    <span className="tabular flex items-center gap-1.5 text-sm font-semibold">
      <Icone aria-hidden="true" className="size-4 flex-none" />
      {fort} {discret}
    </span>
  );
}
