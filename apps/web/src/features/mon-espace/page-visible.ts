// Page visible de l'aperçu « Mon espace » (D137) : calcul pur, à partir du défilement horizontal.

/** Numéro (0, 1…) de la page la plus visible ; 0 si la largeur n'est pas encore connue. */
export function pageVisible(defilementX: number, largeurPage: number, nombrePages: number): number {
  if (largeurPage <= 0 || nombrePages <= 0) return 0;
  const page = Math.round(defilementX / largeurPage);
  return Math.min(Math.max(page, 0), nombrePages - 1);
}
