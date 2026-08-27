import { test, expect } from '@playwright/test';

test('Validar carga de la página principal de Bon-Bonite', async ({ page }) => {

  await page.goto('/');

  await expect(page).toHaveTitle(/Bon-Bonite/i);

  await expect(
    page.getByRole('link', { name: 'Mi cuenta' }).first()
  ).toBeVisible();

});