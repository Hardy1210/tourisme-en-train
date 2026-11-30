// Trajet de l'utilisateur à sa gare de départ (D096). Fonctions pures : aucune base, aucun réseau.
import { parametres } from '@/config/parametres';
import {
  distanceMarcheM,
  distanceParcourueM,
  dureeMarcheMin,
  dureeVeloMin,
} from '@/lib/geo/distances';
import {
  formaterDistance,
  formaterDistanceVolOiseau,
  formaterDureeEstimee,
} from '@/lib/geo/formats';

/**
 * Trajet jusqu'à la gare, une seule règle pour « Votre gare » et les gares proches (D096, D097) : durée à pied
 * si la gare est à `acces.rayonPiedM` au plus (mesurés avec le détour) ; au-delà, durée à vélo seulement si la
 * gare a un parking vélo, sa preuve, et jusqu'à `acces.rayonVeloM` avec le détour ; sinon la distance seule.
 */
export function accesGare(
  volOiseauM: number,
  parkingVelo: boolean,
): { dureeMarcheMin: number | null; dureeVeloMin: number | null; distance: string } {
  const aPied = distanceMarcheM(volOiseauM) <= parametres.acces.rayonPiedM;
  const aVelo =
    !aPied && parkingVelo && distanceParcourueM(volOiseauM, 'velo') <= parametres.acces.rayonVeloM;
  return {
    dureeMarcheMin: aPied ? dureeMarcheMin(volOiseauM) : null,
    dureeVeloMin: aVelo ? dureeVeloMin(volOiseauM) : null,
    distance: formaterDistance(volOiseauM),
  };
}

/**
 * Texte court des listes de gares proches, d'après `accesGare` : « ≈ 27 min à pied », « ≈ 17 min à vélo » ou la
 * distance « à vol d'oiseau » (D102). À vélo, `distance` se lit en dessous, en plus petit ; `aVelo` : la ligne affiche aussi « Parking
 * vélo à la gare », la preuve (D097).
 */
export function accesGareProche(
  volOiseauM: number,
  parkingVelo: boolean,
): { texte: string; distance: string | null; aVelo: boolean } {
  const {
    dureeMarcheMin: aPied,
    dureeVeloMin: aVelo,
    distance,
  } = accesGare(volOiseauM, parkingVelo);
  if (aPied !== null)
    return { texte: `${formaterDureeEstimee(aPied)} à pied`, distance: null, aVelo: false };
  if (aVelo !== null)
    return { texte: `${formaterDureeEstimee(aVelo)} à vélo`, distance, aVelo: true };
  return { texte: formaterDistanceVolOiseau(volOiseauM), distance: null, aVelo: false };
}

/**
 * Ligne d'accès à sa gare (« Votre gare », page « Y aller »), d'après `accesGare` : le mode, puis un texte fort et
 * un texte discret, « ≈ 12 min à pied » · « · 900 m », ou « 2,9 km » · « à vol d'oiseau » (D097, D102).
 */
export function ligneAcces(
  volOiseauM: number,
  parkingVelo: boolean,
): { mode: 'pied' | 'velo' | 'volOiseau'; fort: string; discret: string } {
  const acces = accesGare(volOiseauM, parkingVelo);
  if (acces.dureeMarcheMin !== null)
    return {
      mode: 'pied',
      fort: `${formaterDureeEstimee(acces.dureeMarcheMin)} à pied`,
      discret: `· ${acces.distance}`,
    };
  if (acces.dureeVeloMin !== null)
    return {
      mode: 'velo',
      fort: `${formaterDureeEstimee(acces.dureeVeloMin)} à vélo`,
      discret: `· ${acces.distance}`,
    };
  return { mode: 'volOiseau', fort: formaterDistance(volOiseauM), discret: "à vol d'oiseau" };
}

/**
 * « Parking vélo à la gare » sous le nom de « Votre gare » : seulement quand la gare se rejoint à vélo, dont le
 * parking est la preuve (D097). Sans distance connue (gare choisie à la main), jamais.
 */
export function parkingVeloUtile(volOiseauM: number | null, parkingVelo: boolean): boolean {
  return volOiseauM !== null && accesGare(volOiseauM, parkingVelo).dureeVeloMin !== null;
}

/** Applications de cartes proposées (D096) : Plans n'existe que sur iPhone. */
export type ApplicationCartes = 'plans' | 'google';

/**
 * Lien vers l'application de cartes. Sans `depuis` : la gare pour seule destination, le téléphone part de sa
 * propre position, que Wagoo ne met jamais dans le lien (règle 5). Avec `depuis` (la gare d'arrivée, page « Y
 * aller ») : le trajet **à pied** de ce point connu jusqu'au lieu, jamais en voiture. `aPied` sans `depuis` : à pied
 * depuis la position du téléphone, qu'il connaît seul (page « Y aller » à pied). Aucun calcul d'itinéraire
 * chez nous (règle 6).
 */
export function lienItineraire(
  arrivee: { lat: number; lon: number },
  application: ApplicationCartes,
  depuis?: { lat: number; lon: number },
  aPied: boolean = depuis !== undefined,
): string {
  const destination = `${arrivee.lat},${arrivee.lon}`;
  const origine = depuis && `${depuis.lat},${depuis.lon}`;
  const { apple, google } = parametres.itineraire;
  const lien = new URL(application === 'plans' ? apple : google);
  if (application === 'plans') {
    if (origine) lien.searchParams.set('saddr', origine);
    lien.searchParams.set('daddr', destination);
    if (aPied) lien.searchParams.set('dirflg', 'w');
  } else {
    lien.searchParams.set('api', '1');
    if (origine) lien.searchParams.set('origin', origine);
    lien.searchParams.set('destination', destination);
    if (aPied) lien.searchParams.set('travelmode', 'walking');
  }
  return lien.toString();
}
