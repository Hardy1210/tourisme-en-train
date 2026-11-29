'use client';

// ⓘ qui ouvre une petite bulle (Radix Popover) : un seul modèle pour toute l'application, le crédit des
// photos (D103) comme les sources des incontournables (D129). Zone de toucher de 44 px ; pastille lisible
// sur une photo claire comme sombre et sur le fond de la marque (jetons uniquement, deux thèmes).
import { Info } from 'lucide-react';
import { Popover } from 'radix-ui';
import type { ReactNode } from 'react';
import { cn } from '@/lib/classes';

export function BulleInfo({
  libelle,
  titre,
  children,
  className,
  alignement = 'end',
  surPhoto = false,
}: {
  /** Nom accessible du bouton (« Crédit de la photo », « Sources de cette liste »). */
  libelle: string;
  /** Infobulle au survol (ordinateur). */
  titre?: string;
  /** Contenu de la bulle. */
  children: ReactNode;
  className?: string;
  /** Côté où se trouve le ⓘ : la bulle s'ouvre de ce côté. */
  alignement?: 'start' | 'end';
  /** Posé en haut d'une photo de fiche : rond sombre, comme le bouton Retour (maquette Fiche-Lieu). */
  surPhoto?: boolean;
}) {
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <button
          type="button"
          aria-label={libelle}
          title={titre}
          className={cn('flex size-11 items-center justify-center rounded-pill', className)}
        >
          <span
            className={cn(
              'flex items-center justify-center rounded-pill',
              surPhoto
                ? 'size-8 bg-sur-photo-bouton text-sur-photo-texte'
                : 'size-6 bg-surface/90 text-foreground shadow-xs ring-1 ring-border',
            )}
          >
            <Info aria-hidden="true" className={surPhoto ? 'size-4.5' : 'size-4'} />
          </span>
        </button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          side={surPhoto ? 'bottom' : 'top'}
          align={alignement}
          sideOffset={2}
          collisionPadding={16}
          className="z-toast max-w-72 rounded-lg bg-surface-raised px-3 py-2 text-foreground shadow-float ring-1 ring-border"
        >
          {children}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
