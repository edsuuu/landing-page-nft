import { expect, test } from '@playwright/test';

for (const width of [320, 375, 768, 1024, 1440, 1920]) {
  test(`cabe em ${width}px sem rolagem lateral`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);

    for (const image of await page.locator('img').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect(image).not.toHaveJSProperty('naturalWidth', 0);
    }

    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: `test-results/fotos/${testInfo.project.name}-${width}.png`, fullPage: true });

    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));

    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
  });
}

for (const [label, title] of [
  ['Criadores', 'Top Criadores'],
  ['Coleção', 'Última coleção NFT'],
  ['Sobre', 'Porque escolher-nos?'],
  ['Contato', 'Pronto para o próximo lançamento de NFT?'],
] as const) {
  test(`link ${label} leva para a seção`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const heading = page.getByRole('heading', { level: 2, name: title });
    await expect(heading).not.toBeInViewport();
    await page.getByRole('link', { name: label, exact: true }).click();
    await expect(heading).toBeInViewport();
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

test('contato só avisa que é demonstração com e-mail válido', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');

  const email = page.getByLabel('Seu e-mail');
  const submit = page.getByRole('button', { name: 'Enviar Email' });
  const status = page.getByRole('status');

  await submit.click();
  await expect(email).toBeFocused();
  await expect(status).toBeEmpty();

  await email.fill('sem-arroba');
  await submit.click();
  await expect(status).toBeEmpty();

  await email.fill('teste@example.com');
  await submit.click();
  await expect(status).toHaveText('Página de demonstração: o envio ainda não está ligado.');
  await page.screenshot({ path: `test-results/fotos/${testInfo.project.name}-aviso.png` });
});
