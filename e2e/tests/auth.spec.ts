import { expect, test } from './fixtures';

test('registers, keeps the session, logs out and logs in', async ({ page }) => {
  const email = `teste-${Date.now()}@example.com`;
  const header = page.getByRole('banner');
  const dialog = page.getByRole('dialog');
  const loginButton = header.getByRole('button', { name: 'Entrar' });

  await page.goto('/');
  await loginButton.click();
  await dialog.getByRole('button', { name: 'Cadastrar' }).click();
  await dialog.getByLabel('Usuário ou E-mail').fill(email);
  await dialog.getByLabel('Nome completo').fill('Maria Teste');
  await dialog.getByLabel('Senha', { exact: true }).fill('senha-de-teste');
  await dialog.getByLabel('Confirmar Senha').fill('senha-diferente');

  // Each field is shown on its own
  const password = dialog.getByLabel('Senha', { exact: true });
  await expect(password).toHaveAttribute('type', 'password');
  await dialog.getByRole('button', { name: 'Mostrar senha' }).first().click();
  await expect(password).toHaveAttribute('type', 'text');
  await expect(password).toHaveValue('senha-de-teste');
  await expect(dialog.getByLabel('Confirmar Senha')).toHaveAttribute(
    'type',
    'password'
  );
  await dialog.getByRole('button', { name: 'Ocultar senha' }).click();
  await expect(password).toHaveAttribute('type', 'password');

  await dialog.locator('[type=submit]').click();
  await expect(dialog.getByRole('alert')).toHaveText(
    'As senhas não são iguais.'
  );

  await dialog.getByLabel('Confirmar Senha').fill('senha-de-teste');
  await dialog.locator('[type=submit]').click();
  await expect(header.getByTitle('Maria Teste')).toBeVisible();

  const [cookie] = await page.context().cookies('http://localhost:8080/api');
  expect(cookie).toMatchObject({ httpOnly: true, secure: true });

  await page.reload();
  await header.getByRole('button', { name: 'Sair da conta' }).click();
  await loginButton.click();
  await dialog.getByLabel('Usuário ou E-mail').fill(email);
  await dialog.getByLabel('Senha', { exact: true }).fill('errada');
  await dialog.locator('[type=submit]').click();
  await expect(dialog.getByRole('alert')).toHaveText(
    'E-mail ou senha incorretos.'
  );

  await dialog.getByLabel('Senha', { exact: true }).fill('senha-de-teste');
  await dialog.locator('[type=submit]').click();
  await expect(header.getByTitle('Maria Teste')).toBeVisible();
});
