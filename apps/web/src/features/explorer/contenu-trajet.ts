// Textes de la barre du trajet et de la feuille « Où allez-vous ? » (D084). Seul fichier à modifier pour
// corriger un texte : la logique (`recherche-destination.ts`) et l'écran n'en contiennent aucun.

export const TEXTES_TRAJET = {
  /** Partie destination de la barre, sans recherche. */
  ouAller: 'Où allez-vous ?',
  /** Nom accessible de la barre : « Trajet : Ma position, vers Où allez-vous ? ». */
  trajet: (depart: string, destination: string) => `Trajet : ${depart}, vers ${destination}`,
  modifierDepart: (depart: string) => `Départ : ${depart}, modifier`,
  modifierDestination: (destination: string) => `Destination : ${destination}, modifier`,
  effacer: 'Effacer la recherche',
  titreFeuille: 'Où allez-vous ?',
  champ: 'Nom de la destination',
  /** « 2 destinations sur 101 » sous le champ. */
  compte: (trouvees: number, total: number) =>
    `${trouvees} destination${trouvees > 1 ? 's' : ''} sur ${total}`,
  afficher: (nombre: number) =>
    nombre > 1 ? `Afficher les ${nombre} destinations` : 'Afficher la destination',
  /** Ligne d'une destination trouvée : « Gare Beaune · 45 trains/jour ». */
  ligneGare: (gare: string, trains: number) => `Gare ${gare} · ${trains} trains/jour`,
  aucune: (recherche: string) => `Aucune destination « ${recherche} » avec ces filtres`,
  aucuneTexte:
    'Vérifiez l’orthographe, ou effacez les filtres pour chercher dans toutes les destinations.',
  effacerFiltres: 'Effacer les filtres',
  chargement: 'Les destinations arrivent…',
  /** Page « Trajet » sans départ utilisable : aucune destination n'arrivera avant ce choix. */
  choisirDepart: 'Choisissez d’abord une gare de départ.',
  // Page « Trajet » du téléphone (D085).
  titrePage: 'Trajet',
  /** Page du départ seul, sur l'écran Lieux. */
  titrePageDepart: "D'où partez-vous ?",
  retour: 'Retour',
  champDepart: 'Départ',
  /** Barre sur deux lignes (D115) : étiquettes devant le départ et l'arrivée. */
  etiquetteDepart: 'Départ',
  etiquetteArrivee: 'Arrivée',
  champDestination: 'Destination',
  indicationDestination: 'Où allez-vous ?',
  indicationDepart: 'Ville ou gare de départ',
  effacerChamp: 'Effacer le texte',
  /** ⇅ de la page « Trajet » (D117). */
  inverser: 'Inverser le départ et la destination',
  depuis: 'En train direct depuis',
  voirToutes: 'Voir toutes les destinations',
  plusProches: 'Les plus proches en train',
  aucunTrain: 'Aucune destination en train direct avec ces filtres.',
  maPosition: 'Ma position',
  /** Départ choisi, dans la barre d'Explorer : « Gare de Dijon ». */
  gareDe: (gare: string) => `Gare de ${gare}`,
  /** Départ du bouton de Lieux et de la page du départ : la gare d'où partent les trains. */
  auDepartDe: (gare: string) => `Au départ de ${gare}`,
  /** Départ pas encore connu. */
  choisirVille: 'Choisir une ville',
  garesProches: 'Gares proches de vous',
  /** Sans position connue, à la place des gares proches. */
  garesRegion: 'Grandes gares de la région',
  autreVille: 'Une autre ville',
  impossible: (depart: string, destination: string) =>
    `Pas de train direct de ${depart} à ${destination} : choisissez une autre destination.`,
} as const;
