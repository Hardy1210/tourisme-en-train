'use client';

import { Footprints, TrainFront } from 'lucide-react';
import Link from 'next/link';
import { formaterDuree } from '@/features/destinations/presentation';
import { cn } from '@/lib/classes';
import { formaterDistance, formaterDureeEstimee } from '@/lib/geo/formats';
import { lienLieu, type ContexteTrajet } from '../liens';
import { libelleCategorieDetaillee } from '../presentation';
import type { LieuResume } from '../schemas';
import { APPARENCE_CATEGORIE, IconeCategorie } from './icone-categorie';
import { PhotoLieu } from './photo-lieu';

/**
 * Un lieu dans une rangée de l'onglet Lieux (maquette Lieux-Rangees, D121), et dans « Près de vous »
 * d'Explorer (D125, une seule carte, une seule taille) : la photo occupe la carte, le
 * nom et la marche sont posés en bas sur un voile sombre ; sans photo, le fond de marque et une grande
 * icône de catégorie. Pas de ⓘ : le crédit de la photo est sur la page du lieu (D103, Hardy, 25/11 et 29/11).
 * Dans « Les incontournables » (D129), la carte dit aussi sa gare et son temps de train.
 */
export function CarteLieuSurPhoto({
  lieu,
  trajet,
  gare,
}: {
  lieu: LieuResume;
  /** Gare de départ et date (rangées de Lieux, « Près de vous ») : la fiche propose le trajet ; sans : rien. */
  trajet?: ContexteTrajet;
  /** Incontournables : la gare d'arrivée et le temps de train, que la rangée ne dit pas. */
  gare?: { nom: string; dureeTrainMin: number };
}) {
  const { libelle, classeTexte } = APPARENCE_CATEGORIE[lieu.categorie];
  return (
    <li className="relative h-(--carte-rangee-hauteur) w-(--carte-rangee-largeur) flex-none snap-start overflow-hidden rounded-carte bg-carte-sur-marque-bg shadow-carte">
      <Link href={lienLieu(lieu.cle, trajet)} className="absolute inset-0 text-sur-photo-texte">
        <PhotoLieu
          photo={lieu.photo}
          nom={lieu.nom}
          categorie={lieu.categorie}
          format="carte"
          className="absolute inset-0 items-start justify-end bg-carte-sur-marque-bg pt-2.5"
          classeIcone="-mr-3.5 size-36 text-carte-sur-marque-icone"
        />
        {lieu.photo && (
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[70%] bg-linear-to-t from-sur-photo-voile from-35% to-transparent"
          />
        )}
        <span
          className={cn(
            'absolute top-2.5 left-2.5 flex h-7 max-w-[calc(100%-4rem)] items-center gap-1 rounded-pill bg-surface pr-2.5 pl-2 text-sm font-semibold',
            classeTexte,
          )}
        >
          <IconeCategorie categorie={lieu.categorie} className="size-3.5 flex-none" />
          <span className="truncate">{libelleCategorieDetaillee(libelle, lieu.sousCategorie)}</span>
        </span>
        <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1 px-3.5 pb-3">
          <span className="line-clamp-2 font-display text-lg leading-tight font-bold">
            {lieu.nom}
          </span>
          {gare && (
            <span className="tabular flex min-w-0 items-center gap-1.5 text-sm">
              <TrainFront aria-hidden="true" className="size-4 flex-none" />
              <strong className="truncate font-bold">{gare.nom}</strong>
              <span className="flex-none rounded-pill bg-pastille-train-bg px-2 text-xs leading-5 font-bold text-pastille-train-texte">
                {formaterDuree(gare.dureeTrainMin)}
              </span>
            </span>
          )}
          <span className="tabular flex items-center gap-1.5 text-sm text-sur-photo-texte-muted">
            <Footprints aria-hidden="true" className="size-4 flex-none" />
            {formaterDureeEstimee(lieu.dureeMarcheMin)} à pied · {formaterDistance(lieu.distanceM)}
          </span>
        </span>
      </Link>
    </li>
  );
}
