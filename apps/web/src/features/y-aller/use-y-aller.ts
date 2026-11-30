'use client';

// Page « Y aller » : rassemble ce que la page montre, à partir des demandes qui existent déjà (fiche de la
// destination, gare de départ, fiche du lieu, horaires). Une seule sortie, lue par l'écran ; les décisions sont
// dans `trajet.ts` (fonctions pures).
import { useFicheDestination } from '@/features/destinations/hooks';
import { useGare, useGaresProches } from '@/features/gares/hooks';
import { useFicheLieu } from '@/features/lieux/hooks';
import { usePosition } from '@/features/localisation/fournisseur-position';
import { useCommune } from '@/features/localisation/hooks';
import { useTrains } from '@/features/trains/hooks';
import { useMaintenant } from '@/lib/dates/use-maintenant';
import { ErreurClient } from '@/lib/http/client';
import type { AdresseYAller } from './adresse';
import { etatTrains, heureApi } from './trajet';

type Point = { lat: number; lon: number };

/** Ce qui empêche d'afficher la page : lien vers une gare ou un lieu inconnus, date hors des horaires, réseau. */
export type ProblemeYAller = 'introuvable' | 'date' | 'reseau';

function probleme(erreurs: readonly (Error | null)[]): ProblemeYAller | null {
  const erreur = erreurs.find((e) => e !== null);
  if (erreur === undefined) return null;
  const statut = erreur instanceof ErreurClient ? erreur.statut : 500;
  return statut === 404 ? 'introuvable' : statut === 400 ? 'date' : 'reseau';
}

export function useYAller(adresse: AdresseYAller) {
  const { depuis, vers, lieu: cleLieu, date } = adresse;
  // Un lieu dans la ville de départ (Dijon depuis Dijon) : pas de train à chercher (maquette Y10).
  const memeGare = depuis === vers;
  const destination = useFicheDestination(vers, memeGare ? null : depuis, date);
  const depart = useGare(depuis);
  const lieu = useFicheLieu(cleLieu ?? '', cleLieu !== null);

  // La position, seulement si elle est déjà connue : cette page ne la demande jamais.
  const { position } = usePosition(false);
  const point: Point | null =
    position.etat === 'trouvee' ? { lat: position.lat, lon: position.lon } : null;
  const proches = useGaresProches(point);
  const commune = useCommune(point);

  const marche = lieu.data?.garesProches.find((g) => g.uic === vers) ?? null;
  const maintenant = useMaintenant();
  const trains = useTrains(depuis, vers, date, { actif: !memeGare });
  const entree = {
    reponse: trains.data,
    erreur: trains.isError,
    departChoisiS: adresse.aller,
    maintenant,
    marcheMin: marche?.dureeMarcheMin ?? null,
  };
  // Un train choisi après le premier : ses retours se comptent avec une demande à partir de lui.
  const premiere = etatTrains({ ...entree, reponseDuChoisi: undefined });
  const heureChoisi =
    premiere.etat === 'pret' && premiere.choisi !== premiere.tous[0]
      ? heureApi(premiere.choisi)
      : null;
  const duChoisi = useTrains(depuis, vers, date, {
    depuis: heureChoisi,
    actif: heureChoisi !== null,
  });
  const etat =
    heureChoisi === null ? premiere : etatTrains({ ...entree, reponseDuChoisi: duChoisi.data });

  const gareDepart = depart.data;
  const gareArrivee = destination.data?.gare;
  const acces = proches.data?.gares.find((g) => g.uic === depuis);
  return {
    /** Le lieu visé, ou la gare d'arrivée sans lieu ; null en chargement. */
    titre: cleLieu === null ? (gareArrivee?.titre ?? null) : (lieu.data?.nom ?? null),
    /** Un lieu est visé : la marche et le lieu suivent la gare d'arrivée (aussi pendant le chargement). */
    vise: cleLieu !== null,
    probleme: probleme([destination.error, depart.error, lieu.error]),
    memeGare,
    vous:
      point === null
        ? null
        : {
            commune: commune.data?.commune ?? null,
            acces: acces ? { distanceM: acces.distanceM, parkingVelo: acces.parkingVelo } : null,
          },
    depart: gareDepart ? { nom: gareDepart.nom, lat: gareDepart.lat, lon: gareDepart.lon } : null,
    arrivee: gareArrivee
      ? { uic: gareArrivee.uic, nom: gareArrivee.titre, lat: gareArrivee.lat, lon: gareArrivee.lon }
      : null,
    lieu: lieu.data
      ? {
          nom: lieu.data.nom,
          commune: lieu.data.commune,
          lat: lieu.data.lat,
          lon: lieu.data.lon,
          marche: marche && { dureeMin: marche.dureeMarcheMin, distanceM: marche.distanceM },
        }
      : null,
    trains: etat,
    liaison: destination.data?.liaison ?? null,
    /** Heure de la réponse des horaires (hors ligne : « horaires de votre dernière visite »). */
    horairesRecusA: trains.dataUpdatedAt,
    reessayer: () => void trains.refetch(),
  };
}

export type YAller = ReturnType<typeof useYAller>;
