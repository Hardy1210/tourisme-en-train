'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { type AdresseYAller, lienYAller, lireAdresseYAller, lireLieuAPied } from './adresse';

/**
 * L'adresse de la page, lue et changée dans l'URL : le seul état de la page. Remplace l'entrée d'historique :
 * « Retour » ramène à l'écran d'avant (la fiche du lieu), pas à l'horaire d'avant.
 */
export function useAdresseYAller() {
  const routeur = useRouter();
  const url = useSearchParams();
  const adresse = lireAdresseYAller(url);
  /** Adresse à pied (D132) : le lieu seul. */
  const lieuAPied = adresse === null ? lireLieuAPied(url) : null;

  /** Un autre train ; une autre date, qui oublie le train choisi. */
  const changer = (modification: { aller: number } | { date: string | null }) => {
    if (adresse === null) return;
    const suite: AdresseYAller =
      'aller' in modification
        ? { ...adresse, aller: modification.aller }
        : { ...adresse, date: modification.date, aller: null };
    routeur.replace(lienYAller(suite), { scroll: false });
  };

  return { adresse, lieuAPied, changer };
}
