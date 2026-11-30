import { ArrowRight, Footprints, MapPinOff, TrainFront, X } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Categorie } from '@tourisme/commun';
import { Bouton } from '@/components/ui/bouton';
import { Squelette } from '@/components/ui/squelette';
import {
  formaterDuree,
  formaterNombreLieux,
  motTrainsParJour,
  totalLieux,
} from '@/features/destinations/presentation';
import { PastillesCategories } from '@/features/destinations/ui/pastilles-categories';
import type { Destination } from '@/features/destinations/schemas';
import type { LieuResume } from '@/features/lieux/schemas';
import { useFicheLieu } from '@/features/lieux/hooks';
import { lienLieu } from '@/features/lieux/liens';
import { APPARENCE_CATEGORIE, IconeCategorie } from '@/features/lieux/ui/icone-categorie';
import { PhotoLieu } from '@/features/lieux/ui/photo-lieu';
import { formaterDistance, formaterDureeEstimee } from '@/lib/geo/formats';

// Mini-fiches de la carte d'Explorer (maquettes Popups-Retenus et Popups-Gare-Boutons V1, 30/11) : un lieu ou une
// gare, ✕ en haut à droite, un rond jaune en bas à droite qui ouvre sa fiche. Pas de ⓘ de crédit : il est sur
// la fiche du lieu (D103, Hardy, 30/11).

/** Place de la mini-fiche : juste au-dessus de la feuille, qu'elle suit (D072) ; cachée feuille tout en haut. */
function Cadre({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <div className="pointer-events-none absolute inset-x-3 top-(--en-tete-hauteur) bottom-0 lg:top-0 max-lg:in-data-[feuille=plein]:hidden">
      <section
        aria-label={titre}
        className="pointer-events-auto absolute inset-x-0 top-[calc(var(--resultats-haut)-2rem)] flex -translate-y-full overflow-hidden rounded-carte bg-surface-raised shadow-float transition-[top] duration-(--duree-feuille) ease-feuille"
      >
        {children}
      </section>
    </div>
  );
}

/** Le rond jaune de la maquette : ouvre la fiche ; son nom (« Voir le lieu ») reste lu par VoiceOver. */
function RondOuvrir({ lien, nom }: { lien: string; nom: string }) {
  return (
    <Bouton variante="sortie" forme="icone" asChild className="rounded-pill">
      <Link href={lien} aria-label={nom}>
        <ArrowRight aria-hidden="true" className="size-5" />
      </Link>
    </Bouton>
  );
}

/** ✕ dans un petit rond (maquette), au centre d'une zone de toucher de 44 px, en haut à droite. */
function Fermer({ surFermeture }: { surFermeture: () => void }) {
  return (
    <button
      type="button"
      aria-label="Fermer"
      onClick={surFermeture}
      className="-mt-1.5 -mr-1.5 flex size-touch flex-none cursor-pointer items-center justify-center"
    >
      <span className="flex size-7 items-center justify-center rounded-pill bg-primary-soft text-primary-soft-foreground">
        <X aria-hidden="true" className="size-4" />
      </span>
    </button>
  );
}

/** Pastille de catégorie de la maquette : icône et libellé. */
function PastilleCategorie({ categorie }: { categorie: Categorie }) {
  return (
    <span className="inline-flex items-center gap-1 self-start rounded-pill bg-primary-soft px-2 py-0.5 text-xs font-semibold text-primary-soft-foreground">
      <IconeCategorie categorie={categorie} className="size-3.5" />
      {APPARENCE_CATEGORIE[categorie].libelle}
    </span>
  );
}

/**
 * Une seule ligne, l'icône de pas collée au texte, au format des cartes de lieux (« ≈ 9 min · 626 m », l'icône dit
 * « à pied ») ; trop longue, elle finit par « … » (Hardy, 01/12).
 */
const LigneAPied = ({ children }: { children: ReactNode }) => (
  <p className="tabular flex min-w-0 items-center gap-1 text-sm text-muted-foreground">
    <Footprints aria-hidden="true" className="size-4 flex-none" />
    <span className="min-w-0 truncate">{children}</span>
  </p>
);

/**
 * Corps commun des mini-fiches de lieu : la vignette en arc bordée de jaune (`vignette-arc`, comme les lieux de
 * la fiche destination) ; sans photo, l'icône de la catégorie en grand et en transparence. Sa hauteur fixe donne
 * celle de la mini-fiche : le texte (catégorie sur une ligne, nom sur deux au plus, temps à pied sur une) tient
 * toujours dedans, l'arc ne bouge donc jamais (Hardy, 01/12).
 */
function CorpsLieu({
  lieu,
  cle,
  trajet,
  surFermeture,
}: {
  lieu: Pick<LieuResume, 'nom' | 'categorie' | 'photo'> | null;
  cle: string;
  /** « ≈ 16 min à pied · 1,2 km », ou la commune. */
  trajet: ReactNode;
  surFermeture: () => void;
}) {
  return (
    <>
      <span className="vignette-arc">
        <span className="vignette-arc-contenu">
          {lieu ? (
            <PhotoLieu
              photo={lieu.photo}
              nom={lieu.nom}
              categorie={lieu.categorie}
              format="vignette"
              className="size-full items-start justify-start bg-hero-bg p-3"
              classeIcone="size-16 text-hero-foreground opacity-40"
            />
          ) : (
            <span className="block size-full bg-hero-bg" />
          )}
        </span>
      </span>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 py-2 pl-1.5">
        {lieu ? (
          <>
            <PastilleCategorie categorie={lieu.categorie} />
            <h3 className="line-clamp-2 font-display text-md leading-tight font-extrabold">
              {lieu.nom}
            </h3>
            {trajet}
          </>
        ) : (
          <>
            <Squelette className="h-5 w-20 rounded-pill" />
            <Squelette className="h-5 w-36" />
            <Squelette className="h-4 w-28" />
          </>
        )}
      </div>
      <div className="flex flex-none flex-col items-end justify-between py-2 pr-2">
        <Fermer surFermeture={surFermeture} />
        <RondOuvrir lien={lienLieu(cle)} nom="Voir le lieu" />
      </div>
    </>
  );
}

export function MiniFicheLieu({
  lieu,
  surFermeture,
}: {
  lieu: LieuResume;
  surFermeture: () => void;
}) {
  return (
    <Cadre titre={lieu.nom}>
      <CorpsLieu
        lieu={lieu}
        cle={lieu.cle}
        surFermeture={surFermeture}
        trajet={
          <LigneAPied>
            {formaterDureeEstimee(lieu.dureeMarcheMin)} · {formaterDistance(lieu.distanceM)}
          </LigneAPied>
        }
      />
    </Cadre>
  );
}

/**
 * Mini-fiche d'un lieu touché parmi tous les lieux de la carte (D091) : la carte ne connaît que sa clé, le reste
 * arrive avec sa fiche. Le temps à pied est celui de sa gare la plus proche (Hardy, 30/11), sinon sa commune.
 */
export function MiniFicheLieuCarte({
  cle,
  surFermeture,
}: {
  cle: string;
  surFermeture: () => void;
}) {
  const fiche = useFicheLieu(cle);
  const lieu = fiche.data ?? null;
  const gare = lieu?.garesProches[0];
  return (
    <Cadre titre={lieu?.nom ?? 'Chargement…'}>
      <CorpsLieu
        lieu={lieu}
        cle={cle}
        surFermeture={surFermeture}
        trajet={
          gare ? (
            <LigneAPied>
              {formaterDureeEstimee(gare.dureeMarcheMin)} · gare de {gare.nom}
            </LigneAPied>
          ) : (
            lieu?.commune && (
              <p className="truncate text-sm text-muted-foreground">{lieu.commune}</p>
            )
          )
        }
      />
    </Cadre>
  );
}

/** Mini-fiche d'une gare de destination (maquette Popups-Gare-Boutons, V1 : rond jaune à droite). */
export function MiniFicheDestination({
  destination: d,
  lien,
  surFermeture,
}: {
  destination: Destination;
  lien: string;
  surFermeture: () => void;
}) {
  const nombre = totalLieux(d.lieuxParCategorie);
  const avecLieux = d.lieuxCharges && nombre > 0;
  return (
    <Cadre titre={d.titre}>
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-3">
        <div className="flex items-start gap-2.5">
          <span className="flex size-10 flex-none items-center justify-center rounded-md bg-hero-bg text-hero-foreground">
            <TrainFront aria-hidden="true" className="size-5" />
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <h3 className="truncate font-display text-lg leading-tight font-extrabold">
              {d.titre}
            </h3>
            <p className="tabular flex flex-wrap items-center gap-x-1.5 text-sm text-muted-foreground">
              <span className="rounded-pill bg-pastille-train-bg px-2 text-xs leading-5 font-bold text-pastille-train-texte">
                {formaterDuree(d.dureeMin)} direct
              </span>
              {d.nbTrains} {motTrainsParJour(d.nbTrains)}
            </p>
          </div>
          <Fermer surFermeture={surFermeture} />
        </div>
        {avecLieux && (
          <p className="tabular text-sm font-semibold">
            {formaterNombreLieux(nombre)} à pied de la gare
          </p>
        )}
        {/* Une seule ligne : les catégories, ou « Hors région », puis le rond jaune. */}
        <div className="flex items-center justify-between gap-2">
          {avecLieux ? (
            <PastillesCategories lieuxParCategorie={d.lieuxParCategorie} />
          ) : !d.lieuxCharges ? (
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPinOff aria-hidden="true" className="size-4 flex-none" />
              Hors région · trains seulement
            </p>
          ) : (
            <span />
          )}
          <RondOuvrir lien={lien} nom="Voir la sortie" />
        </div>
      </div>
    </Cadre>
  );
}
