// Hardy, 30/11 (maquette Y3) : sur un réseau lent, les écrans ne sautent pas quand les réponses arrivent. Mesure
// du navigateur : la somme des décalages de mise en page (CLS), « bonne » sous 0,1. Toutes les réponses de l'API
// arrivent 1,5 s après la page. Échantillon (db/echantillon/), position au centre de Dijon.
import { expect, test, type Page } from './test';
import { couperLeReseau } from './outils';

const PIXEL =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';

test.use({ geolocation: { latitude: 47.3233, longitude: 5.0272 }, permissions: ['geolocation'] });

test.beforeEach(async ({ context, baseURL, page }) => {
  await couperLeReseau(context, baseURL);
  await page.addInitScript(() => {
    const fenetreJs = window as unknown as { decalage: number };
    fenetreJs.decalage = 0;
    new PerformanceObserver((liste) => {
      for (const entree of liste.getEntries() as (PerformanceEntry & {
        value: number;
        hadRecentInput: boolean;
      })[]) {
        if (!entree.hadRecentInput) fenetreJs.decalage += entree.value;
      }
    }).observe({ type: 'layout-shift', buffered: true });
  });
  // Les photos (Wikimedia, DATAtourisme) arrivent 2 s après la page : une image de 1 × 1 px suffit à le mesurer.
  await page.route(
    (url) => !url.href.startsWith(baseURL ?? ''),
    async (requete) => {
      if (requete.request().resourceType() !== 'image') return requete.fallback();
      await new Promise((fin) => setTimeout(fin, 2000));
      await requete.fulfill({ contentType: 'image/png', body: Buffer.from(PIXEL, 'base64') });
    },
  );
  await page.route('**/api/**', async (requete) => {
    await new Promise((fin) => setTimeout(fin, 1500));
    await requete.fallback();
  });
});

async function decalage(page: Page) {
  // Les photos arrivent 2 s après la page : on attend qu'elles soient là.
  await page.waitForTimeout(2500);
  return page.evaluate(() => (window as unknown as { decalage: number }).decalage);
}

const ECRANS = [
  ['Explorer', '/?date=2026-11-18', 'Voir la sortie'],
  ['Lieux', '/lieux?date=2026-11-18', 'Voir tout'],
  ['fiche destination', '/destinations/EX000002?depuis=EX000001&date=2026-11-18', 'Exemple - '],
  [
    'fiche d’un lieu',
    '/lieux/echantillon-ECH_L14?depuis=EX000001&date=2026-11-18',
    'Y aller en train',
  ],
] as const;

for (const [nom, chemin, attendu] of ECRANS) {
  test(`réseau lent : ${nom} ne saute pas quand les réponses arrivent`, async ({ page }) => {
    await page.goto(chemin);
    await expect(page.getByText(attendu).first()).toBeVisible({ timeout: 15000 });
    const valeur = await decalage(page);
    console.log(`CLS ${nom} : ${valeur.toFixed(3)}`);
    expect(valeur).toBeLessThan(0.1);
  });
}
