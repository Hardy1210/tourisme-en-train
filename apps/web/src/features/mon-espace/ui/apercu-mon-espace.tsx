'use client';

import { useRef, useState } from 'react';
import { cn } from '@/lib/classes';
import { TEXTES_MON_ESPACE as T } from '../contenu';
import { pageVisible } from '../page-visible';
import { CadreApercu } from './cadre-apercu';
import { PageEspace } from './page-espace';
import { PageParcours } from './page-parcours';

/**
 * Aperçu « Mon espace » (D137, maquette Mon-Espace-Parcours) : deux pages d'exemple côte à côte, qu'on fait
 * glisser de côté (une page à la fois), et deux points qui disent laquelle est affichée. Un seul état : le
 * numéro de la page, recalculé du défilement par `pageVisible`. Aucune donnée réelle, aucune action.
 */
export function ApercuMonEspace() {
  const rail = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const total = T.pages.length;

  const allerA = (numero: number) => {
    const el = rail.current;
    if (el) el.scrollTo({ left: numero * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <div className="relative h-full bg-page-marque-bg text-page-marque-texte">
      <div
        ref={rail}
        onScroll={(e) =>
          setPage(pageVisible(e.currentTarget.scrollLeft, e.currentTarget.clientWidth, total))
        }
        className="flex h-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none]"
      >
        <CadreApercu
          titre={T.pages[0]}
          fenetreTitre={T.espace.fenetreTitre}
          fenetreTexte={T.espace.fenetreTexte}
        >
          <PageEspace />
        </CadreApercu>
        <CadreApercu
          titre={T.pages[1]}
          fenetreTitre={T.parcours.fenetreTitre}
          fenetreTexte={T.parcours.fenetreTexte}
        >
          <PageParcours />
        </CadreApercu>
      </div>
      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-1">
        {T.pages.map((nom, i) => (
          <button
            key={nom}
            type="button"
            onClick={() => allerA(i)}
            aria-label={T.aller(nom, i + 1, total)}
            aria-current={i === page ? 'page' : undefined}
            className="flex size-touch cursor-pointer items-center justify-center"
          >
            <span
              className={cn(
                'block h-2 rounded-pill transition-all',
                i === page ? 'w-6 bg-sortie-bg' : 'w-2 bg-hero-muted',
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
