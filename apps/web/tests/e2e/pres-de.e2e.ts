// Section « Près de… » d'Explorer (maquette v6) et mode destination : une destination choisie fait passer la
// section en bas, autour de sa gare (périmètre fixe des gares), réunit sa gare et le train en une carte (D131), et
// « Filtres » ne garde que « Quand ? ». Échantillon (db/echantillon/), sans réseau, position au centre de Dijon.
import { expect, test, type Page } from './test';
import { couperLeReseau } from './outils';

const DATE = '2026-11-18';
const ECRAN = `/?date=${DATE}`;
// Beaune (EX000002) choisie dans la recherche, comme après un toucher dans la liste (D084).
const AVEC_BEAUNE = `/?date=${DATE}&recherche=Beaune&destination=EX000002`;

test.use({ geolocation: { latitude: 47.3233, longitude: 5.0272 }, permissions: ['geolocation'] });

test.afterEach(({ page }) => page.unrouteAll({ behavior: 'ignoreErrors' }));

test.beforeEach(async ({ context, baseURL }) => {
  await couperLeReseau(context, baseURL);
  await context.route('**/api/geocodage/inverse*', (requete) =>
    requete.fulfill({ json: { commune: 'Dijon', codeInsee: '21231', horsLigne: false } }),
  );
});

const presDeVous = (page: Page) => page.getByRole('region', { name: 'Près de vous' });
const presDeBeaune = (page: Page) =>
  page.getByRole('region', { name: 'Près de la gare de Beaune' });
const titreTrains = (page: Page) =>
  page.getByRole('heading', { name: /^En train direct depuis Dijon-Ville/ });
const feuilleFiltres = (page: Page) => page.getByRole('dialog', { name: 'Filtres' });
const groupe = (page: Page, nom: string) =>
  feuilleFiltres(page).getByRole('radiogroup', { name: nom });

/** `a` est avant `b` dans la page. */
async function avant(a: ReturnType<Page['getByRole']>, b: ReturnType<Page['getByRole']>) {
  const poigneeB = await b.elementHandle();
  return a.evaluate(
    (elementA, elementB) =>
      elementB !== null &&
      (elementA.compareDocumentPosition(elementB) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0,
    poigneeB,
  );
}

test('sans destination : « Près de vous » en haut, avant les trains', async ({ page }) => {
  await page.goto(ECRAN);
  await expect(presDeVous(page)).toBeAttached();
  await expect(titreTrains(page)).toBeAttached();
  expect(await avant(presDeVous(page), titreTrains(page))).toBe(true);
  await expect(presDeBeaune(page)).toHaveCount(0);
});

// D131 : une seule carte (« Votre gare » et la destination), sans le train écrit deux fois, puis les lieux.
test('destination choisie : une seule carte, puis « Près de la gare de Beaune » à 2 km', async ({
  page,
}) => {
  await page.goto(AVEC_BEAUNE);
  const carte = page.locator('section[data-destination="EX000002"]');
  await expect(carte.getByRole('heading', { name: 'Dijon-Ville' })).toBeVisible();
  await expect(carte.getByRole('group', { name: /^Prochain train : / })).toBeVisible();
  await expect(carte).toContainText('Beaune');
  // Plus de liste « En train direct » : la destination n'est plus écrite deux fois.
  await expect(titreTrains(page)).toHaveCount(0);
  await expect(carte.getByRole('link', { name: 'Y aller' })).toHaveAttribute(
    'href',
    `/y-aller?depuis=EX000001&vers=EX000002&date=${DATE}`,
  );
  await expect(carte.getByRole('link', { name: 'Voir la sortie' })).toHaveAttribute(
    'href',
    /^\/destinations\/EX000002\?depuis=EX000001/,
  );

  const section = presDeBeaune(page);
  await expect(section).toBeAttached();
  await expect(presDeVous(page)).toHaveCount(0);
  expect(await avant(carte, section)).toBe(true);
  await expect(section).toContainText('à moins de 2 km');
  await expect(section.getByRole('listitem').first()).toBeAttached();
});

// D114 : « Réinitialiser » remet à zéro tout ce que la feuille montre (catégories et date), rien d'autre.
test('destination choisie : « Filtres » ne garde que « Catégories » et « Quand ? », Réinitialiser remet les deux à zéro', async ({
  page,
}) => {
  await page.goto(`${AVEC_BEAUNE}&categories=enfants&dureeMax=60`);
  await page.getByRole('button', { name: /^Filtres/ }).click();
  await expect(feuilleFiltres(page).getByRole('group', { name: 'Catégories' })).toBeVisible();
  await expect(feuilleFiltres(page).getByText('Quand ?')).toBeVisible();
  await expect(groupe(page, 'Distance autour de vous')).toHaveCount(0);
  await expect(groupe(page, 'Temps de train maximum')).toHaveCount(0);
  await expect(feuilleFiltres(page).getByText('Faisable dans la journée')).toHaveCount(0);

  await feuilleFiltres(page).getByRole('button', { name: 'Réinitialiser' }).click();
  await expect(page).not.toHaveURL(/date=/);
  await expect(page).not.toHaveURL(/categories=/);
  // Ni la destination, ni le temps de train, caché dans ce mode, ne bougent.
  await expect(page).toHaveURL(/destination=EX000002/);
  await expect(page).toHaveURL(/dureeMax=60/);
});

test('sans destination : « Filtres » montre tout', async ({ page }) => {
  await page.goto(ECRAN);
  await page.getByRole('button', { name: /^Filtres/ }).click();
  await expect(groupe(page, 'Distance autour de vous')).toBeVisible();
  await expect(groupe(page, 'Temps de train maximum')).toBeVisible();
  await expect(feuilleFiltres(page).getByText('Faisable dans la journée')).toBeVisible();
});
