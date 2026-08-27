import { Page, Locator, expect } from '@playwright/test';

export class PqrsPage {
  readonly page: Page;

  readonly acceptCookiesButton: Locator;
  readonly storeInput: Locator;
  readonly customerNameInput: Locator;
  readonly addressInput: Locator;
  readonly documentTypeInput: Locator;
  readonly documentNumberInput: Locator;
  readonly phoneInput: Locator;
  readonly emailInput: Locator;
  readonly requestTypeInput: Locator;
  readonly descriptionInput: Locator;
  readonly authorizationCheckbox: Locator;
  readonly createPqrsButton: Locator;
  readonly phoneValidationError: Locator;

  constructor(page: Page) {
    this.page = page;

    this.acceptCookiesButton = page.getByRole('button', {
      name: 'Aceptar todo',
    });

    this.storeInput = page.getByRole('textbox', {
      name: 'Selecciona un punto de venta',
    });

    this.customerNameInput = page.getByRole('textbox', {
      name: 'Nombre completo del cliente *',
    });

    this.addressInput = page.getByRole('textbox', {
      name: 'Dirección y ciudad *',
    });

    this.documentTypeInput = page.getByRole('textbox', {
      name: 'Selecciona el tipo de',
    });

    this.documentNumberInput = page.getByRole('textbox', {
      name: 'Número de documento *',
    });

    this.phoneInput = page.getByRole('textbox', {
      name: 'Teléfono *',
    });

    this.emailInput = page.getByRole('textbox', {
      name: 'Correo electrónico *',
    });

    this.requestTypeInput = page.getByRole('textbox', {
      name: 'Selecciona una opción',
    });

    this.descriptionInput = page.getByRole('textbox', {
      name: 'Descripción de la solicitud *',
    });

    this.authorizationCheckbox = page
      .locator('.forminator-checkbox-box')
      .first();

    this.createPqrsButton = page.getByRole('button', {
      name: 'CREAR PQRS',
    });

    this.phoneValidationError = page
     .getByRole('alert')
     .getByText('Introduce un número de teléfono válido.');
  }

  async goToPqrs(): Promise<void> {
    await this.page.goto('/pqrs/', {
      waitUntil: 'domcontentloaded',
    });

    if (await this.acceptCookiesButton.isVisible()) {
      await this.acceptCookiesButton.click();
    }

    await expect(
      this.customerNameInput
    ).toBeVisible({
      timeout: 15000,
    });
  }

  async completeFormWithInvalidPhone(
    documentNumber: string,
    email: string
  ): Promise<void> {
    await this.storeInput.click();

    await this.page.getByRole('option', {
      name: 'Bon-Bonite Sucre',
    }).click();

    await this.customerNameInput.fill(
      'QA Automation'
    );

    await this.addressInput.fill(
      'Calle falsa 123 - Sucre'
    );

    await this.documentTypeInput.click();

    await this.page.getByRole('option', {
      name: 'Cédula de Ciudadanía (CC)',
    }).click();

    await this.documentNumberInput.fill(
      documentNumber
    );

    // Usamos un teléfono inválido intencionalmente
    // para validar la regla del formulario.
    await this.phoneInput.fill(
      '123456'
    );

    await this.emailInput.fill(
      email
    );

    await this.requestTypeInput.click();

    await this.page.getByRole('option', {
      name: 'Consultas y solicitudes de información',
    }).click();

    await this.descriptionInput.fill(
      'Validación automatizada del formulario PQRS.'
    );

    await this.authorizationCheckbox.click();
  }

  async submitForm(): Promise<void> {
    await expect(
      this.createPqrsButton
    ).toBeVisible();

    await this.createPqrsButton.click();
  }
}