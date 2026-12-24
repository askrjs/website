import { expect, test } from '@playwright/test';
import { legacyRedirects } from '../../src/pages/marketing/redirects';

test('the cart example works and the install command fits on narrow phones', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Add to cart (0)' }).click();
  await expect(
    page.getByRole('button', { name: 'Add to cart (1)' })
  ).toBeVisible();
  const command = page.locator('.landing-install code');
  await expect(command).toHaveText(
    'npx @askrjs/cli@latest create startkit my-app'
  );
  expect(await command.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
    true
  );
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth)
  ).toBeLessThanOrEqual(320);
  await expect(
    page.getByRole('button', { name: 'Toggle color theme' })
  ).toBeInViewport();
});

test('the landing page leads straight into docs', async ({ page }) => {
  await page.goto('/');
  await page
    .getByRole('link', { name: 'Get started', exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/\/docs\/getting-started$/u);
  await expect(
    page.getByRole('navigation', {
      name: 'Documentation sections',
      exact: true,
    })
  ).toBeVisible();
});

for (const [path, destination] of Object.entries(legacyRedirects)) {
  test(`${path} forwards to ${destination} and preserves the URL suffix`, async ({
    page,
  }) => {
    await page.goto(`${path}?source=legacy#details`);
    await expect(page).toHaveURL(
      new RegExp(`${destination}\\?source=legacy#details$`, 'u')
    );
    await expect(page.locator('.site-shell')).toHaveAttribute(
      'data-layout',
      'docs'
    );
  });
}
