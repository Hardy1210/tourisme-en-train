import 'server-only';

import { sources } from '@tourisme/commun';

import { parametres } from '@/config/parametres';
import { gareParUic, verifierDateDansFenetre } from '@/lib/db/requetes-partagees';
import { Introuvable } from '@/lib/http/erreurs';
import { pageSuivante } from '@/lib/http/pagination';

import type { ParametresLieuxAccessibles, Rangee, ReponseRangeesLieux } from '../schemas';

import { incontournablesAtteints } from './requetes-incontournables';
import { rangeesDeGares } from './requetes-rangees';
import { lieuResumeDe } from './resume';

/** Documents de la fréquentation 2024, cités par le ⓘ des incontournables (config/sources.json, D129). */
const SOURCES_INCONTOURNABLES = sources.sources
  .filter((s) => s.code === 'frequentation_bfc' || s.code === 'frequentation_cotedor')
  .map((s) => ({ nom: s.nom, producteur: s.producteur, url: s.page }));

/**
 * Onglet Lieux en rangées (D121) : une rangée par gare d'arrivée, et en tête de la première page
 * « Les incontournables » s'il en reste avec ces filtres (D129, hors pagination). `page` compte les rangées
 * des gares. `dateDuJour` vient de la route : le service ne lit jamais l'horloge.
 */
export async function rangees(
  { gare, date, categories, dureeMax, page }: ParametresLieuxAccessibles,
  dateDuJour: string,
): Promise<ReponseRangeesLieux> {
  const jour = date ?? dateDuJour;
  await verifierDateDansFenetre(jour);

  const depart = await gareParUic(gare);
  if (depart === null) throw new Introuvable('Cette gare est inconnue.');

  const { lieuxParRangee, rangeesParPage, incontournablesMax } = parametres.limites;
  const filtres = {
    gareId: depart.id,
    codeInsee: depart.code_insee,
    date: jour,
    dureeMax,
    categories,
  };
  const [resultat, incontournables] = await Promise.all([
    rangeesDeGares({
      ...filtres,
      lieuxParRangee,
      rangees: rangeesParPage,
      decalage: (page - 1) * rangeesParPage,
      datePhoto: dateDuJour,
      photosDabord: parametres.photos.enPremier,
    }),
    page === 1
      ? incontournablesAtteints({ ...filtres, max: incontournablesMax, datePhoto: dateDuJour })
      : Promise.resolve([]),
  ]);
  const enTete: Rangee[] =
    incontournables.length > 0
      ? [
          {
            type: 'incontournables',
            lieux: incontournables.map((l) => ({
              ...lieuResumeDe(l),
              gare: { uic: l.gare_uic, nom: l.gare_nom },
              dureeTrainMin: l.duree_train_min,
            })),
            sources: SOURCES_INCONTOURNABLES,
          },
        ]
      : [];
  return {
    rangees: [
      ...enTete,
      ...resultat.rangees.map((r) => ({
        type: 'gare' as const,
        gare: { uic: r.gare_uic, nom: r.gare_nom },
        dureeTrainMin: r.duree_train_min,
        total: r.total,
        lieux: r.lieux.map(lieuResumeDe),
      })),
    ],
    total: resultat.total,
    totalRangees: resultat.total_rangees,
    pageSuivante: pageSuivante(page, rangeesParPage, resultat.total_rangees),
  };
}
