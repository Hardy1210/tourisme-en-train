'use client';

// « Voir l'itinéraire » (D096) : sur iPhone, une feuille pour choisir Plans ou Google Maps (iOS ne propose
// jamais ce choix lui-même) ; ailleurs, Google Maps directement. Jamais la position dans le lien (règle 5) :
// vers sa gare de départ, le téléphone part de chez lui ; « Itinéraire à pied » part de la gare d'arrivée.
import { ArrowUpRight, ChevronRight, Map as IconeCarte, MapPin } from 'lucide-react';
import { useState } from 'react';
import { Feuille } from '@/components/ui/feuille';
import { useAppareil } from '@/features/localisation/ui/use-appareil';

import { lienItineraire } from '../acces-gare';

const CLASSES_LIEN =
  'flex items-center gap-0.5 text-sm font-medium whitespace-nowrap text-primary underline-offset-4 hover:underline';
/** Sur la surface de la marque (billet de « Votre gare ») : « Itinéraire » en jaune, zone de toucher de 44 px. */
const CLASSES_LIEN_SUR_MARQUE =
  'flex min-h-touch flex-none cursor-pointer items-center gap-1 text-sm font-bold whitespace-nowrap text-action-sur-marque underline-offset-4 hover:underline';
/**
 * Page « Y aller » : la même action en petite pastille, de la forme de celle du CO₂ (Hardy, 30/11), aux couleurs de
 * la marque ; la zone de toucher garde 44 px, invisible autour d'elle, comme « Changer » de « Votre gare ».
 */
const CLASSES_ZONE_PASTILLE =
  'inline-flex min-h-touch flex-none cursor-pointer items-center self-start whitespace-nowrap';
const CLASSES_PASTILLE_SUR_MARQUE =
  'inline-flex items-center gap-1 rounded-pill bg-tuile-sur-marque-bg px-2.5 py-1 text-sm font-semibold text-action-sur-marque';
const CLASSES_LIGNE =
  'flex min-h-14 w-full items-center gap-3 rounded-md px-1 text-left hover:bg-surface-sunken';

const APPLICATIONS = [
  { application: 'plans', nom: 'Plans', detail: 'Apple', Icone: IconeCarte },
  { application: 'google', nom: 'Google Maps', detail: 'Google', Icone: MapPin },
] as const;

type Proprietes = {
  /** Où aller : la gare de départ (« Votre gare »), ou le lieu (page « Y aller »). */
  vers: { lat: number; lon: number };
  /** `lien` souligné au survol ; `surMarque` en jaune (« Votre gare ») ; `pastille` en jaune sur une tuile. */
  apparence?: 'lien' | 'surMarque' | 'pastille';
  /** Départ connu d'avance (la gare d'arrivée, page « Y aller ») : l'itinéraire à pied depuis ce point. */
  aPiedDepuis?: { lat: number; lon: number };
  /** À pied depuis la position du téléphone (page « Y aller » à pied) : le mode seul, jamais la position. */
  aPied?: boolean;
  /** Texte visible, qui devient le nom accessible ; par défaut « Itinéraire » sur la marque. */
  texte?: string;
};

export function LienItineraire({
  vers,
  apparence = 'lien',
  aPiedDepuis,
  aPied,
  texte: libelle,
}: Proprietes) {
  const appareil = useAppareil();
  const [ouverte, setOuverte] = useState(false);
  // Texte court sur la marque ; le nom accessible garde « Voir l’itinéraire », qui contient le texte visible.
  const proprietes =
    apparence === 'surMarque'
      ? {
          className: CLASSES_LIEN_SUR_MARQUE,
          ...(libelle === undefined && { 'aria-label': 'Voir l’itinéraire' }),
        }
      : { className: apparence === 'pastille' ? CLASSES_ZONE_PASTILLE : CLASSES_LIEN };
  const texte = libelle ?? (apparence === 'surMarque' ? 'Itinéraire' : 'Voir l’itinéraire');
  const contenu =
    apparence === 'pastille' ? (
      <span className={CLASSES_PASTILLE_SUR_MARQUE}>
        {texte}
        <ArrowUpRight aria-hidden="true" className="size-3.5" />
      </span>
    ) : (
      <>
        {texte}
        <ArrowUpRight aria-hidden="true" className="size-4" />
      </>
    );
  const lien = (application: 'plans' | 'google') =>
    lienItineraire(vers, application, aPiedDepuis, aPied ?? aPiedDepuis !== undefined);

  if (!appareil.startsWith('iphone')) {
    return (
      <a href={lien('google')} target="_blank" rel="noopener" {...proprietes}>
        {contenu}
      </a>
    );
  }
  return (
    <>
      <button type="button" onClick={() => setOuverte(true)} {...proprietes}>
        {contenu}
      </button>
      <Feuille ouverte={ouverte} surChangement={setOuverte} titre="Ouvrir l’itinéraire avec">
        <ul className="flex flex-col gap-1">
          {APPLICATIONS.map(({ application, nom, detail, Icone }) => (
            <li key={application}>
              <a
                href={lien(application)}
                target="_blank"
                rel="noopener"
                onClick={() => setOuverte(false)}
                className={CLASSES_LIGNE}
              >
                <span className="flex size-touch flex-none items-center justify-center rounded-md bg-primary-soft">
                  <Icone aria-hidden="true" className="size-5.5 text-primary" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-base font-medium">{nom}</span>
                  <span className="text-xs text-muted-foreground">{detail}</span>
                </span>
                <ChevronRight aria-hidden="true" className="size-5 text-muted-foreground" />
              </a>
            </li>
          ))}
        </ul>
      </Feuille>
    </>
  );
}
