// Source unique de la marque (CLAUDE.md § 1). Le nom est provisoire : ne l'écrire nulle part ailleurs.
// L'URL de l'application n'est pas ici : c'est la variable URL_APP, lue côté serveur (D031).
export const marque = {
  nom: 'Wagoo',
  slogan: 'Trouvez votre sortie en 30 secondes, allez-y en train.',
  /** Écran de lancement (D112), au-dessus du nom de la région. */
  accroche: 'À quai, votre sortie commence.',
  description:
    'Ce que vous pouvez faire autour de vous, et comment y aller en train direct : lieux à visiter, trains aller et retour, transports sur place, CO₂ économisé.',
} as const;
