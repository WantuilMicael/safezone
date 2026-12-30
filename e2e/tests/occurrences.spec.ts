import { expect, test } from './fixtures';

test('reports an occurrence, which waits for moderation', async ({ page }) => {
  const dialog = page.getByRole('dialog');
  const submit = dialog.getByRole('button', { name: 'Registrar' });

  await page.goto('/');
  await page.getByRole('button', { name: 'Registrar Ocorrência' }).click();
  await dialog.getByLabel('Endereço').fill('Rua Privada, 123');
  await dialog.getByLabel('Bairro').fill('Tribobó');
  await dialog.getByLabel('Tipo de Ocorrência').selectOption('Arrastão');
  await submit.click();
  await expect(dialog.getByRole('alert')).toHaveText(
    'Marque no mapa o local da ocorrência.'
  );

  await dialog.locator('.location-map').click({ position: { x: 200, y: 80 } });
  await submit.click();
  await expect(dialog.getByRole('status')).toContainText(
    'Ela aparecerá no mapa depois de analisada'
  );

  await page.reload();
  await expect(page.getByText('Nenhuma ocorrência publicada.')).toBeVisible();
  await expect(page.locator('.header-counter-value')).toHaveText('0');
});

test('shows the published occurrences on the map', async ({ page }) => {
  // There is no page to approve occurrences, so the answers are simulated
  await page.route('**/api/occurrences', (route) =>
    route.fulfill({
      json: {
        occurrences: [
          {
            id: '1',
            type: 'MASS_ROBBERY',
            neighborhood: 'Tribobó',
            city: 'São Gonçalo',
            latitude: -22.86,
            longitude: -43.03,
            createdAt: new Date().toISOString(),
          },
        ],
      },
    })
  );
  await page.route('**/api/statistics', (route) =>
    route.fulfill({ json: { year: 2026, totalOccurrences: 1 } })
  );
  await page.goto('/');

  const marker = page.getByRole('button', { name: 'Arrastão: Tribobó' });
  await expect(marker).toBeVisible();
  await expect(page.getByText('Tribobó — São Gonçalo')).toBeVisible();
  await expect(page.locator('.header-counter-value')).toHaveText('1');

  const filters = page.getByRole('group', { name: 'Filtrar ocorrências' });
  await filters.getByRole('button', { name: 'Roubo de Veículo' }).click();
  await expect(marker).toHaveCount(0);
  await filters.getByRole('button', { name: 'Arrastão' }).click();
  await expect(marker).toBeVisible();
});
