'use client';

import { dateDuJour } from '@tourisme/commun';
import { CalendarDays, ChevronDown, MapPin } from 'lucide-react';
import { Bouton } from '@/components/ui/bouton';
import { EtatVide } from '@/components/ui/etat-vide';
import { Bandeau } from '@/components/ui/bandeau';
import { Squelette } from '@/components/ui/squelette';
import { EcranHorsRegion } from '@/features/localisation/ui/ecran-hors-region';
import { EcranSansPosition } from '@/features/localisation/ui/ecran-sans-position';
import { FeuilleDepart } from '@/features/localisation/ui/feuille-depart';
import { libelleDate } from '../date';
import { CadreAccueil } from './cadre-accueil';
import type { useChoixDepart } from '../hooks';

type Choix = ReturnType<typeof useChoixDepart>;

export function BoutonDate({ date, surClic }: { date: string | null; surClic: () => void }) {
  return (
    <Bouton
      variante="secondaire"
      className="rounded-pill border-border px-3 font-medium"
      onClick={surClic}
    >
      <CalendarDays aria-hidden="true" className="size-4.5 text-primary" />
      {libelleDate(date, dateDuJour())}
      <ChevronDown aria-hidden="true" className="size-4 text-primary" />
    </Bouton>
  );
}

/**
 * Bouton du départ de l'en-tête (« Au départ de… »). Par défaut, il ouvre la feuille « D'où partez-vous ? ».
 * 12 px à gauche (`px-3`), comme la barre du trajet d'Explorer : l'icône ne bouge pas d'un onglet à l'autre.
 */
export function BoutonDepart({ choix, surClic }: { choix: Choix; surClic?: () => void }) {
  return (
    <Bouton
      variante="secondaire"
      className="w-full justify-start border-0 bg-surface px-3 text-base font-normal shadow-xs"
      onClick={surClic ?? (() => choix.setFeuilleOuverte(true))}
    >
      <MapPin aria-hidden="true" className="size-4.5 flex-none text-primary" />
      <span className="min-w-0 flex-1 truncate text-left">{choix.libelle}</span>
      <ChevronDown aria-hidden="true" className="size-4 flex-none text-primary" />
    </Bouton>
  );
}

/** Le choix d'une ville n'a donné aucune gare. */
export function ErreurChoixDepart({ choix }: { choix: Choix }) {
  if (!choix.erreurChoix) return null;
  return (
    <Bandeau variante="danger">Aucune gare trouvée pour ce choix. Essayez une autre ville.</Bandeau>
  );
}

/**
 * Tout ce qui s'affiche tant que la gare de départ n'est pas connue. `pleinEcran` : « Dans quelle ville… »
 * couvre l'écran et le menu (Explorer) ; sinon, il reste dans la page (Lieux, menu visible).
 */
export function EtatsDepart({ choix, pleinEcran }: { choix: Choix; pleinEcran: boolean }) {
  const { depart } = choix;
  return (
    <>
      {depart.etat === 'chargement' && (
        <div className="flex flex-col gap-3 p-4">
          <Bandeau variante="neutre">On cherche ce qu&apos;il y a autour de vous…</Bandeau>
          <Squelette className="h-36 rounded-carte" />
        </div>
      )}

      {depart.etat === 'sans_position' && (
        // Jamais de fenêtre modale : « Autoriser la localisation » redemande la position (D113).
        <CadreAccueil modale={false} pleinEcran={pleinEcran}>
          <EcranSansPosition
            raison={depart.raison}
            bloquee={depart.raison === 'refusee' && choix.essais > 0}
            surChoixPoint={choix.choisirPoint}
            surChoixGare={choix.choisirGareEtFermer}
            surRedemande={choix.revenirAMaPosition}
          />
          {/* Ici aussi : en plein écran, celui de l'en-tête est caché. */}
          <ErreurChoixDepart choix={choix} />
        </CadreAccueil>
      )}

      {depart.etat === 'hors_region' && (
        <EcranHorsRegion
          surChoixGare={choix.choisirGareEtFermer}
          surRecherche={() => choix.setFeuilleOuverte(true)}
        />
      )}

      {depart.etat === 'erreur' && (
        <div className="p-4">
          <EtatVide
            titre="Un problème est survenu"
            texte="Nous n'avons pas pu trouver votre gare. Réessayez dans un instant."
          >
            <Bouton variante="secondaire" onClick={choix.revenirAMaPosition}>
              Réessayer
            </Bouton>
          </EtatVide>
        </div>
      )}
    </>
  );
}

export function FeuilleChoixDepart({ choix }: { choix: Choix }) {
  const { depart } = choix;
  return (
    <FeuilleDepart
      ouverte={choix.feuilleOuverte}
      surChangement={choix.setFeuilleOuverte}
      proches={depart.etat === 'pret' ? depart.proches : []}
      uicActuel={depart.etat === 'pret' ? depart.gare.uic : null}
      surMaPosition={() => {
        choix.setFeuilleOuverte(false);
        choix.revenirAMaPosition();
      }}
      surChoixGare={choix.choisirGareEtFermer}
      surChoixPoint={choix.choisirPoint}
    />
  );
}
