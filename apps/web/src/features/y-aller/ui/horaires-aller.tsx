'use client';

import { ChevronRight, Moon } from 'lucide-react';
import { useState } from 'react';
import { Bouton } from '@/components/ui/bouton';
import { Feuille } from '@/components/ui/feuille';
import { Squelette } from '@/components/ui/squelette';
import { formaterDuree } from '@/features/destinations/presentation';
import { formaterHeure, libelleTrain } from '@/features/trains/presentation';
import type { Train } from '@/features/trains/schemas';
import { cn } from '@/lib/classes';
import { TEXTES_Y_ALLER as T } from '../contenu';
import type { EtatTrains } from '../trajet';

type Proprietes = {
  trains: EtatTrains;
  surChoix: (departS: number) => void;
  surDemain: () => void;
  surAutreDate: () => void;
  surReessai: () => void;
};

const CLASSES_PASTILLE =
  'flex min-h-touch flex-none cursor-pointer items-center rounded-pill px-3.5 text-sm tabular';

/** « 10:07 → 10:25 » ; un train après minuit garde son « (+1) ». */
const trajet = (train: Train) => `${formaterHeure(train.depart)} → ${formaterHeure(train.arrivee)}`;

/** Le train aller de la page « Y aller » (maquettes Y1, Y3, Y7, Y9, Y12), sur le tronçon jaune. */
export function HorairesAller({
  trains,
  surChoix,
  surDemain,
  surAutreDate,
  surReessai,
}: Proprietes) {
  const [tousOuverts, setTousOuverts] = useState(false);

  if (trains.etat === 'chargement') {
    return (
      // Même forme que le train chargé (maquette Y3) : la ligne des heures, puis 3 pastilles et « Tous ».
      <>
        <div className="flex flex-wrap items-center gap-2">
          <Squelette className="h-7.5 w-44" />
          <Squelette className="h-6 w-16 rounded-pill" />
        </div>
        {/* À la place du type de train (« TER Mobigo · direct »), qui passe sur sa propre ligne. */}
        <span role="status" className="text-sm text-page-marque-texte-muted">
          {T.chargement}
        </span>
        <div className="flex gap-2">
          <Squelette className="h-touch w-16 rounded-pill" />
          <Squelette className="h-touch w-16 rounded-pill" />
          <Squelette className="h-touch w-16 rounded-pill" />
          <Squelette className="h-touch w-20 rounded-pill" />
        </div>
      </>
    );
  }
  if (trains.etat === 'erreur') {
    return (
      <div className="flex flex-col items-start gap-2">
        <span className="font-semibold">{T.erreurTrains}</span>
        <Bouton variante="secondaire" onClick={surReessai}>
          {T.reessayer}
        </Bouton>
      </div>
    );
  }
  if (trains.etat === 'aucun') {
    return (
      <div className="flex flex-col items-start gap-2">
        <span className="flex items-center gap-1.5 font-semibold">
          <Moon aria-hidden="true" className="size-4" />
          {trains.aujourdhui ? T.plusAujourdhui : T.pasCeJour}
        </span>
        <div className="flex flex-wrap gap-2">
          {trains.aujourdhui && (
            <Bouton variante="secondaire" onClick={surDemain}>
              {T.voirDemain}
            </Bouton>
          )}
          <Bouton variante="secondaire" onClick={surAutreDate}>
            {T.choisirDate}
          </Bouton>
        </div>
      </div>
    );
  }

  const { choisi, pastilles, tous, aujourdhui } = trains;
  const nature = [
    libelleTrain({ ...choisi, numeros: [] }),
    T.direct,
    ...(aujourdhui ? [] : [T.horairesPrevus]),
  ].join(' · ');
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <span className="tabular font-display text-2xl leading-tight font-extrabold text-action-sur-marque">
          {trajet(choisi)}
        </span>
        <span className="rounded-pill bg-pastille-train-bg px-2.5 text-sm leading-6 font-bold text-pastille-train-texte">
          {formaterDuree(choisi.dureeMin)}
        </span>
        <span className="text-sm text-page-marque-texte-muted">{nature}</span>
      </div>
      <div role="group" aria-label="Horaires de départ" className="flex flex-wrap gap-2">
        {pastilles.map((train) => {
          const choisie = train.depart.s === choisi.depart.s;
          return (
            <button
              key={train.depart.s}
              type="button"
              aria-pressed={choisie}
              aria-label={T.autreHoraire(formaterHeure(train.depart))}
              onClick={() => surChoix(train.depart.s)}
              className={cn(
                CLASSES_PASTILLE,
                choisie
                  ? 'bg-pastille-train-bg font-bold text-pastille-train-texte'
                  : 'bg-tuile-sur-marque-bg font-semibold',
              )}
            >
              {formaterHeure(train.depart)}
            </button>
          );
        })}
        {tous.length > pastilles.length && (
          <button
            type="button"
            onClick={() => setTousOuverts(true)}
            className={cn(CLASSES_PASTILLE, 'gap-0.5 bg-tuile-sur-marque-bg font-semibold')}
          >
            {T.tous}
            <ChevronRight aria-hidden="true" className="size-4" />
          </button>
        )}
      </div>
      <Feuille ouverte={tousOuverts} surChangement={setTousOuverts} titre={T.tousTitre}>
        <ul className="flex flex-col gap-1">
          {tous.map((train) => (
            <li key={train.depart.s}>
              <button
                type="button"
                aria-pressed={train.depart.s === choisi.depart.s}
                onClick={() => {
                  surChoix(train.depart.s);
                  setTousOuverts(false);
                }}
                className="tabular flex min-h-touch w-full cursor-pointer items-center justify-between gap-3 rounded-md px-2 text-left hover:bg-surface-sunken aria-pressed:font-bold aria-pressed:text-primary"
              >
                <span>{trajet(train)}</span>
                <span className="text-sm text-muted-foreground">
                  {formaterDuree(train.dureeMin)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Feuille>
    </>
  );
}
