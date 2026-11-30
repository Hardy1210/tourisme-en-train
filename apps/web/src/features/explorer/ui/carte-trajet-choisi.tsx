import { Check, Leaf, Moon } from 'lucide-react';
import Link from 'next/link';
import { Bouton } from '@/components/ui/bouton';
import {
  billetDestination,
  type DestinationAffichee,
  formaterKg,
  formaterPrix,
  libelleCo2Accessible,
  libelleFaisable,
  libelleJournee,
  MENTION_ESTIMATION,
  motTrainsParJour,
} from '@/features/destinations/presentation';
import { BilletProchainTrain } from '@/features/destinations/ui/billet-prochain-train';
import { parkingVeloUtile } from '@/features/gares/acces-gare';
import { AccesVotreGare } from '@/features/gares/ui/acces-votre-gare';
import { ConseilPlusProche, type PlusProche } from '@/features/gares/ui/conseil-plus-proche';
import { EnTeteVotreGare } from '@/features/gares/ui/en-tete-votre-gare';
import { cn } from '@/lib/classes';

type Proprietes = {
  gare: {
    nom: string;
    distanceM: number | null;
    parkingVelo: boolean;
    coordonnees: { lat: number; lon: number };
  };
  surChangement: () => void;
  plusProche: PlusProche | null;
  destination: DestinationAffichee;
  /** La date affichée est aujourd'hui (« Plus de train direct aujourd'hui »). */
  aujourdhui: boolean;
  liens: { sortie: string; yAller: string };
};

/**
 * Explorer, destination choisie (maquette Architecture-Y-Aller-B, 3b, D131) : « Votre gare » et la carte de la
 * destination en une seule carte, sans le train écrit deux fois. Les morceaux sont ceux des deux cartes (même
 * règle d'accès, même conseil « Plus proche », mêmes textes) ; « Y aller » d'abord, « Voir la sortie » ensuite.
 */
export function CarteTrajetChoisi({
  gare,
  surChangement,
  plusProche,
  destination: d,
  aujourdhui,
  liens,
}: Proprietes) {
  return (
    <section
      aria-labelledby="votre-gare"
      // Repère de la carte de la destination (parcours) ; la feuille ne défile plus vers elle (Hardy, 30/11).
      data-destination={d.gare.uic}
      className="flex flex-col gap-3.5 rounded-carte bg-hero-bg p-4 text-hero-foreground shadow-carte"
    >
      <EnTeteVotreGare
        nom={gare.nom}
        avecParkingVelo={parkingVeloUtile(gare.distanceM, gare.parkingVelo)}
        surChangement={surChangement}
      />
      <BilletProchainTrain
        billet={billetDestination(d, aujourdhui)}
        depart={gare.nom}
        arrivee={d.titre}
        surMarque
        entete={
          <div aria-hidden="true" className="flex items-start justify-between gap-2">
            <span className="flex min-w-0 flex-col">
              <span className="text-xs text-hero-muted">Prochain direct vers</span>
              <strong className="truncate font-display text-xl leading-tight font-extrabold">
                {d.titre}
              </strong>
            </span>
            <span className="tabular text-sm whitespace-nowrap text-hero-muted">
              <strong className="text-hero-foreground">{d.nbTrains}</strong>{' '}
              {motTrainsParJour(d.nbTrains)}
            </span>
          </div>
        }
      />
      <p className="tabular text-sm text-hero-muted">{libelleJournee(d)}</p>
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <span
          className={cn(
            'flex h-7 items-center gap-1 rounded-pill px-2.5 text-2xs font-semibold whitespace-nowrap',
            d.faisableJournee ? 'bg-eco-soft text-eco' : 'bg-tuile-sur-marque-bg',
          )}
        >
          {d.faisableJournee ? (
            <Check aria-hidden="true" className="size-3.5" />
          ) : (
            <Moon aria-hidden="true" className="size-3.5" />
          )}
          {libelleFaisable(d.faisableJournee)}
        </span>
        {d.co2EconomiseKg !== null && (
          <span
            aria-label={libelleCo2Accessible(d.co2EconomiseKg)}
            className="tabular flex h-7 items-center gap-1 rounded-pill bg-eco-soft px-2.5 text-sm font-bold whitespace-nowrap text-eco"
          >
            <Leaf aria-hidden="true" className="size-4" />−{formaterKg(d.co2EconomiseKg)} kg CO₂
          </span>
        )}
      </div>
      <AccesVotreGare
        distanceM={gare.distanceM}
        parkingVelo={gare.parkingVelo}
        coordonnees={gare.coordonnees}
      />
      {plusProche && <ConseilPlusProche nomGare={gare.nom} plusProche={plusProche} />}

      {/* Talon : pointillés, prix estimé (règle 7) s'il est calibré, puis les deux boutons. */}
      <div aria-hidden="true" className="border-t-2 border-dashed border-pointilles-sur-marque" />
      {d.prixEstime && (
        <p
          className="tabular flex items-baseline gap-1.5"
          aria-label={`Prix estimé pour un aller : ${formaterPrix(d.prixEstime)}`}
        >
          <strong className="font-display text-xl font-extrabold">
            {formaterPrix(d.prixEstime)}
          </strong>
          <span className="text-xs text-hero-muted">l&apos;aller, {MENTION_ESTIMATION}</span>
        </p>
      )}
      <div className="grid grid-cols-2 gap-2.5">
        <Bouton variante="secondaire" asChild>
          <Link href={liens.sortie}>Voir la sortie</Link>
        </Bouton>
        <Bouton variante="sortie" asChild>
          <Link href={liens.yAller}>Y aller</Link>
        </Bouton>
      </div>
    </section>
  );
}
