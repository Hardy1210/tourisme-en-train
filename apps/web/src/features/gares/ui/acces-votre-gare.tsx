import { Bike, Footprints, MapPin } from 'lucide-react';
import { formaterDistance, formaterDureeEstimee } from '@/lib/geo/formats';

import { accesGare } from '../acces-gare';
import { LienItineraire } from './lien-itineraire';

type Proprietes = {
  /** Distance à vol d'oiseau depuis l'utilisateur ; null sans position (gare choisie à la main). */
  distanceM: number | null;
  /** Un parking vélo à la gare : seule preuve d'une durée à vélo (D097). */
  parkingVelo: boolean;
  /** Coordonnées de la gare : seule destination du lien « Itinéraire » (D096). */
  coordonnees: { lat: number; lon: number };
};

/** Ligne d'accès : à pied jusqu'à `rayonPiedM`, à vélo avec un parking, sinon à vol d'oiseau (D097, D102). */
function LigneAcces({ distanceM, parkingVelo }: { distanceM: number; parkingVelo: boolean }) {
  const acces = accesGare(distanceM, parkingVelo);
  const [Icone, fort, discret] =
    acces.dureeMarcheMin !== null
      ? [Footprints, `${formaterDureeEstimee(acces.dureeMarcheMin)} à pied`, `· ${acces.distance}`]
      : acces.dureeVeloMin !== null
        ? [Bike, `${formaterDureeEstimee(acces.dureeVeloMin)} à vélo`, `· ${acces.distance}`]
        : [MapPin, formaterDistance(distanceM), "à vol d'oiseau"];
  return (
    <>
      <span className="flex size-8 flex-none items-center justify-center rounded-pill bg-tuile-sur-marque-bg">
        <Icone aria-hidden="true" className="size-4.5" />
      </span>
      <span className="tabular min-w-0 flex-1 text-sm">
        <strong className="font-semibold">{fort}</strong>{' '}
        <span className="text-hero-muted">{discret}</span>
      </span>
    </>
  );
}

/**
 * Comment rejoindre sa gare, sur la surface de la marque : la ligne d'accès, puis « Itinéraire ». Sans distance
 * (gare choisie à la main, position refusée), le lien reste : il faut toujours y aller.
 */
export function AccesVotreGare({ distanceM, parkingVelo, coordonnees }: Proprietes) {
  return (
    <div className="flex items-center gap-2.5">
      {distanceM !== null && <LigneAcces distanceM={distanceM} parkingVelo={parkingVelo} />}
      <LienItineraire gare={coordonnees} surMarque />
    </div>
  );
}
