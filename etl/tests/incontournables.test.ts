// « Les incontournables » (D129) : vérification de la liste contre les fiches (fonction pure), et lecture
// du vrai fichier du dépôt. Chaque règle est testée en paire : le cas accepté et sa limite.
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  lireIncontournables,
  verifierIncontournables,
  type FicheConnue,
} from '../src/chargement/incontournables';

const fiche = (id: number, autre: Partial<FicheConnue> = {}): FicheConnue => ({
  id,
  cachee: false,
  aPiedDUneGare: true,
  ...autre,
});

describe('verifierIncontournables', () => {
  it('charge chaque fiche connue avec son rang, du plus visité au moins visité', () => {
    const bilan = verifierIncontournables(
      [
        { rang: 2, cle: 'b', nom: 'B' },
        { rang: 1, cle: 'a', nom: 'A' },
      ],
      new Map([
        ['a', fiche(10)],
        ['b', fiche(20)],
      ]),
    );
    expect(bilan).toEqual({
      aCharger: [
        { lieuId: 10, rang: 1 },
        { lieuId: 20, rang: 2 },
      ],
      erreurs: [],
      sansGare: [],
    });
  });

  it('refuse une fiche introuvable, et ne charge alors rien', () => {
    const bilan = verifierIncontournables(
      [
        { rang: 1, cle: 'a', nom: 'A' },
        { rang: 2, cle: 'inconnue', nom: 'Inconnue' },
      ],
      new Map([['a', fiche(10)]]),
    );
    expect(bilan.erreurs).toEqual(['rang 2 (Inconnue) : fiche introuvable (inconnue).']);
    expect(bilan.aCharger).toEqual([]);
  });

  it('refuse un rang utilisé deux fois / accepte des rangs distincts', () => {
    const fiches = new Map([
      ['a', fiche(10)],
      ['b', fiche(20)],
    ]);
    expect(
      verifierIncontournables(
        [
          { rang: 1, cle: 'a', nom: 'A' },
          { rang: 1, cle: 'b', nom: 'B' },
        ],
        fiches,
      ).erreurs,
    ).toEqual(['rang 1 (B) : rang déjà utilisé.']);
    expect(
      verifierIncontournables(
        [
          { rang: 1, cle: 'a', nom: 'A' },
          { rang: 3, cle: 'b', nom: 'B' },
        ],
        fiches,
      ).erreurs,
    ).toEqual([]);
  });

  it('refuse une même fiche à deux rangs', () => {
    expect(
      verifierIncontournables(
        [
          { rang: 1, cle: 'a', nom: 'A' },
          { rang: 2, cle: 'a', nom: 'A' },
        ],
        new Map([['a', fiche(10)]]),
      ).erreurs,
    ).toEqual(['rang 2 (A) : fiche déjà dans la liste.']);
  });

  it('refuse une fiche fusionnée ou cachée / accepte une fiche visible', () => {
    const lignes = [{ rang: 1, cle: 'a', nom: 'A' }];
    expect(
      verifierIncontournables(lignes, new Map([['a', fiche(10, { cachee: true })]])).erreurs,
    ).toHaveLength(1);
    expect(verifierIncontournables(lignes, new Map([['a', fiche(10)]])).erreurs).toEqual([]);
  });

  it('garde un lieu sans gare à pied, en le signalant, sans erreur', () => {
    const bilan = verifierIncontournables(
      [{ rang: 1, cle: 'a', nom: 'Vézelay' }],
      new Map([['a', fiche(10, { aPiedDUneGare: false })]]),
    );
    expect(bilan.erreurs).toEqual([]);
    expect(bilan.sansGare).toEqual(['rang 1 (Vézelay)']);
    expect(bilan.aCharger).toEqual([{ lieuId: 10, rang: 1 }]);
  });
});

describe('lireIncontournables', () => {
  it('lit le vrai fichier du dépôt : 36 lieux, rangs 1 à 36, chaque fiche une seule fois', async () => {
    const lignes = await lireIncontournables();
    expect(lignes.map((l) => l.rang)).toEqual(Array.from({ length: 36 }, (_, i) => i + 1));
    expect(new Set(lignes.map((l) => l.cle)).size).toBe(36);
  });

  it('refuse une ligne illisible : rang absent ou source inconnue de config/sources.json', async () => {
    const dossier = mkdtempSync(path.join(tmpdir(), 'incontournables-'));
    const chemin = path.join(dossier, 'liste.csv');
    writeFileSync(
      chemin,
      'rang;cle;nom;ville;source\n1;a;A;X;frequentation_bfc\n;b;B;X;frequentation_bfc\n3;c;C;X;inconnue\n',
    );
    const erreur = await lireIncontournables(chemin).catch((e: unknown) => e);
    expect(erreur).toBeInstanceOf(Error);
    expect((erreur as Error).message).toMatch(/ligne 3 : .* ; ligne 4 : .*sources\.json/);
  });

  it('accepte une ligne bien formée avec une source connue', async () => {
    const dossier = mkdtempSync(path.join(tmpdir(), 'incontournables-'));
    const chemin = path.join(dossier, 'liste.csv');
    writeFileSync(chemin, 'rang;cle;nom;ville;source\n1;a;A;X;frequentation_cotedor\n');
    await expect(lireIncontournables(chemin)).resolves.toEqual([{ rang: 1, cle: 'a', nom: 'A' }]);
  });
});
