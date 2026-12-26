import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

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

for (const width of [375, 1440]) {
  test(`axe não acha violação A nem AA em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    const axe = () => new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();

    expect((await axe()).violations).toEqual([]);

    if (width >= 768) return;

    await page.getByRole('button', { name: 'Abrir menu' }).click();
    expect((await axe()).violations).toEqual([]);
  });

  // O axe não mede texto sobre degradê: aqui o texto some da foto e o pixel mais claro atrás dele vira o fundo.
  test(`texto sobre degradê tem contraste AA em ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);

    const texts = await page.evaluate(() => {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const found = [];

      while (walker.nextNode()) {
        const range = document.createRange();
        range.selectNodeContents(walker.currentNode);

        const style = getComputedStyle(walker.currentNode.parentElement!);
        const size = parseFloat(style.fontSize);
        const isGradient = style.backgroundClip === 'text';

        found.push({
          text: walker.currentNode.textContent,
          color: isGradient ? getComputedStyle(document.documentElement).getPropertyValue('--color-iris') : style.color,
          minimum: size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700) ? 3 : 4.5,
          boxes: [...range.getClientRects()].map(({ x, y, width, height }) => ({ x, y, width, height })),
        });
      }

      return found.filter(({ boxes }) => boxes.some(({ width }) => width > 0));
    });

    expect(texts.length).toBeGreaterThan(40);

    await page.addStyleTag({ content: '* { color: transparent !important } .bg-clip-text { background: none !important }' });
    const photo = (await page.screenshot({ fullPage: true })).toString('base64');

    const results = await page.evaluate(
      async ({ texts, photo }) => {
        const image = new Image();
        image.src = `data:image/png;base64,${photo}`;
        await image.decode();

        const canvas = document.createElement('canvas');
        canvas.width = image.width;
        canvas.height = image.height;
        const context = canvas.getContext('2d', { willReadFrequently: true })!;

        const brightest = (x: number, y: number, width: number, height: number) => {
          const { data } = context.getImageData(x, y, Math.max(1, width), Math.max(1, height));
          let result = 0;

          for (let index = 0; index < data.length; index += 4) {
            const [red, green, blue] = [...data.subarray(index, index + 3)].map((channel) => {
              const value = channel / 255;

              return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
            });

            result = Math.max(result, 0.2126 * red! + 0.7152 * green! + 0.0722 * blue!);
          }

          return result;
        };

        const foregrounds = texts.map(({ color }) => {
          context.fillStyle = color;
          context.fillRect(0, 0, 1, 1);

          return brightest(0, 0, 1, 1);
        });

        context.drawImage(image, 0, 0);

        return texts.map(({ text, minimum, boxes }, index) => {
          const background = Math.max(
            ...boxes.map(({ x, y, width, height }) =>
              brightest(Math.ceil(x), Math.ceil(y), Math.floor(width) - 1, Math.floor(height) - 1),
            ),
          );
          const ratio = (foregrounds[index]! + 0.05) / (background + 0.05);

          return { text, minimum, ratio: Number(ratio.toFixed(2)) };
        });
      },
      { texts, photo },
    );

    const [tightest] = results.toSorted((first, second) => first.ratio / first.minimum - second.ratio / second.minimum);
    console.log(`${testInfo.project.name} ${width}px, contraste mais apertado:`, tightest);

    expect(results.filter(({ ratio, minimum }) => ratio < minimum)).toEqual([]);
  });
}

const contentStops = [
  'Ver Todos Coletores',
  'Ver todos Coletores',
  'email',
  'Enviar Email',
  'WhatsApp',
  'Facebook',
  'Instagram',
  'YouTube',
  'Explorar',
  'NFT',
  'Colecionáveis',
  'Realidade virtual',
  'Centro de ajuda',
  'Parceiros',
  'Blog',
  'Boletim de Notícias',
  'Sobre nós',
  'Carreiras',
  'Apoiar',
  'Boletim de Notícias',
  'Política de Privacidade',
  'Termos & Condições',
];

const menuStops = ['Criadores', 'Coleção', 'Sobre', 'Contato', 'Login', 'Register'];

function readFocus(page: Page) {
  return page.evaluate(() => {
    const element = document.activeElement as HTMLElement;
    const { x, y, width, height } = element.getBoundingClientRect();
    const { outlineStyle, outlineWidth } = getComputedStyle(element);
    const top = document.elementFromPoint(x + width / 2, y + height / 2);

    return {
      name: element.ariaLabel ?? element.querySelector('img')?.alt ?? (element.textContent || element.id),
      outline: `${outlineStyle} ${outlineWidth}`,
      isUncovered: element.contains(top),
    };
  });
}

async function expectTabStop(page: Page, name: string) {
  await page.keyboard.press('Tab');
  await expect.poll(() => readFocus(page)).toEqual({ name, outline: 'solid 2px', isUncovered: true });
}

for (const { width, stops } of [
  { width: 375, stops: ['Início', 'Abrir menu', ...contentStops] },
  { width: 1440, stops: ['Início', ...menuStops, ...contentStops] },
]) {
  test(`Tab segue a ordem da tela com foco visível em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    for (const name of stops) {
      await expectTabStop(page, name);
    }
  });
}

test('menu do celular funciona só com o teclado e fecha quando o foco sai', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Abrir menu' }).focus();
  await page.keyboard.press('Enter');

  for (const name of menuStops) {
    await expectTabStop(page, name);
    if (name === 'Coleção') await page.screenshot({ path: `test-results/menu/${testInfo.project.name}-foco.png` });
  }

  await expectTabStop(page, 'Ver Todos Coletores');
  await expect(page.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute('aria-expanded', 'false');
});

test('link e botão têm pelo menos 44 por 44 px no celular', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Abrir menu' }).click();

  const targets = page.locator('a:visible, button:visible, input:visible');
  await expect(targets).toHaveCount(2 + menuStops.length + contentStops.length);

  const small = await targets.evaluateAll((elements) =>
    elements
      .map((element) => ({ html: element.outerHTML, size: element.getBoundingClientRect() }))
      .filter(({ size }) => size.width < 43.99 || size.height < 43.99),
  );

  expect(small).toEqual([]);
});

test('com movimento reduzido nada fica invisível nem rola animado', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');

  const invisible = await page.locator('body *').evaluateAll((elements) =>
    elements.filter((element) => getComputedStyle(element).opacity === '0').map((element) => element.outerHTML),
  );

  expect(invisible).toEqual([]);
});

test('com movimento ligado cada bloco aparece ao entrar na tela', async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'smooth');
  await expect(page.getByRole('heading', { name: 'Crie e venda seus NFTs' })).toHaveCSS('opacity', '0');

  for (const block of await page.locator('.reveal').all()) {
    await block.scrollIntoViewIfNeeded();
    await expect(block).toHaveCSS('opacity', '1');
  }

  await page.screenshot({ path: `test-results/fotos/${testInfo.project.name}-movimento.png`, fullPage: true });
});
