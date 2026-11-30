import { dateDuJour } from '@tourisme/commun';
import { parametres } from '@/config/parametres';
import { dureeElargie } from '@/features/destinations/presentation';
import type { Destination } from '@/features/destinations/schemas';
import { SectionDestinations } from '@/features/destinations/ui/section-destinations';
import { ErreurClient } from '@/lib/http/client';
import { TEXTES_TRAJET } from '../contenu-trajet';
import { suffixeDate } from '../date';
import { FILTRES_PAR_DEFAUT, libelleDureeMax, type Filtres } from '../filtres';
import type { useListeDestinations } from '../liste-destinations';

type Proprietes = {
  gareNom: string;
  filtres: Filtres;
  requete: ReturnType<typeof useListeDestinations>['requete'];
  liste: readonly Destination[] | undefined;
  avantRecherche: readonly Destination[] | undefined;
  lienDe: (destination: Destination) => string;
  survolee: string | null;
  surSurvol: (uic: string | null) => void;
  surModification: (modifications: Partial<Filtres>) => void;
};

/** « En train direct depuis <gare> » de la feuille d'Explorer, sans destination choisie : la liste et ses états. */
export function DestinationsExplorer({
  gareNom,
  filtres,
  requete,
  liste,
  avantRecherche,
  lienDe,
  survolee,
  surSurvol,
  surModification,
}: Proprietes) {
  const suivante = dureeElargie(filtres.dureeMax, parametres.durees.trainMaxOptionsMin);
  return (
    <SectionDestinations
      gareNom={gareNom}
      suffixeDate={suffixeDate(filtres.date, dateDuJour())}
      destinations={liste}
      chargement={requete.isPending}
      erreur={requete.isError ? requete.error.message : null}
      lienDe={lienDe}
      survolee={survolee}
      choisie={filtres.destination}
      surSurvol={surSurvol}
      surReessai={() => void requete.refetch()}
      surAujourdhui={
        requete.error instanceof ErreurClient && requete.error.statut === 400
          ? () => surModification({ date: null })
          : null
      }
      elargir={
        suivante === null
          ? null
          : {
              libelle: `Élargir à ${libelleDureeMax(suivante)} de train`,
              action: () => surModification({ dureeMax: suivante }),
            }
      }
      surEffacer={() =>
        surModification({
          categories: FILTRES_PAR_DEFAUT.categories,
          dureeMax: FILTRES_PAR_DEFAUT.dureeMax,
          faisable: FILTRES_PAR_DEFAUT.faisable,
        })
      }
      recherche={
        filtres.recherche !== '' && avantRecherche
          ? {
              compte: TEXTES_TRAJET.compte(liste?.length ?? 0, avantRecherche.length),
              titreVide: TEXTES_TRAJET.aucune(filtres.recherche),
              texteVide: TEXTES_TRAJET.aucuneTexte,
              libelleEffacer: TEXTES_TRAJET.effacer,
              surEffacer: () => surModification({ recherche: '', destination: null }),
            }
          : null
      }
    />
  );
}
