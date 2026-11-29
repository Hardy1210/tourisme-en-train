'use client';

import Link from 'next/link';
import { BulleInfo } from '@/components/ui/bulle-info';
import type { ContexteTrajet } from '../liens';
import type { Rangee } from '../schemas';
import { CarteLieuSurPhoto } from './carte-lieu-sur-photo';

type DonneesRangeeIncontournables = Extract<Rangee, { type: 'incontournables' }>;

export const TEXTES_INCONTOURNABLES = {
  titre: 'Les incontournables',
  sousTitre: "D'après la fréquentation 2024 (BFC Tourisme, Côte-d'Or Attractivité)",
  sources: 'Sources de cette liste',
  explication:
    "Palmarès 2024 de BFC Tourisme (5 premiers sites par catégorie) et enquête 2024 de Côte-d'Or Attractivité. Seuls figurent les sites qui ont communiqué leur fréquentation.",
  toutes: 'Toutes les sources',
} as const;

/**
 * « Les incontournables » en tête de l'onglet Lieux (D129, maquette Lieux-Plus-Visites) : les lieux de la
 * liste de Hardy atteignables avec ces filtres, dans l'ordre de la liste ; chaque carte dit sa gare et son
 * temps de train ; pas de « Voir tout ». Le ⓘ ouvre les deux documents, comme le crédit d'une photo.
 */
export function RangeeIncontournables({
  rangee,
  trajet,
}: {
  rangee: DonneesRangeeIncontournables;
  trajet: ContexteTrajet;
}) {
  const titre = 'rangee-incontournables';
  return (
    <section aria-labelledby={titre} className="flex flex-col gap-3.5">
      <div className="flex flex-col gap-1 px-4 text-hero-foreground lg:px-8">
        <h2 id={titre} className="font-display text-3xl leading-tight font-bold">
          {TEXTES_INCONTOURNABLES.titre}
        </h2>
        <div className="flex items-center gap-0.5 text-md text-hero-muted">
          <span>{TEXTES_INCONTOURNABLES.sousTitre}</span>
          <BulleInfo
            libelle={TEXTES_INCONTOURNABLES.sources}
            alignement="start"
            className="-my-3 flex-none"
          >
            <div className="flex flex-col gap-1.5 text-xs">
              <p>{TEXTES_INCONTOURNABLES.explication}</p>
              <ul className="flex flex-col gap-1">
                {rangee.sources.map((source) => (
                  <li key={source.url}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-dotted underline-offset-2"
                    >
                      {source.producteur}
                    </a>
                  </li>
                ))}
              </ul>
              <Link
                href="/sources"
                className="font-semibold underline decoration-dotted underline-offset-2"
              >
                {TEXTES_INCONTOURNABLES.toutes}
              </Link>
            </div>
          </BulleInfo>
        </div>
      </div>
      <ul className="scrollbar-none flex snap-x gap-3 overflow-x-auto scroll-px-4 px-4 pb-1 lg:scroll-px-8 lg:px-8">
        {rangee.lieux.map((lieu) => (
          <CarteLieuSurPhoto
            key={lieu.cle}
            lieu={lieu}
            trajet={trajet}
            gare={{ nom: lieu.gare.nom, dureeTrainMin: lieu.dureeTrainMin }}
          />
        ))}
      </ul>
    </section>
  );
}
