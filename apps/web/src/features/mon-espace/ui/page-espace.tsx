import { Award, Heart, Leaf, Mountain, Plus, Route, Smartphone, TrainFront } from 'lucide-react';
import { BADGES_EXEMPLE, FAVORIS_EXEMPLE, PARCOURS_EXEMPLE, TEXTES_MON_ESPACE } from '../contenu';

const T = TEXTES_MON_ESPACE.espace;
const ICONES_BADGES = { badge: Award, train: TrainFront, nature: Mountain } as const;

function Titre({ texte, compte }: { texte: string; compte: string }) {
  return (
    <div className="flex items-baseline justify-between px-0.5">
      <h2 className="font-display text-xl font-bold">{texte}</h2>
      <span className="text-sm text-hero-muted">{compte}</span>
    </div>
  );
}

/** Page 1 de l'aperçu : Mon espace, avec des données d'exemple (maquette Mon-Espace-Parcours). */
export function PageEspace() {
  return (
    <div className="flex flex-col gap-5.5 px-4 pt-5 pb-16 safe-top">
      <div className="flex flex-col gap-1.5">
        <h1 className="font-display text-3xl font-extrabold tracking-tight">{T.titre}</h1>
        <span className="flex items-center gap-1.5 text-sm text-hero-muted">
          <Smartphone className="size-4 flex-none" />
          {T.sansCompte}
        </span>
      </div>
      <div className="flex gap-2">
        <div className="flex flex-1 flex-col gap-0.5 rounded-xl bg-eco-soft p-3.5 text-eco">
          <Leaf className="size-5" />
          <strong className="mt-1 font-display text-2xl font-extrabold">{T.co2}</strong>
          <span className="text-sm font-semibold">{T.co2Libelle}</span>
        </div>
        <div className="flex flex-1 flex-col gap-0.5 rounded-xl bg-carte-sur-marque-bg p-3.5">
          <TrainFront className="size-5" />
          <strong className="mt-1 font-display text-2xl font-extrabold text-sortie-bg">
            {T.sorties}
          </strong>
          <span className="text-sm text-hero-muted">{T.sortiesLibelle}</span>
        </div>
      </div>
      <section className="flex flex-col gap-2.5">
        <Titre texte={T.parcours} compte={String(PARCOURS_EXEMPLE.length)} />
        {PARCOURS_EXEMPLE.map((p) => (
          <div
            key={p.nom}
            className="flex items-center gap-3 rounded-xl bg-carte-sur-marque-bg px-3.5 py-3"
          >
            <span className="flex size-10 flex-none items-center justify-center rounded-lg bg-hero-tile">
              <Route className="size-5" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="font-bold">{p.nom}</span>
              <span className="text-sm text-hero-muted">{p.detail}</span>
            </span>
            <span
              className={
                p.faisable
                  ? 'flex h-6.5 flex-none items-center rounded-pill bg-eco-soft px-2.5 text-xs font-bold text-eco'
                  : 'flex h-6.5 flex-none items-center rounded-pill bg-hero-tile px-2.5 text-xs font-bold'
              }
            >
              {p.etat}
            </span>
          </div>
        ))}
        <div className="flex h-12 items-center justify-center gap-2 rounded-xl border-[1.5px] border-dashed border-hero-tile font-bold">
          <Plus className="size-4.5" />
          {T.creer}
        </div>
      </section>
      <section className="flex flex-col gap-2.5">
        <Titre texte={T.favoris} compte={String(FAVORIS_EXEMPLE.length)} />
        {FAVORIS_EXEMPLE.map((f) => (
          <div
            key={f.nom}
            className="flex h-21 items-center gap-3 rounded-xl bg-carte-sur-marque-bg px-3.5"
          >
            <span className="flex size-12 flex-none items-center justify-center rounded-lg bg-hero-tile">
              <TrainFront className="size-6" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="leading-tight font-bold">{f.nom}</span>
              <span className="text-sm text-hero-muted">{f.detail}</span>
            </span>
            <span className="flex size-10 flex-none items-center justify-center rounded-pill bg-hero-tile">
              <Heart className="size-4.5 fill-current" />
            </span>
          </div>
        ))}
      </section>
      <section className="flex flex-col gap-2.5">
        <Titre texte={T.badges} compte={T.badgesCompte} />
        <div className="flex gap-2">
          {BADGES_EXEMPLE.map((b) => {
            const Icone = ICONES_BADGES[b.icone];
            return (
              <div
                key={b.nom}
                className="flex min-w-0 flex-1 flex-col gap-1.5 rounded-xl bg-carte-sur-marque-bg p-3"
              >
                <span
                  className={
                    b.progression === null
                      ? 'flex size-10 items-center justify-center rounded-pill bg-sortie-bg text-sortie-foreground'
                      : 'flex size-10 items-center justify-center rounded-pill bg-hero-tile'
                  }
                >
                  <Icone className="size-5" />
                </span>
                <span className="text-sm leading-tight font-bold">{b.nom}</span>
                <span className="text-xs leading-snug text-hero-muted">{b.detail}</span>
                {b.progression !== null && (
                  <span className="mt-1 h-1.5 overflow-hidden rounded-pill bg-hero-tile">
                    <span
                      className="block h-full bg-sortie-bg"
                      style={{ width: `${b.progression}%` }}
                    />
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
