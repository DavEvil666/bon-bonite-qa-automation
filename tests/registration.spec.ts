import { test, expect } from '@playwright/test';
import { AccountPage } from '../pages/AccountPage';

test('Registrar usuario y modificar sus datos correctamente', async ({ page }) => {
  const accountPage = new AccountPage(page);

  const timestamp = Date.now().toString();

  const identification = timestamp.slice(-10);
  const email = `qa.automation.${timestamp}@example.com`;
  const password = 'QaAutomation2026*';

  const firstName = 'QA';
  const lastName = 'Automation';

  const updatedFirstName = 'QA Actualizado';
  const updatedLastName = 'Automation Test';
  const alternateEmail = `qa.updated.${timestamp}@example.com`;
  const phone = '3001234567';

  console.log('\nUsuario de prueba generado');
  console.log(`Cédula: ${identification}`);
  console.log(`Correo: ${email}\n`);

  await accountPage.goToRegister();

  await accountPage.registerUser(
    identification,
    firstName,
    lastName,
    email,
    password
  );

  // Validamos que el registro fue exitoso.
  await expect(
    page.getByRole('heading', {
      name: `Hola, ${firstName}.`,
    })
  ).toBeVisible();

  await expect(accountPage.dataLink).toBeVisible();

  // Ingresamos a la administración de datos personales.
  await accountPage.goToPersonalData();

  await accountPage.openPersonalDataEditor();

  // Modificamos información del usuario.
  await accountPage.updatePersonalData(
    updatedFirstName,
    updatedLastName,
    alternateEmail,
    phone
  );

  // Volvemos a abrir el formulario para comprobar persistencia.
  await accountPage.openPersonalDataEditor();

  await expect(
    accountPage.profileFirstNameInput
  ).toHaveValue(updatedFirstName);

  await expect(
    accountPage.profileLastNameInput
  ).toHaveValue(updatedLastName);

  await expect(
    accountPage.alternateEmailInput
  ).toHaveValue(alternateEmail);

  await expect(
    accountPage.phoneInput
  ).toHaveValue(phone);
});