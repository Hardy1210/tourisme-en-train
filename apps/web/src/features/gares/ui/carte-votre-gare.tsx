import { cn } from '@/lib/classes';

import { parkingVeloUtile } from '../acces-gare';
import { AccesVotreGare } from './acces-votre-gare';
import { ConseilPlusProche, type PlusProche } from './conseil-plus-proche';
import { EnTeteVotreGare } from './en-tete-votre-gare';

type Proprietes = {
  nom: string;
  distanceM: number | null;
  /** Un parking vélo à la gare : seule preuve d'une durée à vélo (D097). */
  parkingVelo: boolean;
  /** Coordonnées de la gare : seule destination du lien « Voir l’itinéraire » (D096). */
  coordonnees: { lat: number; lon: number };
  /**
   * Billet : « 10:07 », ou « aucun aujourd'hui » (`aucun`), vers une destination ; null tant qu'on ne le
   * connaît pas ou s'il n'y a plus de train.
   */
  prochain: { valeur: string; vers: string; aucun: boolean } | null;
  surChangement: () => void;
  /** Quand la gare proposée n'est pas la plus proche (D064) : le dire, et y revenir d'un geste. */
  plusProche: PlusProche | null;
};

/** Billet « Prochain direct » de « Votre gare » : l'heure, ou « aucun aujourd'hui », vers une destination. */
function BilletVotreGare({ prochain }: { prochain: NonNullable<Proprietes['prochain']> }) {
  return (
    <p className="flex items-stretch rounded-md bg-tuile-sur-marque-bg">
      <span className="flex min-w-20 flex-col justify-center gap-0.5 px-3.5 py-3">
        <span className="text-xs text-hero-muted">Prochain direct</span>
        <strong
          className={cn(
            'tabular font-display leading-none font-extrabold',
            prochain.aucun ? 'text-lg leading-tight' : 'text-3xl text-action-sur-marque',
          )}
        >
          {prochain.valeur}
        </strong>
      </span>
      {/* Pointillés et encoches du billet : décor, de la couleur du fond qui les entoure. */}
      <span aria-hidden="true" className="relative w-0.5 flex-none">
        <span className="absolute inset-y-3 left-0 border-l-2 border-dashed border-pointilles-sur-marque" />
        <span className="absolute -top-2.25 -left-2 size-4.5 rounded-pill bg-hero-bg" />
        <span className="absolute -bottom-2.25 -left-2 size-4.5 rounded-pill bg-hero-bg" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col justify-center gap-0.5 px-3.5 py-3">
        <span className="text-xs text-hero-muted">Vers</span>
        <strong className="truncate font-display text-xl leading-tight font-extrabold">
          {prochain.vers}
        </strong>
      </span>
    </p>
  );
}

/** « Votre gare » en billet (maquette Explorer-B-Max-2, états A1 à A7), sur la surface de la marque. */
export function CarteVotreGare({
  nom,
  distanceM,
  parkingVelo,
  coordonnees,
  prochain,
  surChangement,
  plusProche,
}: Proprietes) {
  return (
    <section
      aria-labelledby="votre-gare"
      className="flex flex-col gap-3.5 rounded-carte bg-hero-bg p-4 text-hero-foreground shadow-carte"
    >
      {/* Une seule règle, que la gare proposée soit la plus proche ou non (essai iPhone du 17/11, D097). */}
      <EnTeteVotreGare
        nom={nom}
        avecParkingVelo={parkingVeloUtile(distanceM, parkingVelo)}
        surChangement={surChangement}
      />
      {prochain && <BilletVotreGare prochain={prochain} />}
      <AccesVotreGare distanceM={distanceM} parkingVelo={parkingVelo} coordonnees={coordonnees} />
      {plusProche && <ConseilPlusProche nomGare={nom} plusProche={plusProche} />}
    </section>
  );
}
