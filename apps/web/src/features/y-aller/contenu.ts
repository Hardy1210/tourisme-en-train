// Textes de la page « Y aller » (maquettes Architecture-Y-Aller-B et Etats-Y-Aller, 30/11). Seul fichier à
// modifier pour corriger un texte : la logique (`trajet.ts`) et l'écran n'en contiennent aucun.
import { marque } from '@/config/marque';

export const TEXTES_Y_ALLER = {
  surtitre: 'Y aller',
  partager: 'Partager',
  lienCopie: 'Lien copié',
  /** Texte envoyé avec le lien : « Hôtel-Dieu - Hospices de Beaune, en train depuis Dijon (Wagoo) ». */
  partage: (titre: string, depart: string) => `${titre}, en train depuis ${depart} (${marque.nom})`,
  vous: 'Vous',
  autourDe: (commune: string) => `Autour de ${commune}`,
  itineraireGare: 'Itinéraire jusqu’à la gare',
  votreGare: 'Votre gare',
  /** Sans position (lien partagé, position refusée, maquette Y6). */
  gareChoisie: 'Gare choisie',
  direct: 'direct',
  horairesPrevus: 'horaires prévus',
  tous: 'Tous',
  tousTitre: 'Trains directs',
  autreHoraire: (heure: string) => `Partir à ${heure}`,
  gareArrivee: 'Gare d’arrivée',
  leLieu: 'Le lieu',
  itinerairePied: 'Itinéraire à pied',
  retour: 'Retour',
  dernierDirect: (heure: string) => `Dernier direct ${heure}`,
  retoursApres: (nombre: number, heure: string) =>
    nombre === 0
      ? `Aucun retour direct après ${heure}`
      : `+ ${nombre} retour${nombre > 1 ? 's' : ''} après ${heure}`,
  chargement: 'On cherche les trains…',
  erreurTrains: 'Impossible de charger les trains',
  reessayer: 'Réessayer',
  plusAujourdhui: 'Plus de train direct aujourd’hui',
  pasCeJour: 'Pas de train direct ce jour-là',
  voirDemain: 'Voir demain',
  choisirDate: 'Choisir une date',
  /** Maquette Y10 : un lieu dans la ville de la gare de départ. */
  memeVille: 'Ce lieu est dans votre ville : pas besoin de train.',
  horsLigne: (heure: string) => `Hors ligne · horaires de votre dernière visite (${heure}).`,
  connexionBillet: 'Connexion nécessaire pour acheter le billet',
  acheter: 'Acheter mon billet',
  voirGare: (gare: string) => `Voir la gare de ${gare}`,
  voirGareDetail: 'tous les trains, les autres lieux',
  introuvable: 'Ce trajet n’existe pas ou plus',
  introuvableTexte: 'Retrouvez toutes les sorties possibles depuis l’écran Explorer.',
  dateIndisponible: 'Cette date n’est pas disponible',
  dateIndisponibleTexte: 'Les horaires de cette date ne sont pas encore connus.',
  revenirAujourdhui: 'Revenir à aujourd’hui',
  probleme: 'Un problème est survenu',
  problemeTexte: 'Réessayez dans un instant.',
} as const;
