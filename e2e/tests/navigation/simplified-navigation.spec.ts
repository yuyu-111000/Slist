import { expect, test } from '../../fixtures/test.fixture';

test.use({ launchOptions: { channel: 'msedge' } });

test.describe('Simplified navigation', () => {
  test('groups planning and review tools without eagerly loading hidden tabs', async ({
    page,
  }) => {
    await page.goto('/#/plan');

    await expect(page.getByRole('tab', { name: 'Plan', exact: true })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'Schedule', exact: true })).toBeVisible();
    await expect(page.getByRole('tab', { name: 'Upcoming', exact: true })).toBeVisible();
    await expect(page.locator('planner')).toBeVisible();
    await expect(page.locator('schedule')).toHaveCount(0);

    await page.goto('/#/review');

    await expect(page.getByRole('tab', { name: 'Worklog', exact: true })).toBeVisible();
    await expect(
      page.getByRole('tab', { name: 'Quick history', exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole('tab', { name: 'Daily summary', exact: true }),
    ).toBeVisible();
    await expect(page.getByRole('tab', { name: 'Metrics', exact: true })).toBeVisible();
    await expect(page.locator('worklog')).toBeVisible();
    await expect(page.locator('daily-summary')).toHaveCount(0);
  });

  test('keeps secondary destinations reachable from More', async ({ page }) => {
    await page.locator('nav-mat-menu nav-item .nav-link').click();
    await page.getByRole('menuitem', { name: 'Settings', exact: true }).click();

    await expect(page).toHaveURL(/\/#\/config/);
    await expect(page.locator('.page-settings')).toBeVisible();
  });

  test('provides five usable mobile navigation actions', async ({ page }) => {
    await page.setViewportSize({ width: 393, height: 851 });

    const bottomNav = page.locator('.mobile-bottom-nav');
    await expect(bottomNav).toBeVisible();
    await expect(bottomNav.getByRole('button')).toHaveCount(6);

    await bottomNav.getByRole('button', { name: 'Projects', exact: true }).click();
    await expect(page).toHaveURL(/\/#\/projects/);
    await expect(
      page.getByRole('heading', { name: 'Projects', exact: true }),
    ).toBeVisible();

    await bottomNav.getByRole('button', { name: 'More', exact: true }).click();
    await page.getByRole('menuitem', { name: 'More', exact: true }).click();
    await expect(page.locator('magic-side-nav .nav-sidenav.mobile')).toBeVisible();
  });
});
