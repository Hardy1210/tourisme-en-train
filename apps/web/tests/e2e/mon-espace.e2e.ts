// Mon espace (D137) : aperçu visuel de deux pages d'exemple, glissées de côté, avec deux points.
import { expect, test } from './test';
import { couperLeReseau } from './outils';

test.beforeEach(async ({ context, baseURL }) => {
  await couperLeReseau(context, baseURL);
});

const point = (page: import('@playwright/test').Page, numero: number) =>
  page.getByRole('button', { name: new RegExp(`^Page ${numero} sur 2`) });

test('deux pages d’exemple, la fenêtre « Bientôt » et la mention des exemples', async ({
  page,
}) => {
  await page.goto('/mon-espace');
  await expect(page.getByText('Votre espace arrive bientôt')).toBeVisible();
  await expect(
    page.getByText('Aperçu : les données affichées sont des exemples.').first(),
  ).toBeVisible();
  await expect(point(page, 1)).toHaveAttribute('aria-current', 'page');
  await expect(point(page, 2)).not.toHaveAttribute('aria-current', 'page');
  // Le fond d'exemple est caché aux lecteurs d'écran : rien n'y est cliquable.
  await expect(page.getByRole('heading', { name: 'Mes parcours' })).toHaveCount(0);
});

test('glisser de côté change de page, et les points suivent', async ({ page }) => {
  await page.goto('/mon-espace');
  await point(page, 2).click();
  await expect(point(page, 2)).toHaveAttribute('aria-current', 'page');
  await expect(page.getByText('Les parcours arrivent bientôt')).toBeInViewport();
  await expect(page.getByText('Votre espace arrive bientôt')).not.toBeInViewport();

  // Défilement réel du rail, comme un doigt : retour à la page 1.
  await page.getByRole('region', { name: 'Un parcours' }).evaluate((el) => {
    el.parentElement?.scrollTo({ left: 0 });
  });
  await expect(point(page, 1)).toHaveAttribute('aria-current', 'page');
  await expect(page.getByText('Votre espace arrive bientôt')).toBeInViewport();
});
