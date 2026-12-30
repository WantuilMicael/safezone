import { expect, test } from './fixtures';

test('reports an occurrence and shows it on the map', async ({ page }) => {
  const dialog = page.getByRole('dialog');
  const submit = dialog.getByRole('button', { name: 'Registrar' });

  await page.goto('/');
  await expect(page.getByText('Nenhuma ocorrência registrada.')).toBeVisible();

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
  await expect(dialog.getByText('Ocorrência registrada.')).toBeVisible();
  await dialog.getByRole('button', { name: 'Fechar', exact: true }).click();

  const marker = page.getByRole('button', { name: 'Arrastão: Tribobó' });
  await expect(marker).toBeVisible();
  await expect(page.getByText('Tribobó — São Gonçalo')).toBeVisible();
  await expect(page.locator('.header-counter-value')).toHaveText('1');
  await expect(page.getByText('Rua Privada')).toHaveCount(0);

  const filters = page.getByRole('group', { name: 'Filtrar ocorrências' });
  await filters.getByRole('button', { name: 'Roubo de Veículo' }).click();
  await expect(marker).toHaveCount(0);
  await filters.getByRole('button', { name: 'Arrastão' }).click();
  await expect(marker).toBeVisible();
});
