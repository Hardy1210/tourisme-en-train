import { Suspense } from 'react';
import { EcranYAller } from '@/features/y-aller/ui/ecran-y-aller';

// Suspense : l'écran lit l'URL (useSearchParams), connue seulement dans le navigateur.
export default function PageYAller() {
  return (
    <Suspense>
      <EcranYAller />
    </Suspense>
  );
}
