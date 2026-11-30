import { SquareParking, TrainFront } from 'lucide-react';

type Proprietes = {
  nom: string;
  /** « Parking vélo à la gare » : seulement quand la gare se rejoint à vélo (`parkingVeloUtile`, D097). */
  avecParkingVelo: boolean;
  surChangement: () => void;
};

/**
 * Haut de « Votre gare » (maquette Explorer-B-Max-2), sur la surface de la marque : tuile du train, nom de la
 * gare, « Changer ». Le titre porte l'identifiant `votre-gare`, nom de la section qui l'entoure.
 */
export function EnTeteVotreGare({ nom, avecParkingVelo, surChangement }: Proprietes) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-12 flex-none items-center justify-center rounded-md bg-tuile-sur-marque-bg">
        <TrainFront aria-hidden="true" className="size-6" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-xs text-hero-muted">Votre gare</span>
        <h2 id="votre-gare" className="font-display text-2xl leading-tight font-extrabold">
          {nom}
        </h2>
        {avecParkingVelo && (
          <span className="mt-0.5 flex items-center gap-1 text-xs text-hero-muted">
            <SquareParking aria-hidden="true" className="size-3.5" />
            Parking vélo à la gare
          </span>
        )}
      </div>
      {/* Pastille de 32 px dans une zone de toucher de 44 px. */}
      <button
        type="button"
        onClick={surChangement}
        aria-label="Changer de gare"
        className="flex min-h-touch flex-none cursor-pointer items-center"
      >
        <span className="flex h-8 items-center rounded-pill bg-tuile-sur-marque-bg px-3 text-sm font-semibold">
          Changer
        </span>
      </button>
    </div>
  );
}
