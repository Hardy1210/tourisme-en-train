import { BarreRetour } from '@/components/ui/barre-retour';
import { Bouton } from '@/components/ui/bouton';
import { CadreFiche } from '@/components/ui/cadre-fiche';
import { EtatVide } from '@/components/ui/etat-vide';
import { useRetour } from '@/lib/utiliser-retour';
import { TEXTES_Y_ALLER as T } from '../contenu';
import type { ProblemeYAller } from '../use-y-aller';

/** Lien abîmé, gare ou lieu inconnus, date hors des horaires, réseau : un message simple, la barre de retour. */
export function PageProbleme({
  probleme,
  surAujourdhui,
}: {
  probleme: ProblemeYAller;
  /** Date hors des horaires : revenir à aujourd'hui. */
  surAujourdhui?: () => void;
}) {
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
          {probleme === 'date' && surAujourdhui && (
            <Bouton variante="secondaire" onClick={surAujourdhui}>
              {T.revenirAujourdhui}
            </Bouton>
          )}
        </EtatVide>
      </div>
    </CadreFiche>
  );
}
