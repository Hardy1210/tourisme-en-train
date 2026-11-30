// Adresse de la page « Y aller » : le seul état de la page (gares, lieu, date, train choisi), donc ce que
// « Partager » envoie. Jamais la position de l'utilisateur (règle 5).
import { z } from 'zod';
import { schemaCleLieu, schemaUic } from '@/lib/http/valider';

export type AdresseYAller = {
  depuis: string;
  vers: string;
  /** Lieu visé (fiche d'un lieu) ; null depuis Explorer : la page s'arrête à la gare d'arrivée. */
  lieu: string | null;
  /** null : aujourd'hui. */
  date: string | null;
  /** Départ du train choisi, en secondes GTFS ; null : le prochain. */
  aller: number | null;
};

const schemaAdresse = z.object({
  depuis: schemaUic,
  vers: schemaUic,
  lieu: schemaCleLieu.nullable(),
  date: z.iso.date().nullable(),
  aller: z
    .string()
    .regex(/^\d{1,6}$/)
    .transform(Number)
    .nullable(),
});

/** L'adresse lue dans l'URL ; null si elle est incomplète ou fausse (lien abîmé). */
export function lireAdresseYAller(url: URLSearchParams): AdresseYAller | null {
  const lue = schemaAdresse.safeParse({
    depuis: url.get('depuis'),
    vers: url.get('vers'),
    lieu: url.get('lieu'),
    date: url.get('date'),
    aller: url.get('aller'),
  });
  return lue.success ? lue.data : null;
}

/** `/y-aller?depuis=…&vers=…[&lieu=…][&date=…][&aller=…]`, dans cet ordre. */
export function lienYAller({
  depuis,
  vers,
  lieu = null,
  date = null,
  aller = null,
}: Pick<AdresseYAller, 'depuis' | 'vers'> & Partial<AdresseYAller>): string {
  const suite = new URLSearchParams({ depuis, vers });
  if (lieu !== null) suite.set('lieu', lieu);
  if (date !== null) suite.set('date', date);
  if (aller !== null) suite.set('aller', String(aller));
  return `/y-aller?${suite.toString()}`;
}

/** Page « Y aller » à pied depuis vous (D132) : le lieu seul, jamais la position (règle 5). */
export const lienYAllerAPied = (lieu: string): string =>
  `/y-aller?${new URLSearchParams({ lieu }).toString()}`;

/** Le lieu d'une adresse « à pied » (ni départ ni arrivée) ; null sinon. */
export function lireLieuAPied(url: URLSearchParams): string | null {
  if (url.has('depuis') || url.has('vers')) return null;
  const lu = schemaCleLieu.safeParse(url.get('lieu'));
  return lu.success ? lu.data : null;
}
