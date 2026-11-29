// Point d'entrée : pnpm etl <source|all> [--force] [--hors-ligne]
// (dans Docker : docker compose run --rm etl <source|all>). Code retour 0 = succès ou ignoré.
import { journal } from '@tourisme/commun';
import { AIDE, lireArguments, type Source } from './arguments';
import { lireConfig } from './config';
import { traiterCommunes } from './sources/communes';
import { traiterContours } from './sources/contours';
import { traiterDatatourisme } from './sources/datatourisme';
import { traiterDescriptions } from './sources/descriptions';
import { traiterDescriptionsWikipedia } from './sources/descriptions-wikipedia';
import { traiterGares } from './sources/gares';
import { traiterGtfsSncf } from './sources/gtfs-sncf';
import { traiterIncontournables } from './sources/incontournables';
import { traiterLiaisons } from './sources/liaisons';
import { traiterOsm } from './sources/osm';
import { traiterPhotos } from './sources/photos';
import { traiterRattachements } from './sources/rattachements';
import { traiterTransportLocal } from './sources/transport-local';
import { traiterRegles } from './sources/regles';
import { traiterSources } from './sources/registre';

type Traitement = (options: { force: boolean; horsLigne: boolean }) => Promise<void>;

// Rempli au fil des étapes : E02 (sources, gares), E03 (gtfs_sncf), D038 (communes), E04 (liaisons),
// E05 (contours, regles, datatourisme, osm), E06 (rattachements), E07 (transport_local), D100 (photos), D105 (descriptions), D123 (descriptions_wikipedia), D129 (incontournables)…
const TRAITEMENTS: Partial<Record<Source, Traitement>> = {
  sources: traiterSources,
  communes: traiterCommunes,
  contours: traiterContours,
  gares: traiterGares,
  gtfs_sncf: traiterGtfsSncf,
  liaisons: traiterLiaisons,
  regles: traiterRegles,
  datatourisme: traiterDatatourisme,
  osm: traiterOsm,
  rattachements: traiterRattachements,
  incontournables: traiterIncontournables,
  photos: traiterPhotos,
  descriptions: traiterDescriptions,
  descriptions_wikipedia: traiterDescriptionsWikipedia,
  transport_local: traiterTransportLocal,
};

async function executer(argv: readonly string[]): Promise<number> {
  const commande = lireArguments(argv);

  if (commande.type === 'aide') {
    process.stdout.write(AIDE);
    return 0;
  }
  if (commande.type === 'erreur') {
    journal.erreur(commande.message, { aide: 'pnpm etl --help' });
    return 1;
  }

  lireConfig();
  for (const cible of commande.cibles) {
    const traitement = TRAITEMENTS[cible];
    if (!traitement) {
      // Un traitement absent est un échec : un succès silencieux tromperait la planification.
      journal.erreur('Traitement pas encore disponible', { source: cible });
      return 1;
    }
    journal.info('Début du traitement', { source: cible });
    await traitement({ force: commande.force, horsLigne: commande.horsLigne });
    journal.info('Fin du traitement', { source: cible });
  }
  return 0;
}

try {
  process.exitCode = await executer(process.argv.slice(2));
} catch (erreur) {
  journal.erreur(erreur instanceof Error ? erreur.message : 'Erreur inattendue');
  process.exitCode = 1;
}
