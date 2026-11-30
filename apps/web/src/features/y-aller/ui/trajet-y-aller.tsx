import { Footprints, LocateFixed, MapPin, TrainFront } from 'lucide-react';
import { ligneAcces } from '@/features/gares/acces-gare';
import { ICONES_ACCES } from '@/features/gares/ui/acces-votre-gare';
import { Squelette } from '@/components/ui/squelette';
import { LienItineraire } from '@/features/gares/ui/lien-itineraire';
import { formaterDistance, formaterDureeEstimee } from '@/lib/geo/formats';
import { TEXTES_Y_ALLER as T } from '../contenu';
import type { YAller } from '../use-y-aller';
import { HorairesAller } from './horaires-aller';
import { PointSquelette, PointTrajet, TronconTrajet } from './ligne-trajet';

type Actions = {
  surChoix: (departS: number) => void;
  surDemain: () => void;
  surAutreDate: () => void;
};

/** Accès à sa gare de départ, même règle que « Votre gare » (D097) : à pied, à vélo avec un parking, ou la distance. */
function LigneAcces({ distanceM, parkingVelo }: { distanceM: number; parkingVelo: boolean }) {
  const { mode, fort, discret } = ligneAcces(distanceM, parkingVelo);
  const Icone = ICONES_ACCES[mode];
  return (
    <span className="tabular flex items-center gap-1.5 text-sm font-semibold">
      <Icone aria-hidden="true" className="size-4 flex-none" />
      {fort} {discret}
    </span>
  );
}

/** La marche et le lieu en attente (maquette Y3) : mêmes hauteurs que la marche chargée. */
function MarcheSquelette() {
  return (
    <>
      <TronconTrajet mode="pied">
        <Squelette className="h-5 w-44" />
        {/* La pastille « Itinéraire à pied » et sa zone de toucher de 44 px. */}
        <div className="flex min-h-touch items-center">
          <Squelette className="h-7 w-36 rounded-pill" />
        </div>
      </TronconTrajet>
      <PointSquelette />
    </>
  );
}

/** De la gare d'arrivée au lieu, à pied : la durée estimée et l'itinéraire dans l'application de cartes. */
function MarcheVersLieu({ y }: { y: YAller }) {
  const { lieu, arrivee } = y;
  // Un lieu visé pas encore arrivé garde sa place ; sans lieu visé, rien après la gare d'arrivée.
  if (lieu === null) return y.vise ? <MarcheSquelette /> : null;
  return (
    <>
      <TronconTrajet mode="pied">
        {lieu.marche && (
          <span className="tabular flex items-center gap-1.5 text-sm font-semibold">
            <Footprints aria-hidden="true" className="size-4 flex-none" />
            {`${formaterDureeEstimee(lieu.marche.dureeMin)} à pied · ${formaterDistance(lieu.marche.distanceM)}`}
          </span>
        )}
        {arrivee ? (
          <LienItineraire
            vers={{ lat: lieu.lat, lon: lieu.lon }}
            aPiedDepuis={{ lat: arrivee.lat, lon: arrivee.lon }}
            apparence="pastille"
            texte={T.itinerairePied}
          />
        ) : (
          // La gare d'arrivée pas encore là : la place de la pastille, pour que rien ne bouge.
          <div className="flex min-h-touch items-center">
            <Squelette className="h-7 w-36 rounded-pill" />
          </div>
        )}
      </TronconTrajet>
      <PointTrajet Icone={MapPin} titre={lieu.nom} detail={T.leLieu} />
    </>
  );
}

/**
 * Le trajet, de haut en bas (maquette B, 3a) : vous, votre gare, le train, la gare d'arrivée, puis le lieu à pied
 * s'il est visé. Sans position connue (Y6), il commence à la gare. Un lieu de la ville de départ (Y10) : la marche
 * seule, sans train.
 */
export function TrajetYAller({ y, actions }: { y: YAller; actions: Actions }) {
  const { vous, depart, arrivee } = y;
  if (depart === null) {
    // Maquette Y3 : la structure du trajet dès l'ouverture, aux hauteurs du contenu qui arrive.
    return (
      <ol aria-label="Le trajet" aria-busy="true" className="flex flex-col">
        <PointSquelette />
        <TronconTrajet mode="train">
          <HorairesAller trains={{ etat: 'chargement' }} surReessai={y.reessayer} {...actions} />
        </TronconTrajet>
        <PointSquelette />
        {y.vise && <MarcheSquelette />}
      </ol>
    );
  }
  return (
    <ol aria-label="Le trajet" className="flex flex-col">
      {vous && (
        <>
          <PointTrajet
            Icone={LocateFixed}
            titre={T.vous}
            detail={vous.commune && T.autourDe(vous.commune)}
          />
          <TronconTrajet mode="pied">
            {vous.acces && <LigneAcces {...vous.acces} />}
            <LienItineraire
              vers={{ lat: depart.lat, lon: depart.lon }}
              apparence="pastille"
              texte={T.itineraireGare}
            />
          </TronconTrajet>
        </>
      )}
      <PointTrajet
        Icone={TrainFront}
        titre={depart.nom}
        detail={vous ? T.votreGare : T.gareChoisie}
        plein
      />
      {y.memeGare ? (
        <MarcheVersLieu y={y} />
      ) : (
        <>
          <TronconTrajet mode="train">
            <HorairesAller trains={y.trains} surReessai={y.reessayer} {...actions} />
          </TronconTrajet>
          {arrivee ? (
            <PointTrajet Icone={TrainFront} titre={arrivee.nom} detail={T.gareArrivee} plein />
          ) : (
            <PointSquelette />
          )}
          <MarcheVersLieu y={y} />
        </>
      )}
    </ol>
  );
}
