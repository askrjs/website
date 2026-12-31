import { expect, test } from '@playwright/test';

test('docs sections scope the sidebar and preserve deep-link context', async ({
  page,
}) => {
  await page.goto('/docs/getting-started');
  const sections = page.getByRole('navigation', {
    name: 'Documentation sections',
    exact: true,
  });
  const sidebar = page.getByRole('navigation', {
    name: 'Documentation navigation',
    exact: true,
  });
  await expect(
    sections.getByRole('link', { name: 'Getting Started', exact: true })
  ).toHaveAttribute('aria-current', 'true');
  await expect(
    sidebar.getByRole('link', { name: 'Installation', exact: true })
  ).toBeVisible();
  await expect(
    sidebar.getByRole('link', { name: 'Core Concepts', exact: true })
  ).toHaveCount(0);

  await sections
    .getByRole('link', { name: 'UI & Components', exact: true })
    .click();
  await expect(page).toHaveURL(/\/docs\/components$/u);
  await expect(
    sidebar.getByRole('link', { name: 'Installation', exact: true })
  ).toHaveCount(0);
  await sidebar
    .locator('summary')
    .filter({ hasText: /^Overlays$/u })
    .click();
  await sidebar.getByRole('link', { name: 'Dialog', exact: true }).click();
  await expect(page).toHaveURL(/\/docs\/components\/dialog$/u);
  await page.reload();
  await expect(
    sections.getByRole('link', { name: 'UI & Components', exact: true })
  ).toHaveAttribute('aria-current', 'true');
  await expect(
    sidebar.getByRole('link', { name: 'Dialog', exact: true })
  ).toBeVisible();
  await expect(
    sidebar.getByRole('link', { name: 'Dialog', exact: true })
  ).toHaveAttribute('aria-current', 'page');
});

test('marketing and docs share the header and outer content width', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1600, height: 1000 });
  await page.goto('/');
  const header = page.locator('.site-header');
  await expect(
    header.getByRole('button', { name: 'Search docs', exact: true })
  ).toBeVisible();
  const text = await header.innerText();
  const width = await header
    .locator('[data-slot="container"]')
    .evaluate((element) => element.getBoundingClientRect().width);
  const alignment = await header
    .locator('[data-slot="container"]')
    .evaluate((element) => ({
      left: element.getBoundingClientRect().left,
      width: element.getBoundingClientRect().width,
      padding: getComputedStyle(element).paddingInline,
    }));
  const marketing = await page
    .locator('.landing-hero > [data-slot="container"]')
    .evaluate((element) => ({
      left: element.getBoundingClientRect().left,
      width: element.getBoundingClientRect().width,
      padding: getComputedStyle(element).paddingInline,
    }));
  expect(marketing).toEqual(alignment);
  await page.goto('/docs/getting-started');
  await expect(header).toHaveText(text, { useInnerText: true });
  for (const selector of ['.docs-section-nav__inner', '.docs-channel']) {
    const docs = await page.locator(selector).evaluate((element) => ({
      left: element.getBoundingClientRect().left,
      width: element.getBoundingClientRect().width,
      padding: getComputedStyle(element).paddingInline,
    }));
    expect(docs).toEqual(alignment);
  }
  await expect(header.locator('[data-slot="container"]')).toHaveJSProperty(
    'clientWidth',
    width
  );
});

test('mobile docs use the current section in the navigation sheet', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/docs/getting-started/first-application');
  const sections = page.getByRole('navigation', {
    name: 'Documentation sections',
    exact: true,
  });
  await expect(
    sections.getByRole('link', { name: 'Getting Started', exact: true })
  ).toHaveAttribute('aria-current', 'true');
  await page
    .getByRole('button', { name: 'Open documentation navigation' })
    .click();
  const dialog = page.getByRole('dialog');
  await expect(
    dialog.getByRole('link', { name: 'First Application', exact: true })
  ).toHaveAttribute('aria-current', 'page');
  await expect(
    dialog.getByRole('link', { name: 'Core Concepts', exact: true })
  ).toHaveCount(0);
  await dialog.getByRole('link', { name: 'Installation', exact: true }).click();
  await expect(page).toHaveURL(/\/docs\/getting-started\/installation$/u);
  await expect(dialog).not.toBeVisible();
  await sections.getByRole('link', { name: 'Reference', exact: true }).click();
  await expect(page).toHaveURL(/\/docs\/reference$/u);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true);
});

test('docs prose renders inline code and the props outline reaches its section', async ({
  page,
}) => {
  await page.goto('/docs/getting-started');
  await expect(
    page.locator('section[aria-labelledby="the-shortest-path"] code').first()
  ).toHaveText('npx @askrjs/cli@latest create startkit my-app');
  await expect(
    page
      .locator('.docs-article')
      .getByRole('link', { name: 'First Application', exact: true })
  ).toHaveAttribute('href', '/docs/getting-started/first-application');
  await page.goto('/docs/components/dialog');
  await page
    .getByRole('complementary', { name: 'On this page' })
    .getByRole('link', { name: 'Published props', exact: true })
    .click();
  const heading = page.locator('#published-props');
  await expect(heading).toBeInViewport();
  const top = await heading.evaluate(
    (element) => element.getBoundingClientRect().top
  );
  const navBottom = await page
    .locator('.docs-section-nav')
    .evaluate((element) => element.getBoundingClientRect().bottom);
  expect(top).toBeGreaterThanOrEqual(navBottom);
});

test('themed previews keep their interactions and source together', async ({
  page,
}) => {
  await page.goto('/docs/components');
  const card = page.locator('[data-component-demo="project-card"]');
  const progress = card.getByRole('progressbar', { name: 'Tasks completed' });
  await expect(progress).toHaveAttribute('aria-valuenow', '7');
  await expect(
    progress.locator('[data-slot="progress-indicator"]')
  ).toBeVisible();
  await card.getByRole('button', { name: 'Approve final photos' }).click();
  await expect(progress).toHaveAttribute('aria-valuenow', '8');
  await card.getByText('View code').click();
  await expect(card.locator('pre code')).toContainText('<ProgressIndicator />');

  const orders = page.locator('[data-component-demo="order-filter"]');
  await orders.getByLabel('Filter orders by status').click();
  await page.getByRole('option', { name: 'Shipped' }).click();
  await expect(orders.getByText('1 order', { exact: true })).toBeVisible();
  await expect(
    orders.getByText('#1043 · Canvas tote', { exact: true })
  ).toBeVisible();
  await expect(
    orders.getByText('#1042 · Linen shirt', { exact: true })
  ).toHaveCount(0);
});

test('renaming a project keeps the example in place and restores focus', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/docs/components');
  const example = page.locator('[data-component-demo="project-settings"]');
  const rename = example.getByRole('button', { name: 'Rename project' });
  await rename.evaluate((button) => button.scrollIntoView({ block: 'center' }));
  const scrollY = await page.evaluate(() => window.scrollY);
  const triggerPosition = await rename.boundingBox();
  await rename.click();

  const dialog = page.getByRole('dialog', { name: 'Rename project' });
  const name = dialog.getByRole('textbox', { name: 'Project name' });
  await expect(name).toBeFocused();
  await expect(example.locator('[data-slot="dialog-overlay"]')).toBeVisible();
  await expect(page.locator('html')).toHaveCSS('overflow-y', 'hidden');
  expect(await rename.boundingBox()).toEqual(triggerPosition);
  await name.fill('Draft');
  await name.press('Home');
  await name.pressSequentially('New ');
  await expect(name).toHaveValue('New Draft');
  await name.press('Escape');
  await expect(rename).toBeFocused();
  expect(await rename.boundingBox()).toEqual(triggerPosition);
  expect(await page.evaluate(() => window.scrollY)).toBe(scrollY);

  await rename.press('Enter');
  await expect(name).toHaveValue('Spring collection');
  await name.fill('  ');
  await expect(
    dialog.getByRole('button', { name: 'Save changes' })
  ).toBeDisabled();
  await name.fill(' Summer collection ');
  await name.press('Enter');
  await expect(dialog).toBeHidden();
  await expect(
    example.getByText('Summer collection', { exact: true })
  ).toBeVisible();
  await expect(rename).toBeFocused();
  expect(await page.evaluate(() => window.scrollY)).toBe(scrollY);
});

test('example triggers retain themed button styles and interactions', async ({
  page,
}) => {
  await page.goto('/docs/components/dialog');
  const rename = page.getByRole('button', { name: 'Rename project' });
  await expect(rename).toHaveCSS('border-top-style', 'solid');
  await rename.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await expect(rename).toBeFocused();

  await page.goto('/docs/components/tooltip');
  const archive = page.getByRole('button', { name: 'Archive project' });
  await expect(archive).toHaveCSS('border-top-style', 'solid');
  await archive.hover();
  await expect(page.getByRole('tooltip')).toBeVisible();

  await page.goto('/docs/components/tabs');
  const delivery = page.getByRole('tab', { name: 'Delivery' });
  await expect(delivery).toHaveCSS('cursor', 'pointer');
  await expect(delivery).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await delivery.click();
  await expect(delivery).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toContainText('Packed');
});

test('API descriptions link to documented symbols and show interface fields', async ({
  page,
}) => {
  await page.goto('/docs/reference/api/askr/router');
  const decision = page.locator('#access-decision');
  await decision.getByRole('link', { name: 'RoutePolicy' }).click();
  await expect(page).toHaveURL(/#route-policy$/u);
  await expect(page.locator('#route-policy')).toBeInViewport();
  await expect(page.locator('#access-deny-decision pre')).toContainText(
    "kind: 'deny'"
  );
  await expect(page.locator('#access-deny-decision pre')).toContainText(
    'status: AccessDenyStatus'
  );
  await expect(page.locator('#create-route-registry h3')).not.toContainText(
    'type'
  );
});
