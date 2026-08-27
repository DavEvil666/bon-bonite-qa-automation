import { test, expect } from '@playwright/test';

import { PqrsPage } from '../pages/PqrsPage';

test('Validar mensaje de error al ingresar teléfono inválido en PQRS', async ({ page }) => {
  const pqrsPage = new PqrsPage(page);

  const timestamp = Date.now().toString();

  const documentNumber = timestamp.slice(-10);
  const email = `qa.pqrs.${timestamp}@example.com`;

  console.log('\nDatos escenario PQRS');
  console.log(`Documento: ${documentNumber}`);
  console.log(`Correo: ${email}\n`);

  // Ingresamos al módulo PQRS.
  await pqrsPage.goToPqrs();

  // Completamos el formulario con un teléfono inválido.
  await pqrsPage.completeFormWithInvalidPhone(
    documentNumber,
    email
  );

  // Intentamos enviar la información.
  await pqrsPage.submitForm();

  // Validamos que el formulario impida continuar
  // y muestre el mensaje correspondiente.
  await expect(
    pqrsPage.phoneValidationError
  ).toBeVisible({
    timeout: 15000,
  });
});