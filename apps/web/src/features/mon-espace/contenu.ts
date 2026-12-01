// Textes et DONNÉES D'EXEMPLE de l'aperçu « Mon espace » (maquette Mon-Espace-Parcours, D137).
// Rien ici ne vient de la base ni de l'utilisateur : l'écran le dit (« les données affichées sont des
// exemples »). Seul fichier à modifier pour changer un texte de cet aperçu.
import { marque } from '@/config/marque';

export const TEXTES_MON_ESPACE = {
  pages: ['Mon espace', 'Un parcours'] as const,
  aller: (page: string, numero: number, total: number) => `Page ${numero} sur ${total} : ${page}`,
  mention: 'Aperçu : les données affichées sont des exemples.',
  bientot: 'Bientôt',
  espace: {
    titre: 'Mon espace',
    sansCompte: 'Sans compte : tout reste sur ce téléphone.',
    co2: '−14,6 kg',
    co2Libelle: 'de CO₂ évités',
    sorties: '6',
    sortiesLibelle: 'sorties en train',
    parcours: 'Mes parcours',
    creer: 'Créer un parcours',
    favoris: 'Mes favoris',
    badges: 'Mes badges',
    badgesCompte: '1 sur 3',
    fenetreTitre: 'Votre espace arrive bientôt',
    fenetreTexte:
      'Composez vos parcours de lieux, voyez ce qui tient en 1, 2 ou 3 jours, gardez vos favoris et collectionnez des badges à chaque sortie en train. Sans compte, sur ce téléphone.',
  },
  parcours: {
    surTitre: 'MON PARCOURS',
    titre: 'Week-end à Beaune',
    propose: `Proposé par ${marque.nom}`,
    monChoix: 'Mon choix',
    jours: 'Combien de jours ?',
    choixJours: ['1 jour', '2 jours', '3 jours'] as const,
    joursChoisi: 1,
    conseil: 'Conseillé pour ces lieux : 2 jours au plus.',
    tient: '5 lieux sur 6 tiennent en 2 jours, retour compris.',
    fenetreTitre: 'Les parcours arrivent bientôt',
    fenetreTexte: `Choisissez vos lieux, ou partez de la proposition de ${marque.nom} : l'app calcule ce qui tient dans vos jours, avec les trains directs et le temps à pied.`,
  },
} as const;

export const PARCOURS_EXEMPLE = [
  {
    nom: 'Week-end à Beaune',
    detail: '6 lieux · 2 jours · sam. 6 déc.',
    etat: 'Faisable',
    faisable: true,
  },
  {
    nom: 'Dijon → Dole → Besançon',
    detail: '8 lieux · 3 jours conseillés',
    etat: '2 de trop',
    faisable: false,
  },
] as const;

export const FAVORIS_EXEMPLE = [
  { nom: 'Hôtel-Dieu - Hospices de Beaune', detail: 'Beaune · 18 min en train', type: 'lieu' },
  { nom: 'Dole', detail: 'Destination · 30 min en train', type: 'destination' },
] as const;

export const BADGES_EXEMPLE = [
  { nom: 'Première sortie', detail: 'Obtenu le 22 nov.', progression: null, icone: 'badge' },
  { nom: '5 gares', detail: '3 sur 5', progression: 60, icone: 'train' },
  { nom: 'Au vert', detail: '1 sortie nature sur 3', progression: 33, icone: 'nature' },
] as const;

export type EtapeExemple =
  | { type: 'train'; texte: string }
  | { type: 'jour'; titre: string; compte: string }
  | { type: 'lieu'; heure: string; nom: string; detail: string; raison?: string };

export const PLAN_EXEMPLE: readonly EtapeExemple[] = [
  { type: 'jour', titre: 'Jour 1 · sam. 6 déc.', compte: '3 lieux' },
  { type: 'train', texte: '08:07 Dijon → 08:25 Beaune' },
  {
    type: 'lieu',
    heure: '09:00',
    nom: 'Hôtel-Dieu - Hospices de Beaune',
    detail: '1 h 30 · 5 min à pied de la gare',
  },
  { type: 'lieu', heure: '10:45', nom: 'Moutarderie Fallot', detail: '1 h · à 900 m' },
  { type: 'lieu', heure: '14:00', nom: 'Château de Beaune', detail: '45 min · à 600 m' },
  { type: 'jour', titre: 'Jour 2 · dim. 7 déc.', compte: '2 lieux' },
  { type: 'lieu', heure: '10:00', nom: 'Remparts de Beaune', detail: '1 h · balade' },
  { type: 'lieu', heure: '11:30', nom: 'Musée du vin de Bourgogne', detail: '1 h · à 400 m' },
  { type: 'train', texte: 'Retour 17:12 → 17:30 · dernier direct 22:39' },
  {
    type: 'lieu',
    heure: '—',
    nom: 'Château du Clos de Vougeot',
    detail: '1 h 15 · autre gare (Vougeot)',
    raison: 'Ne tient pas : il manque 1 h 20 le jour 2.',
  },
];
