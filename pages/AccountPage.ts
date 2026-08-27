import { Page, Locator, expect } from '@playwright/test';

export class AccountPage {
  readonly page: Page;

  readonly acceptCookiesButton: Locator;
  readonly registerOption: Locator;

  readonly identificationInput: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly dataAuthorizationCheckbox: Locator;
  readonly registerButton: Locator;

  readonly accountNavigation: Locator;
  readonly dataLink: Locator;

  readonly updateInformationButton: Locator;
  readonly profileFirstNameInput: Locator;
  readonly profileLastNameInput: Locator;
  readonly alternateEmailInput: Locator;
  readonly phoneInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.acceptCookiesButton = page.getByRole('button', {
      name: 'Aceptar todo',
    });

    this.registerOption = page.locator('#show_register');

    this.identificationInput = page.getByRole('textbox', {
      name: 'Número de cédula Obligatorio',
    });

    this.firstNameInput = page.locator('#first_name');

    this.lastNameInput = page.locator('#last_name');

    this.emailInput = page.getByRole('textbox', {
      name: 'Dirección de correo electró',
    });

    this.passwordInput = page.getByRole('textbox', {
      name: 'Contraseña Obligatorio',
      exact: true,
    });

    this.confirmPasswordInput = page.getByRole('textbox', {
      name: 'Confirmar contraseña',
    });

    this.dataAuthorizationCheckbox = page.getByRole('checkbox', {
      name: 'Autorizo el tratamiento de',
    });

    this.registerButton = page.getByRole('button', {
      name: 'Registrarme',
    });

    this.accountNavigation = page.getByRole('navigation', {
      name: 'Páginas de cuenta',
    });

    this.dataLink = this.accountNavigation.getByRole('link', {
      name: 'Datos',
      exact: true,
    });

    this.updateInformationButton = page.getByRole('button', {
      name: 'Actualizar Información',
    });

    this.profileFirstNameInput = page.locator(
      'input[name="first_name"]:visible'
);

    this.profileLastNameInput = page.locator(
      'input[name="last_name"]'
    );

    this.alternateEmailInput = page.locator(
      'input[name="aux_email"]'
    );

    this.phoneInput = page.locator(
      'input[name="billing_phone"]'
    );

    this.saveButton = page.getByRole('button', {
      name: 'Guardar',
      exact: true,
    });
  }

  async goToRegister(): Promise<void> {
    await this.page.goto('/mi-cuenta/');

    if (await this.acceptCookiesButton.isVisible()) {
      await this.acceptCookiesButton.click();
    }

    await this.registerOption.click();

    await this.firstNameInput.waitFor({
      state: 'visible',
    });
  }

  async registerUser(
    identification: string,
    firstName: string,
    lastName: string,
    email: string,
    password: string
  ): Promise<void> {
    await this.identificationInput.fill(identification);
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(password);

    await this.dataAuthorizationCheckbox.check();

    await this.registerButton.click();
  }

  async goToPersonalData(): Promise<void> {
    await this.dataLink.click();

    await this.updateInformationButton.waitFor({
      state: 'visible',
    });
  }

  async openPersonalDataEditor(): Promise<void> {
  // Reintentamos la apertura únicamente si el formulario no aparece.
  await expect(async () => {
    await this.updateInformationButton.click();

    await expect(this.profileFirstNameInput).toBeVisible({
      timeout: 5000,
    });
  }).toPass({
    timeout: 15000,
  });
}

  async updatePersonalData(
    firstName: string,
    lastName: string,
    alternateEmail: string,
    phone: string
  ): Promise<void> {
    await this.profileFirstNameInput.fill(firstName);
    await this.profileLastNameInput.fill(lastName);
    await this.alternateEmailInput.fill(alternateEmail);
    await this.phoneInput.fill(phone);

    await this.saveButton.click();
  }
}