import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;

  readonly continueButton: Locator;
  readonly phoneInput: Locator;
  readonly stateSelector: Locator;
  readonly citySelector: Locator;
  readonly addressInput: Locator;
  readonly dataAuthorizationCheckbox: Locator;

  readonly placeOrderButton: Locator;
  readonly wompiButton: Locator;
  readonly paymentDialog: Locator;

  constructor(page: Page) {
    this.page = page;

    this.continueButton = page.getByRole('button', {
      name: 'Continuar',
    });

    this.phoneInput = page.getByRole('textbox', {
      name: 'Teléfono',
      exact: true,
    });

    this.stateSelector = page.locator(
      'select[name="billing_state"]'
    );

    this.citySelector = page.locator(
      'select[name="billing_city"]'
    );

    this.addressInput = page.getByRole('textbox', {
      name: 'Dirección',
      exact: true,
    });

    this.dataAuthorizationCheckbox = page.getByRole(
      'checkbox',
      {
        name: 'Autorizo el tratamiento de',
      }
    );

    this.placeOrderButton = page.getByRole('button', {
      name: 'Realizar el pedido',
    });

    this.wompiButton = page.getByRole('button', {
      name: 'Paga con Wompi',
    });

    this.paymentDialog = page.getByRole('dialog', {
      name: 'Pagar',
    });
  }

  async continueCheckout(): Promise<void> {
    await expect(this.continueButton).toBeVisible();

    await this.continueButton.click();
  }

  async completeBillingInformation(): Promise<void> {
    await this.phoneInput.fill('3006572987');

    // Datos utilizados en el remapeo exitoso.
    await this.stateSelector.selectOption({
      label: 'Cundinamarca',
    });

    // Esperamos a que WooCommerce cargue las ciudades.
    await expect(
      this.citySelector.locator('option', {
        hasText: 'Anapoima',
      })
    ).toBeAttached({
      timeout: 15000,
    });

    await this.citySelector.selectOption({
      label: 'Anapoima',
    });

    await this.addressInput.fill(
      'calle falsa 123'
    );

    await this.dataAuthorizationCheckbox.check();

    await expect(
      this.dataAuthorizationCheckbox
    ).toBeChecked();
  }

  async placeOrder(): Promise<void> {
    await expect(
      this.placeOrderButton
    ).toBeVisible({
      timeout: 15000,
    });

    await this.placeOrderButton.click();
  }

  async openPaymentGateway(): Promise<void> {
    await expect(
      this.wompiButton
    ).toBeVisible({
      timeout: 15000,
    });

    await this.wompiButton.click();

    await expect(
      this.paymentDialog
    ).toBeVisible({
      timeout: 15000,
    });
  }
}