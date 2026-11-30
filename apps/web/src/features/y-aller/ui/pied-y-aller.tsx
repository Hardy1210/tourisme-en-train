import { ArrowUpRight, ChevronRight, Leaf, WifiOff } from 'lucide-react';
import Link from 'next/link';
import { Bouton } from '@/components/ui/bouton';
import { PiedFiche } from '@/components/ui/pied-fiche';
import { parametres } from '@/config/parametres';
import {
  formaterKg,
  formaterPrix,
  libelleCo2Accessible,
  MENTION_ESTIMATION,
} from '@/features/destinations/presentation';
import { TEXTES_Y_ALLER as T } from '../contenu';

type Proprietes = {
  /** Prix et CO₂ du trajet, seulement quand un train est choisi (maquette Y7 : rien sans train). */
  billet: { prixEstime: { min: number; max: number } | null; co2EconomiseKg: number | null } | null;
  enLigne: boolean;
  /** La fiche de la gare d'arrivée : tous les trains, les autres lieux, les transports sur place. */
  gare: { nom: string; lien: string } | null;
};

/** Bas de la page « Y aller », toujours visible : prix estimé (règle 7), CO₂, billetterie, puis la gare. */
export function PiedYAller({ billet, enLigne, gare }: Proprietes) {
  if (billet === null && gare === null) return null;
  return (
    <PiedFiche>
      {billet && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {billet.prixEstime && (
            <span
              className="flex flex-col"
              aria-label={`Prix estimé pour un aller : ${formaterPrix(billet.prixEstime)}`}
            >
              <strong className="tabular font-display text-xl leading-tight font-extrabold">
                {formaterPrix(billet.prixEstime)}
              </strong>
              <span className="text-xs text-muted-foreground">
                l&apos;aller, {MENTION_ESTIMATION}
              </span>
            </span>
          )}
          {billet.co2EconomiseKg !== null && (
            <span
              aria-label={libelleCo2Accessible(billet.co2EconomiseKg)}
              className="tabular flex items-center gap-1 rounded-pill bg-eco-soft px-2.5 py-1 text-sm font-bold text-eco"
            >
              <Leaf aria-hidden="true" className="size-4" />−{formaterKg(billet.co2EconomiseKg)} kg
              CO₂
            </span>
          )}
        </div>
      )}
      {billet &&
        (enLigne ? (
          <Bouton asChild className="w-full">
            <a href={parametres.billetterie.url} target="_blank" rel="noopener">
              {T.acheter}
              <ArrowUpRight aria-hidden="true" className="size-4.5" />
            </a>
          </Bouton>
        ) : (
          <p className="flex min-h-touch items-center justify-center gap-2 rounded-md bg-surface-sunken text-sm font-semibold text-muted-foreground">
            <WifiOff aria-hidden="true" className="size-4" />
            {T.connexionBillet}
          </p>
        ))}
      {gare && (
        <Link
          href={gare.lien}
          className="flex min-h-touch items-center justify-between gap-2 rounded-md px-1 text-sm hover:bg-surface-sunken"
        >
          <span>
            <strong className="font-semibold">{T.voirGare(gare.nom)}</strong>{' '}
            <span className="text-muted-foreground">{T.voirGareDetail}</span>
          </span>
          <ChevronRight aria-hidden="true" className="size-4 flex-none text-muted-foreground" />
        </Link>
      )}
    </PiedFiche>
  );
}
