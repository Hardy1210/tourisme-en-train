import { ArrowRight, Footprints, MapPinOff, X } from 'lucide-react';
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
import { cn } from '@/lib/classes';
import { formaterDistance, formaterDureeEstimee } from '@/lib/geo/formats';

// Mini-fiches de la carte d'Explorer (maquette Popups-Style-Onglet, Hardy, 01/12) : fond violet de la marque, comme
// les cartes de l'onglet Lieux. Lieu : ✕ en haut à droite, rond jaune en bas à droite qui ouvre sa fiche ; gare :
// billet violet (G2), bouton jaune « Voir la sortie ». Pas de ⓘ de crédit : il est sur la fiche du lieu (D103).

/** Place de la mini-fiche : juste au-dessus de la feuille, qu'elle suit (D072) ; cachée feuille tout en haut. */
function Cadre({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <div className="pointer-events-none absolute inset-x-3 top-(--en-tete-hauteur) bottom-0 lg:top-0 max-lg:in-data-[feuille=plein]:hidden">
      <section
        aria-label={titre}
        className="pointer-events-auto absolute inset-x-0 top-[calc(var(--resultats-haut)-2rem)] flex -translate-y-full overflow-hidden rounded-carte bg-hero-bg text-hero-foreground shadow-float transition-[top] duration-(--duree-feuille) ease-feuille"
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

/** ✕ dans un petit rond translucide (maquette), au centre d'une zone de toucher de 44 px, en haut à droite. */
function Fermer({ surFermeture }: { surFermeture: () => void }) {
  return (
    <button
      type="button"
      aria-label="Fermer"
      onClick={surFermeture}
      className="-mt-1.5 -mr-1.5 flex size-touch flex-none cursor-pointer items-center justify-center"
    >
      <span className="flex size-7.5 items-center justify-center rounded-pill bg-hero-tile text-hero-foreground">
        <X aria-hidden="true" className="size-4" />
      </span>
    </button>
  );
}

/** Pastille de catégorie : icône et libellé, aux couleurs de sa catégorie, comme partout ailleurs (Hardy, 01/12). */
function PastilleCategorie({ categorie }: { categorie: Categorie }) {
  const { libelle, classeFond, classeTexte } = APPARENCE_CATEGORIE[categorie];
  return (
    <span
      className={cn(
        'inline-flex h-6 items-center gap-1 self-start rounded-pill px-2 text-xs font-bold whitespace-nowrap',
        classeFond,
        classeTexte,
      )}
    >
      <IconeCategorie categorie={categorie} className="size-3.5" />
      {libelle}
    </span>
  );
}

/**
 * Une seule ligne, en petit pour que le texte complet tienne (« ≈ 26 min à pied · 2,0 km »), l'icône de pas collée
 * au texte ; trop longue, elle finit par « … » (Hardy, 01/12).
 */
const LigneAPied = ({ children }: { children: ReactNode }) => (
  <p className="tabular flex min-w-0 items-center gap-1 text-xs text-hero-muted">
    <Footprints aria-hidden="true" className="size-3.5 flex-none" />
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
              className="size-full items-start justify-start overflow-hidden bg-vignette-sur-marque-bg pt-3.5"
              classeIcone="-ml-5 size-24 flex-none text-hero-foreground opacity-35"
            />
          ) : (
            <span className="block size-full bg-vignette-sur-marque-bg" />
          )}
        </span>
      </span>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 py-2 pl-1.5">
        {lieu ? (
          <>
            <PastilleCategorie categorie={lieu.categorie} />
            <h3 className="line-clamp-2 text-md leading-tight font-bold">{lieu.nom}</h3>
            {trajet}
          </>
        ) : (
          <>
            <Squelette className="h-6 w-20 rounded-pill" />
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
            {formaterDureeEstimee(lieu.dureeMarcheMin)} à pied · {formaterDistance(lieu.distanceM)}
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
              {formaterDureeEstimee(gare.dureeMarcheMin)} à pied de la gare de {gare.nom}
            </LigneAPied>
          ) : (
            lieu?.commune && <p className="truncate text-xs text-hero-muted">{lieu.commune}</p>
          )
        }
      />
    </Cadre>
  );
}

/**
 * Mini-fiche d'une gare de destination (maquette Popups-Style-Onglet, « G2 billet violet ») : le nom et la durée en
 * jaune, les lieux à pied et leurs catégories, puis le talon du billet (pointillés et deux encoches) et le bouton
 * jaune « Voir la sortie ».
 */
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
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-col gap-3 pt-3.5 pr-2 pb-3.5 pl-4">
          <div className="flex items-start gap-2.5">
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-xs text-hero-muted">Train direct vers</span>
              <h3 className="truncate font-display text-2xl leading-none font-extrabold">
                {d.titre}
              </h3>
            </div>
            <p className="tabular flex flex-none flex-col items-end gap-0.5 pt-0.5">
              <strong className="font-display text-2xl leading-none font-extrabold text-sortie-bg">
                {formaterDuree(d.dureeMin)}
              </strong>
              <span className="text-xs text-hero-muted">
                {d.nbTrains} {motTrainsParJour(d.nbTrains)}
              </span>
            </p>
            <Fermer surFermeture={surFermeture} />
          </div>
          {avecLieux ? (
            <>
              <p className="tabular text-sm font-bold">
                {formaterNombreLieux(nombre)} à pied de la gare
              </p>
              <PastillesCategories lieuxParCategorie={d.lieuxParCategorie} />
            </>
          ) : (
            !d.lieuxCharges && (
              <p className="flex items-center gap-1.5 text-sm text-hero-muted">
                <MapPinOff aria-hidden="true" className="size-4 flex-none" />
                Hors région · trains seulement
              </p>
            )
          )}
        </div>
        {/* Talon du billet : pointillés et deux encoches à la couleur de la carte. */}
        <div
          aria-hidden="true"
          className="relative mx-4 border-t-2 border-dashed border-pointilles-sur-marque"
        >
          <span className="absolute top-[-0.625rem] -left-6.5 size-4.5 rounded-pill bg-map-land" />
          <span className="absolute top-[-0.625rem] -right-6.5 size-4.5 rounded-pill bg-map-land" />
        </div>
        <div className="px-4 pt-3 pb-3.5">
          <Bouton variante="sortie" asChild className="w-full">
            <Link href={lien}>
              Voir la sortie
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </Bouton>
        </div>
      </div>
    </Cadre>
  );
}
