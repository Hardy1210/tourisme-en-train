import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { TEXTES_Y_ALLER as T } from '../contenu';

/**
 * « Voir la gare de Beaune · tous les trains, les autres lieux » (Hardy, 30/11) : une carte blanche en bas de la
 * page, vers la fiche destination ; le pied ne garde que le billet.
 */
export function LienGare({ nom, lien }: { nom: string; lien: string }) {
  return (
    <Link
      href={lien}
      className="flex min-h-touch items-center justify-between gap-2 rounded-carte bg-carte-bg px-4 py-3 text-sm text-carte-foreground shadow-carte hover:bg-surface-sunken"
    >
      <span>
        <strong className="font-semibold">{T.voirGare(nom)}</strong>{' '}
        <span className="text-muted-foreground">{T.voirGareDetail}</span>
      </span>
      <ChevronRight aria-hidden="true" className="size-4 flex-none text-muted-foreground" />
    </Link>
  );
}
