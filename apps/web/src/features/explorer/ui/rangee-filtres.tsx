'use client';

import type { Categorie } from '@tourisme/commun';
import { CalendarDays, SlidersHorizontal, X } from 'lucide-react';
import { Puce } from '@/components/ui/puce';
import { cn } from '@/lib/classes';
import { PucesCategories } from './puces-categories';

type Proprietes = {
  categories: readonly Categorie[];
  surCategories: (categories: readonly Categorie[]) => void;
  nombre: number;
  surFiltres: () => void;
  /** Date autre qu'aujourd'hui (« Demain », « Sam. 14 nov. ») : pastille avant « Tout » ; null sinon. */
  date: string | null;
  surAujourdhui: () => void;
  /** Sur le fond de la marque (onglet Lieux, téléphone) : rond blanc, icône violette, pour rester visible. */
  surMarque?: boolean;
};

/**
 * Rangée des filtres (maquette Filtres-V2, Hardy, 30/11) : « Filtres » en rond violet fixé à gauche, son compteur
 * en pastille jaune ; à sa droite, la pastille de la date si ce n'est pas aujourd'hui (la toucher y revient),
 * « Tout » et les 5 catégories (plusieurs possibles), qui défilent jusqu'au bord de l'écran. Jetons du design
 * system seulement : le rond prend la couleur du mode sombre quand il sera activé.
 */
export function RangeeFiltres({
  categories,
  surCategories,
  nombre,
  surFiltres,
  date,
  surAujourdhui,
  surMarque = false,
}: Proprietes) {
  return (
    <div className="flex items-center gap-2 lg:items-start">
      <button
        type="button"
        aria-label={
          nombre > 0 ? `Filtres, ${nombre} ${nombre > 1 ? 'actifs' : 'actif'}` : 'Filtres'
        }
        onClick={surFiltres}
        className={cn(
          'relative flex size-touch flex-none cursor-pointer items-center justify-center rounded-pill shadow-float lg:mt-0.5',
          surMarque ? 'bg-surface text-primary' : 'bg-primary text-primary-foreground',
        )}
      >
        <SlidersHorizontal aria-hidden="true" className="size-5" />
        {nombre > 0 && (
          <span
            aria-hidden="true"
            className={cn(
              'tabular absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-pill bg-sortie-bg px-1 text-2xs font-bold text-sortie-foreground ring-2',
              surMarque ? 'ring-hero-bg' : 'ring-background',
            )}
          >
            {nombre}
          </span>
        )}
      </button>
      {/* Défile jusqu'au bord de l'écran : la dernière pastille coupée dit qu'il y en a d'autres. */}
      <div
        role="group"
        aria-label="Catégories"
        className="scrollbar-none -mr-4 flex min-w-0 flex-1 gap-2 overflow-x-auto py-0.5 pr-4 lg:mr-0 lg:flex-wrap lg:overflow-visible lg:pr-0"
      >
        {date !== null && (
          <Puce
            selectionnee
            aria-label={`Date : ${date.replace(/\.$/, '')}. Revenir à aujourd'hui`}
            icone={<CalendarDays aria-hidden="true" />}
            onClick={surAujourdhui}
          >
            {date}
            <X aria-hidden="true" />
          </Puce>
        )}
        <PucesCategories categories={categories} surCategories={surCategories} />
      </div>
    </div>
  );
}
