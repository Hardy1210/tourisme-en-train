// Parcours de l'écran Explorer, sur l'échantillon (données d'exemple, db/echantillon/).
// Sans réseau : fond de carte et recherche de ville simulés. Date fixe, présente dans l'échantillon.
import { expect, test, type Page } from './test';
import { couperLeReseau } from './outils';

const DIJON_VILLE = { latitude: 47.3233, longitude: 5.0272 };
const DATE = '2026-11-18';
const ECRAN = `/?date=${DATE}`;

const VILLE_TROUVEE = 'Dijon, Côte-d’Or';

test.beforeEach(async ({ context, baseURL }) => {
  await couperLeReseau(context, baseURL);
  await context.route('**/api/geocodage/inverse*', (requete) =>
    requete.fulfill({ json: { commune: 'Dijon', codeInsee: '21231', horsLigne: false } }),
  );
  await context.route('**/api/geocodage?*', (requete) =>
    requete.fulfill({
      json: {
        resultats: [
          {
            libelle: VILLE_TROUVEE,
            commune: 'Dijon',
            lat: DIJON_VILLE.latitude,
            lon: DIJON_VILLE.longitude,
            type: 'commune',
          },
        ],
        horsLigne: false,
      },
    }),
  );
});

const sorties = (page: Page) => page.getByRole('link', { name: 'Voir la sortie' });
/** La poignée de la feuille (D120) ; sur téléphone seulement. */
const poignee = (page: Page) =>
  page.getByRole('button', { name: 'Déplacer le panneau des résultats' });
/** Sur téléphone, la feuille baissée au plus bas, la carte en grand (D120, plus de bouton). */
const montrerLaCarte = async (page: Page) => {
  if (await poignee(page).isVisible()) await poignee(page).press('ArrowDown');
};
const marqueurs = (page: Page) => page.getByRole('button', { name: /en train direct(,|$)/ });
const titreDestinations = (page: Page) =>
  page.getByRole('heading', { name: 'En train direct depuis Dijon-Ville' });

test.describe('position acceptée', () => {
  test.use({ geolocation: DIJON_VILLE, permissions: ['geolocation'] });

  // Une date d'hiver et une date d'été (08-conventions § 7).
  for (const date of [DATE, '2026-07-15']) {
    test(`les résultats arrivent sans action, puis une destination s’ouvre (${date})`, async ({
      page,
    }) => {
      await page.goto(`/?date=${date}`);
      await expect(titreDestinations(page)).toBeVisible();
      await expect(page.getByRole('group', { name: /Trajet : Ma position/ })).toBeVisible();
      await expect(sorties(page).first()).toBeVisible();

      await sorties(page).first().click();
      await expect(page).toHaveURL(
        new RegExp(`/destinations/[^/]+\\?depuis=EX000001&date=${date}$`),
      );
    });
  }

  test('aucune position dans l’adresse de la page', async ({ page }) => {
    await page.goto(ECRAN);
    await expect(titreDestinations(page)).toBeVisible();
    expect(page.url()).not.toMatch(/lat|lon|47\.3|5\.02/);
    expect(new URL(page.url()).searchParams.has('gare')).toBe(false);
  });

  test('une catégorie met à jour la liste et la carte, « Tout » les rétablit', async ({ page }) => {
    await page.goto(ECRAN);
    await expect(sorties(page).first()).toBeVisible();
    await expect(marqueurs(page).first()).toBeAttached();
    const nombreInitial = await sorties(page).count();
    await expect(marqueurs(page)).toHaveCount(nombreInitial);

    const categories = page.getByRole('group', { name: 'Catégories' });
    await categories.getByRole('button', { name: 'Enfants' }).click();
    await expect.poll(() => sorties(page).count()).toBeLessThan(nombreInitial);
    await expect(sorties(page).first()).toBeVisible();
    await expect(marqueurs(page)).toHaveCount(await sorties(page).count());

    await categories.getByRole('button', { name: 'Tout' }).click();
    await expect(sorties(page)).toHaveCount(nombreInitial);
    await expect(marqueurs(page)).toHaveCount(nombreInitial);
  });

  test('chaque gare donne ses lieux à pied, recomptés selon les catégories (D088)', async ({
    page,
  }) => {
    // Nom de la gare → nombre de lieux à pied, lu dans le libellé de chaque point de destination.
    const nombresParGare = async () => {
      const libelles = await marqueurs(page).evaluateAll((boutons) =>
        boutons.map((b) => b.getAttribute('aria-label') ?? ''),
      );
      return new Map(
        libelles.flatMap((libelle) => {
          const trouve = /^(.*?), .*, (\d+) lieux? à pied depuis la gare$/.exec(libelle);
          return trouve ? [[trouve[1], Number(trouve[2])] as const] : [];
        }),
      );
    };

    await page.goto(ECRAN);
    await expect(sorties(page).first()).toBeVisible();
    await expect(marqueurs(page).first()).toBeAttached();
    const tout = await nombresParGare();
    expect(tout.size).toBeGreaterThan(0);

    await page
      .getByRole('group', { name: 'Catégories' })
      .getByRole('button', { name: 'Enfants' })
      .click();
    await expect(page).toHaveURL(/categories=enfants/);
    await expect.poll(async () => (await nombresParGare()).size).toBeLessThanOrEqual(tout.size);
    const enfants = await nombresParGare();
    // Une gare ne compte jamais plus de lieux pour une seule catégorie que pour toutes.
    for (const [gare, n] of enfants) expect(n).toBeLessThanOrEqual(tout.get(gare) ?? Infinity);
    expect([...enfants.values()].reduce((a, b) => a + b, 0)).toBeLessThan(
      [...tout.values()].reduce((a, b) => a + b, 0),
    );
  });

  test('une épingle de destination ouvre sa mini-fiche, recentrer la referme', async ({ page }) => {
    await page.goto(ECRAN);
    await expect(sorties(page).first()).toBeVisible();

    await montrerLaCarte(page);

    const epingle = marqueurs(page).filter({ visible: true }).first();
    await epingle.click();
    const choisie = marqueurs(page).and(page.locator('[aria-pressed="true"]'));
    await expect(choisie).toHaveCount(1);
    await expect(page.getByRole('button', { name: 'Fermer' })).toBeVisible();

    await page.getByRole('button', { name: 'Recentrer' }).click();
    await expect(choisie).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Fermer' })).toHaveCount(0);
  });

  test('la mini-fiche reste juste au-dessus de la feuille, baissée ou remontée', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'La feuille n’existe que sur mobile.');
    await page.goto(ECRAN);
    await expect(sorties(page).first()).toBeVisible();

    // La mini-fiche elle-même (sa `section`), quelle que soit la place du ✕ à l'intérieur.
    const fiche = page
      .locator('section')
      .filter({ has: page.getByRole('button', { name: 'Fermer' }) })
      .last();
    // Espace entre le bas de la fiche et le haut de la feuille ; la fiche ne touche jamais les filtres.
    const ecartAvecLaFeuille = async () => {
      const cadre = await fiche.boundingBox();
      const feuille = await poignee(page).boundingBox();
      const filtres = await page.locator('header').first().boundingBox();
      if (!cadre || !feuille || !filtres) return Number.NaN;
      if (cadre.y < filtres.y + filtres.height) return Number.NaN;
      return feuille.y - (cadre.y + cadre.height);
    };
    const attendreFicheCollee = async () => {
      await expect.poll(ecartAvecLaFeuille).toBeGreaterThanOrEqual(24);
      await expect.poll(ecartAvecLaFeuille).toBeLessThanOrEqual(44);
    };

    // Plus de bouton « Carte plein écran » (D120) : la poignée baisse et remonte la feuille.
    await expect(page.getByRole('button', { name: 'Carte plein écran' })).toHaveCount(0);
    await poignee(page).press('ArrowDown');
    await marqueurs(page).filter({ visible: true }).first().click();
    await attendreFicheCollee();

    await poignee(page).press('ArrowUp');
    await attendreFicheCollee();

    // Feuille tout en haut : la fiche se cache, et revient quand la feuille redescend.
    await poignee(page).press('ArrowUp');
    await expect(fiche).toBeHidden();
    await poignee(page).press('ArrowDown');
    await expect(fiche).toBeVisible();
    await attendreFicheCollee();
  });

  test('toucher un point demande les arrêts de son train, et pas avant', async ({ page }) => {
    const arrets: string[] = [];
    page.on('request', (requete) => {
      if (requete.url().includes('/api/trains/arrets')) arrets.push(requete.url());
    });
    await page.goto(ECRAN);
    await expect(sorties(page).first()).toBeVisible();
    expect(arrets).toEqual([]);

    await montrerLaCarte(page);
    const reponse = page.waitForResponse((r) => r.url().includes('/api/trains/arrets'));
    await marqueurs(page).filter({ visible: true }).first().click();
    expect((await reponse).status()).toBe(200);
  });

  test('une carte de la liste referme la mini-fiche ouverte, pas le reste', async ({ page }) => {
    await page.goto(ECRAN);
    await expect(sorties(page).first()).toBeVisible();
    const mobile = await poignee(page).isVisible();
    await montrerLaCarte(page);

    const fermer = page.getByRole('button', { name: 'Fermer' });
    await marqueurs(page).filter({ visible: true }).first().click();
    await expect(fermer).toBeVisible();
    // La souris sur le point lui-même ne la referme pas.
    await page.waitForTimeout(100);
    await expect(fermer).toBeVisible();

    if (mobile) await poignee(page).press('ArrowUp');
    await page.getByRole('heading', { name: 'Beaune' }).last().hover();
    await expect(fermer).toHaveCount(0);
  });

  test('la mention de la carte tient sur une ligne, et ses liens répondent', async ({ page }) => {
    await page.goto(ECRAN);
    await expect(sorties(page).first()).toBeVisible();

    const lien = page.getByRole('link', { name: '© OpenStreetMap' }).filter({ visible: true });
    await expect(lien).toHaveAttribute('href', 'https://www.openstreetmap.org/copyright');
    // Le parent laisse passer le toucher vers la carte : le lien doit quand même le recevoir.
    await lien.click({ trial: true });

    const hauteur =
      (await lien.locator('xpath=..').boundingBox())?.height ?? Number.POSITIVE_INFINITY;
    expect(hauteur).toBeLessThan(28);
  });

  // Prix calibré : chaque carte de destination le montre, avec la mention « estimation » (règle 7).
  test('prix calibré : les cartes de destination affichent le prix estimé', async ({ page }) => {
    await page.goto(ECRAN);
    await expect(sorties(page).first()).toBeVisible();
    await expect(page.getByLabel(/^Prix estimé pour un aller/).first()).toBeVisible();
    await expect(page.getByText(/l.aller, estimation/).first()).toBeVisible();
  });

  // Prix non calibré (`prixEstime: null`) : aucune ligne de prix, les cartes restent complètes.
  test('prix non calibré : aucune ligne de prix dans les cartes de destination', async ({
    page,
  }) => {
    await page.route('**/api/destinations?*', async (requete) => {
      const reponse = await requete.fetch();
      const corps = await reponse.json();
      for (const destination of corps.destinations) destination.prixEstime = null;
      await requete.fulfill({ response: reponse, json: corps });
    });
    await page.goto(ECRAN);
    await expect(sorties(page).first()).toBeVisible();
    await expect(page.getByLabel(/^Prix estimé pour un aller/)).toHaveCount(0);
    await expect(page.getByText(/estimation|€/)).toHaveCount(0);
  });

  // Recherche de destination (D084) : barre du trajet ; sur téléphone, page « Trajet » plein écran (D085) ;
  // sur ordinateur, feuilles « Où allez-vous ? » et « D'où partez-vous ? ».
  const barre = (page: Page) => page.getByRole('group', { name: /^Trajet :/ });
  // Été : les deux Besançon (Viotte et TGV) ont un train direct depuis Dijon dans l'échantillon.
  const ECRAN_ETE = '/?date=2026-07-15';
  const pageTrajet = (page: Page) => page.getByRole('dialog', { name: 'Trajet' });
  /** La page « Trajet » (téléphone) ou la feuille « Où allez-vous ? » (ordinateur), et son champ. */
  const ouvrirDestination = async (page: Page) => {
    await barre(page)
      .getByRole('button', { name: /^Destination :/ })
      .click();
    const fenetre = page.getByRole('dialog', { name: /^(Trajet|Où allez-vous \?)$/ });
    const champ = fenetre.getByRole('searchbox', { name: /^(Destination|Nom de la destination)$/ });
    await expect(champ).toBeVisible();
    return { fenetre, champ };
  };
  /** Fermée : la page « Trajet » devient transparente et inerte ; la feuille quitte la page. */
  const attendreFermeture = async (page: Page, isMobile: boolean) => {
    if (isMobile) {
      await expect(pageTrajet(page)).toHaveAttribute('inert', '');
      await expect(pageTrajet(page)).toHaveCSS('opacity', '0');
    } else await expect(page.getByRole('dialog')).toHaveCount(0);
  };

  test('barre du trajet : départ et « Où allez-vous ? » sur une seule ligne', async ({ page }) => {
    await page.goto(ECRAN);
    await expect(barre(page)).toContainText('Ma position');
    await expect(barre(page)).toContainText('Où allez-vous ?');
    const hauteur = (await barre(page).boundingBox())?.height ?? 0;
    expect(hauteur).toBeLessThan(60);
  });

  // D115 (maquette « Explorer », état 2) : destination cherchée → deux lignes ; ✕ → une ligne.
  test('destination choisie : la barre passe sur deux lignes, « Départ » puis « Arrivée »', async ({
    page,
  }) => {
    await page.goto(ECRAN_ETE);
    await expect(sorties(page).first()).toBeVisible();
    const { fenetre, champ } = await ouvrirDestination(page);
    await champ.fill('besancon');
    await fenetre.getByRole('button', { name: /^Besançon Franche-Comté TGV/ }).click();

    await expect(barre(page)).toContainText('Départ');
    await expect(barre(page)).toContainText('Arrivée');
    await expect(barre(page)).toContainText('Besançon Franche-Comté TGV');
    await expect(barre(page)).not.toContainText('Autour de');
    expect((await barre(page).boundingBox())?.height ?? 0).toBeGreaterThan(80);
    // Les noms pour les lecteurs d'écran ne changent pas.
    await expect(barre(page).getByRole('button', { name: /^Départ : Ma position/ })).toBeVisible();

    await barre(page).getByRole('button', { name: 'Effacer la recherche' }).click();
    await expect(barre(page)).toContainText('Où allez-vous ?');
    expect((await barre(page).boundingBox())?.height ?? 0).toBeLessThan(60);
  });

  test('« besancon » : 2 trouvées, triées par temps ; « Afficher » filtre liste et carte, départ inchangé', async ({
    page,
  }) => {
    await page.goto(ECRAN_ETE);
    await expect(sorties(page).first()).toBeVisible();
    const { fenetre, champ } = await ouvrirDestination(page);
    await champ.fill('besancon');
    await expect(fenetre.getByText(/^2 destinations sur \d+$/).first()).toBeVisible();
    await fenetre.getByRole('button', { name: 'Afficher les 2 destinations' }).click();

    await expect(page).toHaveURL(/recherche=besancon/);
    // La première destination trouvée est la première chose vue, sans défiler.
    await expect(page.locator('[data-destination]').first()).toBeInViewport();
    await expect(titreDestinations(page)).toBeVisible();
    await expect(sorties(page)).toHaveCount(2);
    await expect(marqueurs(page)).toHaveCount(2);
    await expect(barre(page)).toContainText('« besancon » · 2');
  });

  test('une destination touchée dans la liste : elle seule ; ✕ rétablit toute la liste', async ({
    page,
  }) => {
    await page.goto(ECRAN_ETE);
    await expect(sorties(page).first()).toBeVisible();
    const avant = await sorties(page).count();
    const { fenetre, champ } = await ouvrirDestination(page);
    await champ.fill('besancon');
    await fenetre.getByRole('button', { name: /^Besançon Franche-Comté TGV/ }).click();

    await expect(page).toHaveURL(/destination=/);
    await expect(sorties(page)).toHaveCount(1);
    await expect(barre(page)).toContainText('Besançon Franche-Comté TGV');
    await barre(page).getByRole('button', { name: 'Effacer la recherche' }).click();
    await expect(sorties(page)).toHaveCount(avant);
    await expect(barre(page)).toContainText('Où allez-vous ?');
  });

  test('« b » : Besançon Franche-Comté TGV (26 min) avant Paris (1 h 36)', async ({ page }) => {
    await page.goto(ECRAN_ETE);
    const { fenetre, champ } = await ouvrirDestination(page);
    await champ.fill('b');
    const titres = await fenetre.locator('li button .font-semibold.truncate').allTextContents();
    expect(titres.indexOf('Besançon Franche-Comté TGV')).toBeLessThan(titres.indexOf('Paris'));
  });

  test('choisir une destination ferme la page ou la feuille, puis seulement filtre la liste', async ({
    page,
    isMobile,
  }) => {
    await page.goto(ECRAN_ETE);
    await expect(sorties(page).first()).toBeVisible();
    const { fenetre, champ } = await ouvrirDestination(page);
    await champ.fill('besancon');
    // Filtrer la liste et la carte bloque le téléphone ~0,7 s : fait pendant l'animation de sortie, la
    // page ou la feuille disparaît d'un coup. La liste ne doit changer qu'une fois elle partie.
    await page.evaluate(() => {
      const fenetreJs = window as unknown as { listeChangeeSousLaFenetre: boolean };
      fenetreJs.listeChangeeSousLaFenetre = false;
      const compter = () => document.querySelectorAll('[data-destination]').length;
      const avant = compter();
      const encoreVisible = () =>
        [...document.querySelectorAll<HTMLElement>('[role="dialog"]')].some((element) => {
          const style = getComputedStyle(element);
          return style.display !== 'none' && style.opacity !== '0';
        });
      new MutationObserver(() => {
        if (encoreVisible() && compter() !== avant) fenetreJs.listeChangeeSousLaFenetre = true;
      }).observe(document.body, { subtree: true, childList: true });
    });
    await fenetre.getByRole('button', { name: /^Besançon Franche-Comté TGV/ }).click();

    await attendreFermeture(page, isMobile);
    await expect(page).toHaveURL(/destination=/);
    await expect(sorties(page)).toHaveCount(1);
    const changee = await page.evaluate(
      () => (window as unknown as { listeChangeeSousLaFenetre: boolean }).listeChangeeSousLaFenetre,
    );
    expect(changee).toBe(false);
  });

  // Hardy, 30/11 : une destination choisie fait de toute la feuille une seule information (D131) ; elle reste
  // en haut, sans défiler vers la carte. La liste filtrée d'une recherche, elle, garde son défilement (D084).
  test('destination choisie dans la page « Trajet » : la feuille ne défile pas vers la carte', async ({
    page,
    isMobile,
  }) => {
    // Chaque demande de centrage est comptée : c'est elle que Safari suivait sur l'iPhone.
    await page.addInitScript(() => {
      const fenetreJs = window as unknown as { centrages: number };
      fenetreJs.centrages = 0;
      const original = Element.prototype.scrollIntoView;
      Element.prototype.scrollIntoView = function (options) {
        fenetreJs.centrages += 1;
        original.call(this, options);
      };
    });
    await page.goto(ECRAN_ETE);
    await expect(sorties(page).first()).toBeVisible();
    const { fenetre, champ } = await ouvrirDestination(page);
    await champ.fill('besancon');
    await fenetre.getByRole('button', { name: /^Besançon Franche-Comté TGV/ }).click();
    await attendreFermeture(page, isMobile);
    await expect(page.locator('section[data-destination]')).toBeVisible();
    // La feuille monte (transition) : un centrage viendrait à sa fin.
    await page.waitForTimeout(1500);
    const centrages = await page.evaluate(
      () => (window as unknown as { centrages: number }).centrages,
    );
    expect(centrages).toBe(0);
  });

  test('« xyz » : message dans la page ; par un lien, état vide et ses deux boutons', async ({
    page,
  }) => {
    await page.goto(ECRAN);
    const { fenetre, champ } = await ouvrirDestination(page);
    await champ.fill('xyz');
    await expect(fenetre.getByText('Aucune destination « xyz » avec ces filtres')).toBeVisible();
    await expect(fenetre.getByRole('button', { name: /^Afficher/ })).toHaveCount(0);

    await page.goto(`${ECRAN}&recherche=xyz`);
    await expect(page.getByText('Aucune destination « xyz » avec ces filtres')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Effacer les filtres' })).toBeVisible();
    // Sur téléphone, sous le bas de l'écran, feuille à moitié : atteint au clavier, il fait monter la feuille.
    const effacer = page.getByRole('button', { name: 'Effacer la recherche' }).last();
    await effacer.focus();
    await effacer.click();
    await expect(sorties(page).first()).toBeVisible();
  });

  test.describe('téléphone : page « Trajet » (D085)', () => {
    test.beforeEach(({ isMobile }) => {
      test.skip(!isMobile, 'La page « Trajet » n’existe que sur téléphone.');
    });

    // Départ changé alors qu'une destination est choisie : reste-t-il un train direct ? Échantillon du
    // 18/11 : Dijon-Porte-Neuve dessert Beaune, mais pas Besançon Franche-Comté TGV.
    const departDansLaBarre = (page: Page) =>
      barre(page)
        .getByRole('button', { name: /^Départ :/ })
        .click();

    // Point 1 (vu par Hardy le 16/11) : sans départ utilisable (hors région, sans position, erreur), aucune
    // destination n'arrivera ; la page le dit, au lieu d'annoncer des destinations qui ne viendront jamais.
    test('départ hors région : la page demande une gare de départ, au lieu d’attendre sans fin', async ({
      page,
    }) => {
      await page.route('**/api/geocodage?*', (requete) =>
        requete.fulfill({
          json: {
            resultats: [
              { libelle: 'Paris', commune: 'Paris', lat: 48.8443, lon: 2.3735, type: 'commune' },
            ],
            horsLigne: false,
          },
        }),
      );
      await page.goto(ECRAN);
      await departDansLaBarre(page);
      await pageTrajet(page).getByRole('searchbox', { name: 'Départ' }).fill('Paris');
      await pageTrajet(page)
        .getByRole('button', { name: /^Paris/ })
        .click();
      await expect(
        pageTrajet(page).getByText('Choisissez d’abord une gare de départ.'),
      ).toBeVisible();
      await expect(pageTrajet(page).getByText('Les destinations arrivent…')).toHaveCount(0);
    });

    test('nouveau départ avec un train direct vers la destination : la page se ferme, la destination reste', async ({
      page,
      isMobile,
    }) => {
      await page.goto(`${ECRAN}&recherche=Beaune&destination=EX000002`);
      await expect(barre(page)).toContainText('Beaune');
      await departDansLaBarre(page);
      await pageTrajet(page)
        .getByRole('button', { name: /^Dijon-Porte-Neuve/ })
        .click();
      await attendreFermeture(page, isMobile);
      await expect(page).toHaveURL(/destination=EX000002/);
      await expect(barre(page)).toContainText('Beaune');
      await expect(barre(page)).toContainText('Dijon-Porte-Neuve');
    });

    test('nouveau départ sans train direct vers la destination : le message, et la destination effacée', async ({
      page,
    }) => {
      await page.goto(ECRAN);
      const { fenetre, champ } = await ouvrirDestination(page);
      await champ.fill('besancon');
      await fenetre.getByRole('button', { name: /^Besançon Franche-Comté TGV/ }).click();
      await expect(barre(page)).toContainText('Besançon Franche-Comté TGV');

      await departDansLaBarre(page);
      await pageTrajet(page)
        .getByRole('button', { name: /^Dijon-Porte-Neuve/ })
        .click();
      await expect(
        pageTrajet(page).getByText(
          'Pas de train direct de Dijon-Porte-Neuve à Besançon Franche-Comté TGV : choisissez une autre destination.',
        ),
      ).toBeVisible();
      await expect(page).not.toHaveURL(/destination=/);
      await expect(pageTrajet(page).getByRole('searchbox', { name: 'Destination' })).toHaveValue(
        '',
      );
    });

    // ⇅ (D117, maquette « Trajet ») : la gare de la destination devient le départ, l'ancien départ la
    // destination. Échantillon du 18/11 : Beaune a un train vers Dijon-Ville, Velars-sur-Ouche aucun.
    const boutonInverser = (page: Page) =>
      pageTrajet(page).getByRole('button', { name: 'Inverser le départ et la destination' });

    test('⇅ : Dijon → Beaune devient Beaune → Dijon', async ({ page }) => {
      await page.goto(`${ECRAN}&recherche=Beaune&destination=EX000002`);
      const { champ } = await ouvrirDestination(page);
      await boutonInverser(page).click();
      await expect(page).toHaveURL(/gare=EX000002/);
      await expect(page).toHaveURL(/destination=EX000001/);
      await expect(champ).toHaveValue(/Dijon/);
      await expect(pageTrajet(page).getByRole('searchbox', { name: 'Départ' })).toHaveAttribute(
        'placeholder',
        'Gare de Beaune',
      );
    });

    test('⇅ sans train direct dans l’autre sens : le message, et la destination effacée', async ({
      page,
    }) => {
      await page.goto(`${ECRAN}&recherche=Velars-sur-Ouche&destination=EX000024`);
      await ouvrirDestination(page);
      await boutonInverser(page).click();
      await expect(
        pageTrajet(page).getByText(
          'Pas de train direct de Velars-sur-Ouche à Dijon-Ville : choisissez une autre destination.',
        ),
      ).toBeVisible();
      await expect(page).toHaveURL(/gare=EX000024/);
      await expect(page).not.toHaveURL(/destination=/);
    });

    test('⇅ absent sans destination choisie, même avec un texte tapé', async ({ page }) => {
      await page.goto(ECRAN);
      const { champ } = await ouvrirDestination(page);
      await expect(boutonInverser(page)).toHaveCount(0);
      await champ.fill('beau');
      await expect(boutonInverser(page)).toHaveCount(0);
    });

    // D116 (maquette « Trajet », remarque ③) : la date dans la page « Trajet ».
    const ligneDate = (page: Page) => pageTrajet(page).getByRole('button', { name: /^Date : / });
    const pastillesDate = (page: Page) =>
      pageTrajet(page).getByRole('group', { name: 'Date de la sortie' });

    test('date : la 3ᵉ ligne et les pastilles avec Destination ; « Demain » s’applique partout', async ({
      page,
    }) => {
      await page.goto('/');
      const { champ } = await ouvrirDestination(page);
      await expect(ligneDate(page)).toHaveAccessibleName(/^Date : Aujourd'hui/);
      await expect(pastillesDate(page)).toBeVisible();

      await pastillesDate(page)
        .getByRole('button', { name: /^Demain/ })
        .click();
      await expect(page).toHaveURL(/date=\d{4}-\d{2}-\d{2}/);
      await expect(ligneDate(page)).toHaveAccessibleName(/^Date : Demain/);
      // Le toucher d'une pastille laisse le curseur dans Destination (clavier ouvert).
      await expect(champ).toBeFocused();

      await pageTrajet(page).getByRole('button', { name: 'Retour' }).click();
      await expect(
        page.getByRole('button', { name: "Date : Demain. Revenir à aujourd'hui" }),
      ).toBeVisible();
    });

    test('date : avec Départ actif, la ligne « Date » mais pas les pastilles', async ({ page }) => {
      await page.goto('/');
      await barre(page)
        .getByRole('button', { name: /^Départ :/ })
        .click();
      await expect(pageTrajet(page).getByRole('searchbox', { name: 'Départ' })).toBeFocused();
      await expect(ligneDate(page)).toBeVisible();
      await expect(pastillesDate(page)).toHaveCount(0);
    });

    test('date : la ligne « Date » ouvre le calendrier ; une date choisie revient à Destination', async ({
      page,
    }) => {
      // L'échantillon n'a d'horaires que jusqu'au 18 : on ouvre le calendrier jusqu'à mi-décembre.
      await page.route('**/api/sources', async (requete) => {
        const reponse = await requete.fetch();
        const corps = (await reponse.json()) as { horaires: { fin: string } };
        await requete.fulfill({
          json: { ...corps, horaires: { ...corps.horaires, fin: '2026-12-13' } },
        });
      });
      await page.goto('/');
      const { champ } = await ouvrirDestination(page);
      await ligneDate(page).click();
      await pageTrajet(page)
        .getByRole('button', { name: /24 novembre/ })
        .click();
      // Le calendrier se valide, comme dans « Filtres ».
      await pageTrajet(page)
        .getByRole('button', { name: /^Voir les sorties du/ })
        .click();
      await expect(page).toHaveURL(/date=2026-11-24/);
      await expect(ligneDate(page)).toHaveAccessibleName(/^Date : Mar\. 24 nov\./);
      await expect(champ).toBeFocused();
    });

    test('« Où allez-vous ? » : page plein écran, curseur dans Destination, les plus proches', async ({
      page,
    }) => {
      await page.goto(ECRAN_ETE);
      const { fenetre, champ } = await ouvrirDestination(page);
      await expect(champ).toBeFocused();
      await expect(fenetre.getByText('Les plus proches en train')).toBeVisible();
      await expect(fenetre.getByText(/^En train direct depuis/)).toContainText('Dijon-Ville');
      const cadre = await fenetre.boundingBox();
      const ecran = page.viewportSize()?.height ?? 0;
      expect(cadre?.y ?? -1).toBeLessThan(2);
      expect(cadre?.height ?? 0).toBeGreaterThan(ecran - 2);
    });

    test('« Ma position » : curseur dans Départ, sa position et les gares proches', async ({
      page,
    }) => {
      await page.goto(ECRAN);
      await barre(page)
        .getByRole('button', { name: /^Départ :/ })
        .click();
      await expect(pageTrajet(page).getByRole('searchbox', { name: 'Départ' })).toBeFocused();
      await expect(pageTrajet(page).getByRole('button', { name: /^Ma position/ })).toBeVisible();
      await expect(pageTrajet(page).getByText('Gares proches de vous')).toBeVisible();
    });

    test('un départ choisi : le curseur passe à Destination, la page reste ouverte', async ({
      page,
    }) => {
      await page.goto(ECRAN);
      await barre(page)
        .getByRole('button', { name: /^Départ :/ })
        .click();
      await pageTrajet(page)
        .getByRole('button', { name: /^Dijon-Porte-Neuve/ })
        .click();
      await expect(pageTrajet(page).getByRole('searchbox', { name: 'Destination' })).toBeFocused();
      await expect(pageTrajet(page)).not.toHaveAttribute('inert');
      await expect(pageTrajet(page).getByText(/^En train direct depuis/)).toContainText(
        'Dijon-Porte-Neuve',
      );
    });

    test('« Retour » ferme la page sans rien changer ; « Voir toutes » efface la recherche', async ({
      page,
      isMobile,
    }) => {
      await page.goto(`${ECRAN_ETE}&recherche=besancon`);
      await expect(sorties(page)).toHaveCount(2);
      let { fenetre } = await ouvrirDestination(page);
      await fenetre.getByRole('button', { name: 'Retour' }).click();
      await attendreFermeture(page, isMobile);
      await expect(page).toHaveURL(/recherche=besancon/);

      ({ fenetre } = await ouvrirDestination(page));
      await fenetre.getByRole('button', { name: 'Voir toutes les destinations' }).click();
      await attendreFermeture(page, isMobile);
      await expect(page).not.toHaveURL(/recherche=/);
      await expect(barre(page)).toContainText('Où allez-vous ?');
    });
  });

  test.describe('ordinateur : feuilles inchangées', () => {
    test.beforeEach(({ isMobile }) => {
      test.skip(isMobile, 'Sur téléphone, la page « Trajet » les remplace.');
    });

    test('la feuille s’ouvre sans le clavier : il ne vient qu’au clic du champ', async ({
      page,
    }) => {
      await page.goto(ECRAN);
      const { champ } = await ouvrirDestination(page);
      await expect(champ).not.toBeFocused();
      await champ.click();
      await expect(champ).toBeFocused();
    });

    test('« Ma position » ouvre « D’où partez-vous ? »', async ({ page }) => {
      await page.goto(ECRAN);
      await barre(page)
        .getByRole('button', { name: /^Départ :/ })
        .click();
      await expect(page.getByRole('dialog', { name: "D'où partez-vous ?" })).toBeVisible();
    });

    test('des résultats cachés en bas : l’indicateur de défilement le dit ; tout visible : rien', async ({
      page,
    }) => {
      // Écran bas : la feuille ne montre pas tous les résultats.
      await page.setViewportSize({ width: 1280, height: 480 });
      await page.goto(ECRAN_ETE);
      await expect(sorties(page).first()).toBeVisible();
      const { fenetre, champ } = await ouvrirDestination(page);
      const indicateur = fenetre.locator('[data-indicateur-defilement]');
      await champ.fill('b');
      await expect(fenetre.getByText(/^4 destinations sur \d+$/).first()).toBeVisible();
      await expect(indicateur).toBeVisible();
      await champ.fill('beaune');
      await expect(fenetre.getByText(/^1 destination sur \d+$/).first()).toBeVisible();
      await expect(indicateur).toHaveCount(0);
    });
  });

  test('une date hors des horaires propose de revenir à aujourd’hui', async ({ page }) => {
    await page.goto('/?date=2020-01-01');
    await expect(page.getByRole('button', { name: /aujourd/i }).last()).toBeVisible();
    await expect(sorties(page)).toHaveCount(0);
  });
});

test.describe('position refusée', () => {
  test.use({ permissions: [] });

  const refuserLaPosition = (page: Page) =>
    page.addInitScript(() => {
      navigator.geolocation.getCurrentPosition = (_succes, echec) =>
        echec?.({
          code: 1,
          message: 'refusée',
          PERMISSION_DENIED: 1,
          POSITION_UNAVAILABLE: 2,
          TIMEOUT: 3,
        });
    });
  const lienGuidage = (page: Page) =>
    page.locator('summary', { hasText: 'Comment autoriser la localisation ?' });

  test('guidage replié, adapté à l’appareil, ouvert d’un toucher (D083)', async ({
    page,
    isMobile,
  }) => {
    await refuserLaPosition(page);
    await page.goto(ECRAN);
    await expect(lienGuidage(page)).toBeVisible();
    // Pixel 7 (Chrome Android) en mobile, Chrome sur ordinateur en desktop.
    const titre = isMobile ? 'Sur Android, avec Chrome' : 'Sur ordinateur';
    await expect(page.getByText(titre, { exact: true })).toBeHidden();
    await expect(page.getByText('La localisation est toujours bloquée')).toHaveCount(0);

    await lienGuidage(page).click();
    await expect(page.getByText(titre, { exact: true })).toBeVisible();
  });

  test('nouvelle demande encore refusée : le guidage s’ouvre tout seul (D083)', async ({
    page,
    isMobile,
  }) => {
    await refuserLaPosition(page);
    await page.goto(ECRAN);
    await page.getByRole('button', { name: 'Autoriser la localisation' }).click();
    await expect(page.getByText(/La localisation est toujours bloquée/)).toBeVisible();
    // Dernière étape : revenir sur téléphone, recharger sur ordinateur.
    const derniere = isMobile ? /Revenez ici et touchez/ : 'Rechargez la page.';
    await expect(page.getByText(derniere)).toBeVisible();
  });

  test('la recherche de ville mène aux mêmes résultats', async ({ page }) => {
    await page.addInitScript(() => {
      navigator.geolocation.getCurrentPosition = (_succes, echec) =>
        echec?.({
          code: 1,
          message: 'refusée',
          PERMISSION_DENIED: 1,
          POSITION_UNAVAILABLE: 2,
          TIMEOUT: 3,
        });
    });
    await page.goto(ECRAN);
    await expect(
      page.getByRole('heading', { name: 'Dans quelle ville êtes-vous ?' }),
    ).toBeVisible();
    await expect(sorties(page)).toHaveCount(0);

    await page.getByPlaceholder('Nom de ville ou de gare').fill('Dijon');
    await page.getByRole('button', { name: VILLE_TROUVEE }).click();

    await expect(titreDestinations(page)).toBeVisible();
    await expect(page).toHaveURL(/gare=EX000001/);
    await expect(sorties(page).first()).toBeVisible();
  });
});

test.describe('gare proposée qui n’est pas la plus proche (D064)', () => {
  test.afterEach(({ page }) => page.unrouteAll({ behavior: 'ignoreErrors' }));
  test.use({ geolocation: { latitude: 47.343, longitude: 5.003 }, permissions: ['geolocation'] });

  test('montre la plus proche, et y revient d’un geste', async ({ page }) => {
    // La route choisit sur les trains du jour réel, absents de l'échantillon : réponse simulée.
    await page.route('**/api/gares/proches*', async (requete) => {
      const reponse = await requete.fetch();
      const corps = (await reponse.json()) as Record<string, unknown>;
      await requete.fulfill({ json: { ...corps, uicConseille: 'EX000001' } });
    });
    await page.goto(ECRAN);
    await expect(titreDestinations(page)).toBeVisible();
    // À ≈ 2,9 km : plus jamais de minutes à pied au-delà de `acces.rayonPiedM` (essai iPhone du 17/11, D097).
    await expect(page.locator('[aria-labelledby="votre-gare"]')).not.toContainText(/min à pied/);
    await expect(page.getByText(/Plus proche :/)).toContainText('Dijon-Porte-Neuve');

    await page.getByRole('button', { name: 'Partir de Dijon-Porte-Neuve' }).click();

    await expect(
      page.getByRole('heading', { name: 'En train direct depuis Dijon-Porte-Neuve' }),
    ).toBeVisible();
    expect(new URL(page.url()).searchParams.get('gare')).toBe('EX000023');
    await expect(page.getByText(/Plus proche :/)).toHaveCount(0);
  });
});

test.describe('gare proposée qui est la plus proche', () => {
  test.use({ geolocation: DIJON_VILLE, permissions: ['geolocation'] });

  test('n’ajoute ni le temps à pied ni le bouton', async ({ page }) => {
    await page.goto(ECRAN);
    await expect(titreDestinations(page)).toBeVisible();
    await expect(page.getByText(/Plus proche :/)).toHaveCount(0);
    await expect(page.getByRole('button', { name: /^Partir de/ })).toHaveCount(0);
  });
});
