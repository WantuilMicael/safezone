import { expect, test } from './fixtures';

test('shows the latest news on the home page and all on the news page', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('.news-card')).toHaveCount(3);

  await page.getByRole('link', { name: 'Ver todas' }).click();
  await expect(page).toHaveURL('/noticias');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Notícias' })
  ).toBeInViewport();
  await expect(page.locator('.news-article').first()).toBeVisible();
});

test('shows the emergency contacts even without the API', async ({ page }) => {
  await page.route('**/api/**', (route) => route.abort());
  await page.goto('/');
  const section = page.getByRole('region', { name: 'Contatos de Emergência' });

  await expect(section.getByRole('listitem')).toHaveCount(5);
  await expect(
    section.getByRole('link', { name: 'Ligar para Polícia Militar: 190' })
  ).toHaveAttribute('href', 'tel:190');
  await expect(
    section.getByRole('link', { name: 'Delegacia Online' })
  ).toHaveAttribute('href', 'https://delegaciaonline.pcivil.rj.gov.br/');
});

test('sends a contact message', async ({ page }) => {
  await page.goto('/faleconosco');
  await page.getByLabel('Nome').fill('Ana Teste');
  await page.getByLabel('E-mail').fill('ana@example.com');
  await expect(page.getByLabel('CEP')).toHaveCount(0);
  await page.getByLabel('Cidade').fill('São Gonçalo');
  await page.getByLabel('Estado').fill('Rio de Janeiro');
  await page.getByLabel('Mensagem').fill('Mensagem de teste');
  await page.getByRole('button', { name: 'Enviar Mensagem' }).click();

  await expect(page.getByRole('status')).toContainText('Mensagem enviada.');
  await expect(page.getByLabel('Mensagem')).toHaveValue('');
});

test('keeps the text when the message cannot be sent', async ({ page }) => {
  await page.route('**/api/contact', (route) => route.abort());
  await page.goto('/faleconosco');
  await page.getByLabel('Nome').fill('Ana Teste');
  await page.getByLabel('E-mail').fill('ana@example.com');
  await page.getByLabel('Mensagem').fill('Mensagem de teste');
  await page.getByRole('button', { name: 'Enviar Mensagem' }).click();

  await expect(page.getByRole('alert')).toContainText('Não foi possível');
  await expect(page.getByLabel('Mensagem')).toHaveValue('Mensagem de teste');
});

for (const width of [320, 768, 1280]) {
  test(`fits the screen with ${width} pixels`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });

    for (const path of ['/', '/noticias', '/quemsomos', '/faleconosco']) {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      );
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });
}

test('opens the menu on small screens', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Abrir menu' }).click();
  await page
    .getByRole('navigation', { name: 'Navegação principal' })
    .getByRole('link', { name: 'Quem Somos' })
    .click();

  await expect(page).toHaveURL('/quemsomos');
});
