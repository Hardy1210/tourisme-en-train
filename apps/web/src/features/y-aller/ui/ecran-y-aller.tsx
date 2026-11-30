'use client';

import { maintenantParis } from '@tourisme/commun';
import { CalendarDays, ChevronDown, WifiOff } from 'lucide-react';
import { useState } from 'react';
import { BarreRetour } from '@/components/ui/barre-retour';
import { Bouton } from '@/components/ui/bouton';
import { CadreFiche } from '@/components/ui/cadre-fiche';
import { EtatVide } from '@/components/ui/etat-vide';
import { Squelette } from '@/components/ui/squelette';
import { lienDestination } from '@/features/destinations/liens';
import { PiedDestination } from '@/features/destinations/ui/pied-destination';
import { libelleDate } from '@/features/explorer/date';
import { FeuilleDate } from '@/features/explorer/ui/feuille-date';
import { FeuilleComparer } from '@/features/impact/ui/feuille-comparer';
import { decalerJours } from '@/lib/dates/calendrier';
import { secondesVersHeure } from '@/lib/dates/heures';
import { useEnLigne } from '@/lib/use-en-ligne';
import { useDateDuJour } from '@/lib/utiliser-date-du-jour';
import { useRetour } from '@/lib/utiliser-retour';
import type { AdresseYAller } from '../adresse';
import { TEXTES_Y_ALLER as T } from '../contenu';
import { useAdresseYAller } from '../use-adresse-y-aller';
import { type ProblemeYAller, useYAller } from '../use-y-aller';
import { BlocRetour, BlocRetourSquelette } from './bloc-retour';
import { BoutonPartager } from './bouton-partager';
import { TrajetYAller } from './trajet-y-aller';

type Changer = ReturnType<typeof useAdresseYAller>['changer'];

/** Lien abîmé, gare ou lieu inconnus, date hors des horaires, réseau : un message simple, la barre de retour. */
function PageProbleme({ probleme, changer }: { probleme: ProblemeYAller; changer: Changer }) {
  const surRetour = useRetour();
  const [titre, texte] =
    probleme === 'introuvable'
      ? [T.introuvable, T.introuvableTexte]
      : probleme === 'date'
        ? [T.dateIndisponible, T.dateIndisponibleTexte]
        : [T.probleme, T.problemeTexte];
  return (
    <CadreFiche fond="marque" carte={null} hautPlein>
      <BarreRetour surRetour={surRetour} />
      <div className="flex flex-col gap-3 px-4 pb-4 sous-barre-retour">
        <EtatVide titre={titre} texte={texte}>
          {probleme === 'date' && (
            <Bouton variante="secondaire" onClick={() => changer({ date: null })}>
              {T.revenirAujourdhui}
            </Bouton>
          )}
        </EtatVide>
      </div>
    </CadreFiche>
  );
}

function PageYAller({ adresse, changer }: { adresse: AdresseYAller; changer: Changer }) {
  const y = useYAller(adresse);
  const surRetour = useRetour();
  const enLigne = useEnLigne();
  const aujourdhui = useDateDuJour();
  const [feuilleDate, setFeuilleDate] = useState(false);
  const [comparer, setComparer] = useState(false);

  if (y.probleme !== null) return <PageProbleme probleme={y.probleme} changer={changer} />;

  const pret = y.trains.etat === 'pret' ? y.trains : null;
  const actions = {
    surChoix: (departS: number) => changer({ aller: departS }),
    surDemain: () => changer({ date: decalerJours(aujourdhui, 1) }),
    surAutreDate: () => setFeuilleDate(true),
  };
  const recusA = y.horairesRecusA > 0 ? maintenantParis(new Date(y.horairesRecusA)) : null;

  return (
    <CadreFiche fond="marque" carte={null} hautPlein>
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 pb-6 sous-barre-retour">
        <header className="flex flex-none flex-col gap-2.5">
          <BarreRetour
            surRetour={surRetour}
            droite={
              y.titre !== null &&
              y.depart !== null && <BoutonPartager texte={T.partage(y.titre, y.depart.nom)} />
            }
          />
          <div className="flex flex-col">
            <span className="text-xs font-bold tracking-wide text-page-marque-texte-muted uppercase">
              {T.surtitre}
            </span>
            {y.titre === null ? (
              <Squelette className="h-7 w-64 rounded-md" />
            ) : (
              <h1 className="text-2xl leading-tight font-extrabold text-pretty">{y.titre}</h1>
            )}
          </div>
          {!y.memeGare && (
            <Bouton
              variante="secondaire"
              className="self-start rounded-pill border-border px-3 font-medium"
              onClick={() => setFeuilleDate(true)}
            >
              <CalendarDays aria-hidden="true" className="size-4.5 text-primary" />
              {libelleDate(adresse.date, aujourdhui)}
              <ChevronDown aria-hidden="true" className="size-4 text-primary" />
            </Bouton>
          )}
        </header>

        {!enLigne && recusA && (
          <p
            role="status"
            className="flex items-center gap-2 rounded-md bg-tuile-sur-marque-bg px-3 py-2 text-sm"
          >
            <WifiOff aria-hidden="true" className="size-4 flex-none" />
            {T.horsLigne(secondesVersHeure(recusA.heureActuelleS).texte)}
          </p>
        )}
        {y.memeGare && <p className="text-md font-semibold">{T.memeVille}</p>}

        <TrajetYAller y={y} actions={actions} />
        {pret && y.arrivee && (
          <BlocRetour
            retour={pret.retour}
            choisi={pret.choisi}
            gare={{
              nom: y.arrivee.nom,
              lien: lienDestination(y.arrivee.uic, { depuis: adresse.depuis, date: adresse.date }),
            }}
          />
        )}
        {/* Maquette Y3 : la place du bloc Retour, tant que les trains arrivent. */}
        {!y.memeGare && y.trains.etat === 'chargement' && <BlocRetourSquelette />}
      </div>

      {/* Le pied de la fiche destination, tel quel (Hardy, 30/11) ; rien tant qu'aucun train n'est choisi (Y7). */}
      {pret && y.liaison && (
        <PiedDestination
          co2EconomiseKg={y.liaison.co2EconomiseKg}
          prixEstime={y.liaison.prixEstime}
          surComparer={() => setComparer(true)}
        />
      )}
      <FeuilleComparer
        ouverte={comparer}
        surChangement={setComparer}
        depart={adresse.depuis}
        arrivee={adresse.vers}
      />
      <FeuilleDate
        ouverte={feuilleDate}
        surChangement={setFeuilleDate}
        date={adresse.date}
        surChoix={(date) => changer({ date })}
      />
    </CadreFiche>
  );
}

/** Page « Y aller » (maquettes Architecture-Y-Aller-B et Etats-Y-Aller, 30/11) : l'adresse est son seul état. */
export function EcranYAller() {
  const { adresse, changer } = useAdresseYAller();
  if (adresse === null) return <PageProbleme probleme="introuvable" changer={changer} />;
  return <PageYAller adresse={adresse} changer={changer} />;
}
