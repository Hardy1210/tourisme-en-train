import type { ReactNode } from 'react';
import { TEXTES_MON_ESPACE as T } from '../contenu';

/**
 * Une page de l'aperçu (D137) : le contenu d'exemple défile en hauteur sous un voile sombre, la fenêtre
 * « Bientôt » reste fixe au milieu. Ni le voile, ni la fenêtre, ni le contenu ne prennent les touchers :
 * on peut glisser partout, en hauteur comme de côté, et rien ne s'ouvre.
 */
export function CadreApercu({
  titre,
  fenetreTitre,
  fenetreTexte,
  children,
}: {
  titre: string;
  fenetreTitre: string;
  fenetreTexte: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-label={titre}
      className="relative h-full w-full flex-none snap-start snap-always overflow-hidden"
    >
      <div className="h-full overflow-y-auto overscroll-y-contain">
        <div aria-hidden="true" className="pointer-events-none select-none">
          {children}
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-overlay" />
      <div
        role="status"
        className="pointer-events-none absolute inset-x-5 top-1/2 flex -translate-y-1/2 flex-col items-center gap-2.5 rounded-xl bg-hero-bg px-5 pt-5.5 pb-5 text-center text-hero-foreground shadow-carte ring-1 ring-hero-tile"
      >
        <span className="flex h-7 items-center rounded-pill bg-sortie-bg px-3 text-xs font-extrabold tracking-wide text-sortie-foreground">
          {T.bientot}
        </span>
        <span className="font-display text-2xl leading-tight font-extrabold">{fenetreTitre}</span>
        <span className="text-sm leading-relaxed text-hero-muted">{fenetreTexte}</span>
        <span className="text-xs text-hero-muted">{T.mention}</span>
      </div>
    </section>
  );
}
