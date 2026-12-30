import { expect, test } from './fixtures';

test('publishes an occurrence only while it is approved', async ({ page }) => {
  const header = page.getByRole('banner');
  const dialog = page.getByRole('dialog');
  const link = header.getByRole('link', { name: 'Moderação' });
  const counter = page.locator('.header-counter-value');
  const item = page
    .getByRole('listitem')
    .filter({ hasText: 'Relato para moderação' });
  const openTab = (name: string) =>
    page
      .getByRole('group', { name: 'Filtrar por situação' })
      .getByRole('button', { name })
      .click();

  await page.goto('/moderacao');
  await expect(
    page.getByText('Entre com uma conta de moderador para acessar esta página.')
  ).toBeVisible();
  await expect(link).toHaveCount(0);

  const report = await page.request.post('/api/occurrences', {
    data: {
      type: 'THEFT',
      description: 'Relato para moderação',
      address: 'Rua Privada, 123',
      neighborhood: 'Barreto',
      city: 'São Gonçalo',
      state: 'Rio de Janeiro',
      latitude: -22.86,
      longitude: -43.03,
    },
  });
  expect(report.status()).toBe(204);

  // Account created by compose.test.yaml
  await header.getByRole('button', { name: 'Entrar' }).click();
  await dialog.getByLabel('Usuário ou E-mail').fill('moderador@example.com');
  await dialog.getByLabel('Senha', { exact: true }).fill('senha-de-teste');
  await dialog.locator('[type=submit]').click();
  await expect(link).toBeVisible();
  await expect(item).toContainText('Barreto — São Gonçalo');
  await expect(page.getByText('Rua Privada')).toHaveCount(0);

  const logout = header.getByRole('button', { name: 'Sair da conta' });
  for (const width of [320, 768, 900, 1024, 1280]) {
    await page.setViewportSize({ width, height: 720 });
    await expect(logout).toBeInViewport({ ratio: 1 });
  }

  await item.getByRole('button', { name: 'Aprovar' }).click();
  await expect(page.getByText('Ocorrência em Barreto aprovada.')).toBeVisible();
  await expect(item).toHaveCount(0);
  await expect(counter).toHaveText('1');
  await header.getByRole('link', { name: 'Início' }).click();
  const marker = page.getByRole('button', { name: 'Furto: Barreto' });
  await expect(marker).toBeVisible();

  await link.click();
  await openTab('Aprovadas');
  await item.getByRole('button', { name: 'Recusar' }).click();
  await expect(item).toHaveCount(0);
  await expect(counter).toHaveText('0');
  await openTab('Recusadas');
  await expect(item).toBeVisible();
});

test('does not open for accounts without permission', async ({ page }) => {
  await page.request.post('/api/auth/register', {
    data: {
      name: 'Visitante Teste',
      email: `visitante-${Date.now()}@example.com`,
      password: 'senha-de-teste',
    },
  });
  await page.goto('/moderacao');

  await expect(
    page.getByText('Esta página é restrita a moderadores.')
  ).toBeVisible();
  await expect(
    page.getByRole('banner').getByRole('link', { name: 'Moderação' })
  ).toHaveCount(0);
});
