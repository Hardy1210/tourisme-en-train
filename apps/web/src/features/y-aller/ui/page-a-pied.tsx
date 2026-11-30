'use client';

import { LocateFixed, MapPin } from 'lucide-react';
import { BarreRetour } from '@/components/ui/barre-retour';
import { CadreFiche } from '@/components/ui/cadre-fiche';
import { Squelette } from '@/components/ui/squelette';
import { LienItineraire } from '@/features/gares/ui/lien-itineraire';
import { useFicheLieu } from '@/features/lieux/hooks';
import { usePosition } from '@/features/localisation/fournisseur-position';
import { useCommune } from '@/features/localisation/hooks';
import { ErreurClient } from '@/lib/http/client';
import { distanceVolOiseauM } from '@/lib/geo/distances';
import { useRetour } from '@/lib/utiliser-retour';
import { TEXTES_Y_ALLER as T } from '../contenu';
import { BoutonPartager } from './bouton-partager';
import { LigneAcces, PointSquelette, PointTrajet, TronconTrajet } from './ligne-trajet';
import { PageProbleme } from './page-probleme';

/**
 * Page « Y aller » à pied depuis vous (D132, maquette Y10) : vous → la marche → le lieu, sans train ni billet.
 * L'adresse ne porte que le lieu ; la position vient de la mémoire de l'app et ne sort jamais du téléphone
 * (règle 5). Lien partagé, ou position inconnue : le lieu et « Itinéraire à pied », qui part de là où l'on est.
 */
export function PageAPied({ cle }: { cle: string }) {
  const fiche = useFicheLieu(cle);
  const surRetour = useRetour();
  const { position } = usePosition(false);
  const point = position.etat === 'trouvee' ? { lat: position.lat, lon: position.lon } : null;
  const commune = useCommune(point);

  if (fiche.isError) {
    const introuvable = fiche.error instanceof ErreurClient && fiche.error.statut === 404;
    return <PageProbleme probleme={introuvable ? 'introuvable' : 'reseau'} />;
  }
  const lieu = fiche.data;
  const versLieu = lieu && { lat: lieu.lat, lon: lieu.lon };
  const itineraire = versLieu && (
    <LienItineraire vers={versLieu} aPied apparence="pastille" texte={T.itinerairePied} />
  );

  return (
    <CadreFiche fond="marque" carte={null} hautPlein>
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 pb-6 sous-barre-retour">
        <header className="flex flex-none flex-col gap-2.5">
          <BarreRetour
            surRetour={surRetour}
            droite={lieu && <BoutonPartager texte={T.partageAPied(lieu.nom)} />}
          />
          <div className="flex flex-col">
            <span className="text-xs font-bold tracking-wide text-page-marque-texte-muted uppercase">
              {T.surtitre}
            </span>
            {lieu ? (
              <h1 className="text-2xl leading-tight font-extrabold text-pretty">{lieu.nom}</h1>
            ) : (
              <Squelette className="h-8 w-64 rounded-md" />
            )}
          </div>
        </header>
        <p className="text-md font-semibold">{point ? T.presDeVous : T.sansPosition}</p>

        {!versLieu && (
          // Maquette Y3 : la marche et le lieu en attente, aux hauteurs du contenu qui arrive.
          <ol aria-label="Le trajet" aria-busy="true" className="flex flex-col">
            {point && <PointSquelette />}
            {point && (
              <TronconTrajet mode="pied">
                <Squelette className="h-5 w-44" />
                <div className="flex min-h-touch items-center">
                  <Squelette className="h-7 w-36 rounded-pill" />
                </div>
              </TronconTrajet>
            )}
            <PointSquelette />
          </ol>
        )}
        {versLieu && (
          <ol aria-label="Le trajet" className="flex flex-col">
            {point && (
              <>
                <PointTrajet
                  Icone={LocateFixed}
                  titre={T.vous}
                  detail={commune.data?.commune && T.autourDe(commune.data.commune)}
                />
                <TronconTrajet mode="pied">
                  {/* Aucun parking à prouver vers un lieu : à pied, ou la distance (D097, D132). */}
                  <LigneAcces distanceM={distanceVolOiseauM(point, versLieu)} parkingVelo={false} />
                  {itineraire}
                </TronconTrajet>
              </>
            )}
            <PointTrajet
              Icone={MapPin}
              titre={lieu.nom}
              detail={lieu.commune ? `${T.leLieu} · à ${lieu.commune}` : T.leLieu}
            />
          </ol>
        )}
        {versLieu && !point && itineraire}
      </div>
    </CadreFiche>
  );
}
