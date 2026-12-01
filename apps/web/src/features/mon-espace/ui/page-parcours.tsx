import { Check, ChevronLeft, Landmark, Sparkles, TrainFront } from 'lucide-react';
import { cn } from '@/lib/classes';
import { PLAN_EXEMPLE, TEXTES_MON_ESPACE } from '../contenu';

const T = TEXTES_MON_ESPACE.parcours;

/** Page 2 de l'aperçu : un parcours jour par jour, avec des données d'exemple (maquette Mon-Espace-Parcours). */
export function PageParcours() {
  return (
    <div className="flex flex-col gap-3.5 px-4 pt-4.5 pb-16 safe-top">
      <div className="flex items-center gap-2.5">
        <span className="flex size-11 flex-none items-center justify-center rounded-pill bg-hero-tile">
          <ChevronLeft className="size-5" />
        </span>
        <span className="flex flex-col">
          <span className="text-xs font-bold tracking-wider text-hero-muted">{T.surTitre}</span>
          <span className="font-display text-2xl leading-tight font-extrabold">{T.titre}</span>
        </span>
      </div>
      <div className="flex rounded-pill bg-carte-sur-marque-bg p-1">
        <span className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-pill text-sm font-semibold text-hero-muted">
          <Sparkles className="size-4" />
          {T.propose}
        </span>
        <span className="flex h-9 flex-1 items-center justify-center rounded-pill bg-hero-foreground text-sm font-bold text-primary">
          {T.monChoix}
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm font-bold">{T.jours}</span>
        <div className="flex gap-2">
          {T.choixJours.map((j, i) => (
            <span
              key={j}
              className={cn(
                'flex h-8.5 items-center rounded-pill px-3 text-sm',
                i === T.joursChoisi
                  ? 'bg-sortie-bg font-bold text-sortie-foreground'
                  : 'bg-hero-tile font-semibold',
              )}
            >
              {j}
            </span>
          ))}
        </div>
        <span className="text-xs text-hero-muted">{T.conseil}</span>
      </div>
      <div className="flex items-center gap-2.5 rounded-xl bg-eco-soft px-3.5 py-3 text-eco">
        <Check className="size-4.5 flex-none" strokeWidth={2.4} />
        <span className="text-sm leading-snug font-bold">{T.tient}</span>
      </div>
      {PLAN_EXEMPLE.map((e) => {
        if (e.type === 'jour')
          return (
            <div key={e.titre} className="mt-1 flex items-baseline justify-between">
              <span className="font-display text-lg font-bold">{e.titre}</span>
              <span className="text-sm text-hero-muted">{e.compte}</span>
            </div>
          );
        if (e.type === 'train')
          return (
            <div key={e.texte} className="flex items-center gap-2 pl-14 text-sm text-hero-muted">
              <TrainFront className="size-4 flex-none" />
              {e.texte}
            </div>
          );
        return (
          <div key={e.nom} className={cn('flex items-start gap-2.5', e.raison && 'opacity-55')}>
            <span className="w-11.5 flex-none pt-0.5 font-display font-extrabold text-sortie-bg">
              {e.heure}
            </span>
            <span className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg bg-carte-sur-marque-bg px-3 py-2.5">
              <span className="flex size-7.5 flex-none items-center justify-center rounded-pill bg-hero-tile">
                <Landmark className="size-4" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-px">
                <span className="leading-tight font-bold">{e.nom}</span>
                <span className="text-xs text-hero-muted">{e.detail}</span>
                {e.raison && <span className="text-xs text-hero-muted">{e.raison}</span>}
              </span>
            </span>
          </div>
        );
      })}
    </div>
  );
}
