// Parcours de la page « Y aller » (maquettes Architecture-Y-Aller-B et Etats-Y-Aller), sur l'échantillon
// (données d'exemple, db/echantillon/) : Dijon (EX000001) → Beaune (EX000002), le 18/11/2026, un autre jour que
// l'instant des tests (19/11) : toute la journée, 07:00 → 07:22 et 23:50 → 00:15 (+1) ; retours 07:10 et 18:44.
import { expect, test, type Page } from './test';
import { couperLeReseau } from './outils';

const HOSPICES = 'echantillon-ECH_L11';
const FICHE = `/lieux/${HOSPICES}?depuis=EX000001&date=2026-11-18`;
const Y_ALLER = `/y-aller?depuis=EX000001&vers=EX000002&lieu=${HOSPICES}&date=2026-11-18`;

const trajet = (page: Page) => page.getByRole('list', { name: 'Le trajet' });
const retour = (page: Page) => page.getByRole('region', { name: 'Retour' });

test.beforeEach(async ({ context, baseURL }) => {
  await couperLeReseau(context, baseURL);
});

test('la fiche d’un lieu → « Y aller en train » → le trajet jusqu’au lieu', async ({ page }) => {
  await page.goto(FICHE);
  await page.getByRole('link', { name: 'Y aller en train' }).click();
  await expect(page).toHaveURL(Y_ALLER);
  await expect(page.getByRole('heading', { level: 1, name: 'Exemple - Hospices' })).toBeVisible();

  // Sans position connue (Y6) : le trajet commence à la gare, sans « Vous ».
  await expect(trajet(page).getByText('Gare choisie')).toBeVisible();
  await expect(trajet(page).getByText('Vous', { exact: true })).toHaveCount(0);
  await expect(trajet(page).getByText('07:00 → 07:22')).toBeVisible();
  await expect(trajet(page).getByText(/horaires prévus/)).toBeVisible();
  await expect(trajet(page).getByText('Gare d’arrivée')).toBeVisible();
  await expect(trajet(page).getByRole('link', { name: /Itinéraire à pied/ })).toHaveAttribute(
    'href',
    /travelmode=walking/,
  );

  await expect(retour(page)).toContainText('Dernier direct 18:44');
  await expect(retour(page)).toContainText('+ 1 retour après 07:22');
  await expect(retour(page)).toContainText('Faisable dans la journée');
  await expect(page.getByRole('link', { name: /Acheter mon billet/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /Voir la gare de Beaune/ })).toHaveAttribute(
    'href',
    '/destinations/EX000002?depuis=EX000001&date=2026-11-18',
  );
});

test('un autre horaire : l’adresse le garde, le retour se recompte (Y8)', async ({ page }) => {
  await page.goto(Y_ALLER);
  await page.getByRole('button', { name: 'Partir à 23:50' }).click();
  await expect(page).toHaveURL(`${Y_ALLER}&aller=85800`);
  await expect(page.getByRole('button', { name: 'Partir à 23:50' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(trajet(page).getByText('23:50 → 00:15 (+1)')).toBeVisible();
  await expect(retour(page)).toContainText('Aucun retour direct après 00:15 (+1)');
  await expect(retour(page)).toContainText('Retour tôt, plutôt sur 2 jours');

  // L'adresse rouverte telle quelle (lien partagé) redonne le même train.
  await page.reload();
  await expect(trajet(page).getByText('23:50 → 00:15 (+1)')).toBeVisible();
});

test('« Partager » copie l’adresse de la page, sans position (règle 5)', async ({
  context,
  page,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(Y_ALLER);
  await page.getByRole('button', { name: 'Partager' }).click();
  await expect(page.getByRole('button', { name: 'Lien copié' })).toBeVisible();
  const copie = await page.evaluate(() => navigator.clipboard.readText());
  expect(new URL(copie).pathname + new URL(copie).search).toBe(Y_ALLER);
  expect(copie).not.toMatch(/lat=|lon=/);
});

test('un lieu dans la ville de la gare de départ : la marche seule, sans train ni billet (Y10)', async ({
  page,
}) => {
  await page.goto(`/y-aller?depuis=EX000002&vers=EX000002&lieu=${HOSPICES}`);
  await expect(page.getByText('Ce lieu est dans votre ville : pas besoin de train.')).toBeVisible();
  await expect(trajet(page).getByRole('link', { name: /Itinéraire à pied/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /Acheter mon billet/ })).toHaveCount(0);
  await expect(retour(page)).toHaveCount(0);
});

test('une adresse abîmée : un message simple, jamais une page cassée', async ({ page }) => {
  await page.goto('/y-aller?depuis=EX000001');
  await expect(page.getByText('Ce trajet n’existe pas ou plus')).toBeVisible();
});

// Hardy, 30/11 (maquette Y3) : sur un réseau lent, la page ne saute pas quand les réponses arrivent. Mesure du
// navigateur : la somme des décalages de mise en page (CLS), « bonne » sous 0,1. Toutes les réponses de l'API
// arrivent 1,5 s après la page.
test('réseau lent : la page « Y aller » ne saute pas quand les réponses arrivent (Y3)', async ({
  page,
}) => {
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
  await page.route('**/api/**', async (requete) => {
    await new Promise((fin) => setTimeout(fin, 1500));
    await requete.fallback();
  });
  await page.goto(Y_ALLER);
  // Pendant le chargement, le squelette du trajet est déjà là, à la hauteur du trajet chargé (Y3).
  await expect(page.getByText('On cherche les trains…')).toBeVisible();
  await expect(trajet(page)).toHaveAttribute('aria-busy', 'true');
  const pendant = (await trajet(page).boundingBox())?.height ?? 0;
  await expect(retour(page)).toContainText('Dernier direct 18:44');
  await page.waitForTimeout(500);
  const apres = (await trajet(page).boundingBox())?.height ?? 0;
  expect(Math.abs(apres - pendant), 'hauteur du trajet : squelette et chargé').toBeLessThan(12);
  const decalage = await page.evaluate(() => (window as unknown as { decalage: number }).decalage);
  expect(decalage, 'CLS de la page « Y aller »').toBeLessThan(0.1);
});

// D132 : un lieu à pied de vous (« Près de vous ») propose « Y aller », à pied depuis votre position, qui reste
// dans la mémoire de l'app et n'entre jamais dans l'adresse (règle 5).
test.describe('à pied depuis vous (D132)', () => {
  test.use({ geolocation: { latitude: 47.3233, longitude: 5.0272 }, permissions: ['geolocation'] });

  test('« Près de vous » → la fiche → « Y aller » : vous, la marche, le lieu, sans train', async ({
    page,
  }) => {
    await page.goto('/?date=2026-11-18');
    const presDeVous = page.getByRole('region', { name: 'Près de vous' });
    await presDeVous.getByRole('link').first().click();
    await expect(page).toHaveURL(/\/lieux\/.+\?depuis=/);
    await page.getByRole('link', { name: 'Y aller', exact: true }).click();

    await expect(page).toHaveURL(/\/y-aller\?lieu=[^&]+$/);
    await expect(page.getByText('Ce lieu est près de vous : pas besoin de train.')).toBeVisible();
    await expect(trajet(page).getByText('Vous', { exact: true })).toBeVisible();
    await expect(trajet(page).getByText(/min à pied/)).toBeVisible();
    const itineraire = trajet(page).getByRole('link', { name: /Itinéraire à pied/ });
    await expect(itineraire).toHaveAttribute('href', /travelmode=walking/);
    await expect(itineraire).not.toHaveAttribute('href', /origin=/);
    await expect(page.getByRole('link', { name: /Acheter mon billet/ })).toHaveCount(0);
  });
});

test('un lien « à pied » partagé, sans position : le lieu et l’itinéraire depuis là où l’on est', async ({
  page,
}) => {
  await page.goto('/y-aller?lieu=echantillon-ECH_L01');
  await expect(page.getByRole('heading', { level: 1, name: /Exemple - / })).toBeVisible();
  await expect(page.getByText('L’itinéraire à pied part de là où vous êtes.')).toBeVisible();
  await expect(page.getByText('Vous', { exact: true })).toHaveCount(0);
  await expect(page.getByRole('link', { name: /Itinéraire à pied/ })).toHaveAttribute(
    'href',
    /travelmode=walking/,
  );
});

// Hardy, 30/11 : position autorisée, la page « Y aller » commence par « Vous » ; pendant le chargement, sa place
// est déjà là (Y3), et « Autour de … » et la distance jusqu'à la gare, qui arrivent après, ne poussent rien.
test.describe('réseau lent, position connue (Y3)', () => {
  test.use({ geolocation: { latitude: 47.3233, longitude: 5.0272 }, permissions: ['geolocation'] });

  test('Explorer → « Y aller » : « Vous » a sa place pendant le chargement, rien ne saute', async ({
    page,
  }) => {
    await page.goto('/?date=2026-11-18&recherche=Beaune&destination=EX000002');
    const yAller = page.getByRole('link', { name: 'Y aller', exact: true });
    await expect(yAller).toBeVisible();
    // La position est en mémoire ; à partir d'ici, toutes les réponses arrivent 1,5 s après la page.
    await page.route('**/api/**', async (requete) => {
      await new Promise((fin) => setTimeout(fin, 1500));
      await requete.fallback();
    });
    await page.evaluate(() => {
      const fenetreJs = window as unknown as { decalage: number };
      fenetreJs.decalage = 0;
      new PerformanceObserver((liste) => {
        for (const entree of liste.getEntries() as (PerformanceEntry & {
          value: number;
          hadRecentInput: boolean;
        })[]) {
          if (!entree.hadRecentInput) fenetreJs.decalage += entree.value;
        }
      }).observe({ type: 'layout-shift' });
    });
    await yAller.click();
    await expect(page).toHaveURL(/\/y-aller\?/);
    await expect(retour(page)).toContainText('Dernier direct 18:44');
    await expect(trajet(page).getByText('Vous', { exact: true })).toBeVisible();
    await page.waitForTimeout(1500);
    const decalage = await page.evaluate(
      () => (window as unknown as { decalage: number }).decalage,
    );
    expect(decalage, 'CLS de « Y aller », position connue').toBeLessThan(0.1);
  });
});
