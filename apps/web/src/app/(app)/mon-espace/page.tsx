// Mon espace : aperçu visuel, sans fonctionnalité réelle (D054, D137) ; les données affichées sont des exemples.
import type { Metadata } from 'next';
import { ApercuMonEspace } from '@/features/mon-espace/ui/apercu-mon-espace';

export const metadata: Metadata = { title: 'Mon espace' };

export default function PageMonEspace() {
  return <ApercuMonEspace />;
}
