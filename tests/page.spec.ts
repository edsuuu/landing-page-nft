import { expect, test } from '@playwright/test';

for (const width of [320, 375, 768, 1024, 1440, 1920]) {
  test(`cabe em ${width}px sem rolagem lateral`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `test-results/fotos/${testInfo.project.name}-${width}.png`, fullPage: true });

    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));

    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
  });
}

test('menu do celular abre, fecha com Esc e devolve o foco', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');

  const link = page.getByRole('link', { name: 'Coleção' });
  await expect(link).toBeHidden();

  await page.getByRole('button', { name: 'Abrir menu' }).click();
  const toggle = page.getByRole('button', { name: 'Fechar menu' });
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(link).toBeVisible();
  await page.screenshot({ path: `test-results/menu/${testInfo.project.name}.png` });

  await page.keyboard.press('Escape');
  await expect(link).toBeHidden();
  await expect(page.getByRole('button', { name: 'Abrir menu' })).toBeFocused();
});
