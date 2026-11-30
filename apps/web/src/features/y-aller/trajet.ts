// Page « Y aller » : le train choisi, ses pastilles d'horaires, le retour. Calculs purs : ni horloge, ni réseau.
import type { Maintenant } from '@tourisme/commun';
import { parametres } from '@/config/parametres';
import { trainsAVenir } from '@/features/trains/presentation';
import type { ReponseTrains, Train } from '@/features/trains/schemas';

/** Le retour du trajet choisi : le dernier direct, le nombre de retours après l'arrivée, et la journée. */
export type BilanRetour = {
  dernier: Train | null;
  /** null tant qu'on ne le connaît pas (réponse gardée hors ligne avant son ajout, ou en chargement). */
  nombre: number | null;
  faisable: boolean;
};

export type EtatTrains =
  | { etat: 'chargement' }
  | { etat: 'erreur' }
  | { etat: 'aucun'; aujourdhui: boolean }
  | {
      etat: 'pret';
      aujourdhui: boolean;
      choisi: Train;
      pastilles: Train[];
      tous: Train[];
      retour: BilanRetour;
    };

const memeTrain = (a: Train, b: Train) => a.depart.s === b.depart.s;

/** Le train de l'adresse s'il est encore proposé (pas encore parti), sinon le premier proposé. */
export function trainChoisi(aller: readonly Train[], departS: number | null): Train | null {
  return aller.find((t) => t.depart.s === departS) ?? aller[0] ?? null;
}

/**
 * Pastilles d'horaires (maquette Y1) : les premiers trains proposés, qui ne bougent pas quand on en touche un ;
 * un train choisi plus loin (« Tous ») prend la dernière place, pour rester visible.
 */
export function pastillesAller(
  aller: readonly Train[],
  choisi: Train | null,
  nombre: number,
): Train[] {
  const premiers = aller.slice(0, nombre);
  if (choisi === null || premiers.some((t) => memeTrain(t, choisi))) return premiers;
  return [...premiers.slice(0, nombre - 1), choisi];
}

/** « HH:MM » à donner à l'API pour partir de ce train ; null après minuit, que « HH:MM » n'écrit pas. */
export const heureApi = (train: Train): string | null =>
  train.depart.lendemain ? null : train.depart.texte;

/**
 * « Faisable dans la journée » pour le train choisi : le dernier retour direct laisse le temps de la visite
 * (`journee.dureeVisiteMin`, jamais affiché) et de la marche aller et retour entre la gare et le lieu.
 */
export function faisableAvecTrain(
  arriveeS: number,
  dernierRetour: Train | null,
  marcheMin: number | null,
  visiteMin: number = parametres.journee.dureeVisiteMin,
): boolean {
  if (dernierRetour === null) return false;
  return dernierRetour.depart.s >= arriveeS + (visiteMin + 2 * (marcheMin ?? 0)) * 60;
}

/**
 * Les trains de la page, d'après deux réponses : `reponse` (la journée à partir de maintenant, ou toute la
 * journée un autre jour) et `reponseDuChoisi` (demandée à partir du train choisi, pour compter ses retours ;
 * inutile quand le choisi est le premier). Aujourd'hui, les trains partis disparaissent (D068).
 */
export function etatTrains(entree: {
  reponse: ReponseTrains | undefined;
  erreur: boolean;
  reponseDuChoisi: ReponseTrains | undefined;
  departChoisiS: number | null;
  maintenant: Maintenant;
  marcheMin: number | null;
}): EtatTrains {
  const { reponse, erreur, reponseDuChoisi, departChoisiS, maintenant, marcheMin } = entree;
  if (erreur) return { etat: 'erreur' };
  if (reponse === undefined) return { etat: 'chargement' };
  const aujourdhui = reponse.date === maintenant.dateDuJour;
  const trains = aujourdhui ? trainsAVenir(reponse, maintenant) : reponse;
  const choisi = trainChoisi(trains.aller, departChoisiS);
  if (choisi === null) return { etat: 'aucun', aujourdhui };
  const premier = trains.aller[0];
  const nombre =
    premier && memeTrain(premier, choisi) ? trains.nbRetours : (reponseDuChoisi?.nbRetours ?? null);
  return {
    etat: 'pret',
    aujourdhui,
    choisi,
    pastilles: pastillesAller(trains.aller, choisi, parametres.limites.pastillesHoraires),
    tous: trains.aller,
    retour: {
      dernier: trains.dernierRetour,
      nombre,
      faisable: faisableAvecTrain(choisi.arrivee.s, trains.dernierRetour, marcheMin),
    },
  };
}
