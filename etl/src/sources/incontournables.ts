// Commande `pnpm etl incontournables` (D129, docs/04-traitement-donnees.md § 4.6 quinquies) : recharge
// `regles/incontournables.csv` dans `lieu_incontournable`. Fichier du dépôt, rien à télécharger : toujours
// rechargé (moins d'une seconde), après `rattachements` (une fiche fusionnée ne peut pas être dans la liste).
import { fileURLToPath } from 'node:url';
import {
  FICHIER_INCONTOURNABLES,
  lireFichesCitees,
  lireIncontournables,
  remplacerIncontournables,
  verifierIncontournables,
} from '../chargement/incontournables';
import { executerSource } from '../chargement/execution';
import { lireConfig, resoudreDossierDonnees } from '../config';
import { creerPool, enTransaction } from '../db';

export async function traiterIncontournables(): Promise<void> {
  const config = lireConfig();
  const dossierDonnees = resoudreDossierDonnees(config.DOSSIER_DONNEES);
  const pool = creerPool(config.BDD_URL_ETL);
  try {
    await executerSource({ pool, dossierDonnees }, 'incontournables', async (suivi) => {
      const lignes = await lireIncontournables(fileURLToPath(FICHIER_INCONTOURNABLES));
      suivi.lecture = { lues: lignes.length, rejets: [] };
      suivi.chargees = await enTransaction(pool, async (client) => {
        const fiches = await lireFichesCitees(
          client,
          lignes.map((l) => l.cle),
        );
        const bilan = verifierIncontournables(lignes, fiches);
        if (bilan.erreurs.length > 0) {
          throw new Error(`Liste des incontournables refusée : ${bilan.erreurs.join(' ; ')}`);
        }
        if (bilan.sansGare.length > 0) {
          suivi.remarques.push(
            `${bilan.sansGare.length} lieux sans gare à pied, gardés mais pas affichés : ${bilan.sansGare.join(', ')}`,
          );
        }
        return remplacerIncontournables(client, bilan.aCharger);
      });
      return 'SUCCES';
    });
  } finally {
    await pool.end();
  }
}
