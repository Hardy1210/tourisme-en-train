'use client';

import { Check, Share2 } from 'lucide-react';
import { useState } from 'react';
import { Bouton } from '@/components/ui/bouton';
import { TEXTES_Y_ALLER as T } from '../contenu';

/**
 * « Partager » (maquette B) : la fenêtre de partage du téléphone quand il en a une (iPhone, Android), sinon le lien
 * copié. Le lien est l'adresse de la page : gares, lieu, date, train choisi, jamais la position (règle 5).
 */
export function BoutonPartager({ texte }: { texte: string }) {
  const [copie, setCopie] = useState(false);

  const partager = async () => {
    const url = window.location.href;
    if (typeof navigator.share === 'function') {
      // Fermer la fenêtre sans partager rejette la promesse : ce n'est pas une erreur.
      await navigator.share({ title: document.title, text: texte, url }).catch(() => undefined);
      return;
    }
    await navigator.clipboard
      .writeText(url)
      .then(() => setCopie(true))
      .catch(() => undefined);
  };

  return (
    <Bouton
      variante="secondaire"
      className="rounded-pill border-border px-3 font-semibold"
      onClick={() => void partager()}
    >
      {copie ? (
        <Check aria-hidden="true" className="size-4 text-primary" />
      ) : (
        <Share2 aria-hidden="true" className="size-4 text-primary" />
      )}
      <span aria-live="polite">{copie ? T.lienCopie : T.partager}</span>
    </Bouton>
  );
}
