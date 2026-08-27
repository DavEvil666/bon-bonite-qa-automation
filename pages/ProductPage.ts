import { Page, Locator, expect } from '@playwright/test';

export class ProductPage {
  readonly page: Page;

  readonly bagsButton: Locator;
  readonly productDetails: Locator;
  readonly secondColorOption: Locator;
  readonly addToCartButton: Locator;
  readonly checkoutLink: Locator;

  constructor(page: Page) {
    this.page = page;

    this.bagsButton = page.getByRole('button', {
      name: 'Bolsos',
    });

    this.productDetails = page.getByRole('link', {
      name: 'Mostrar detalles',
    });

    this.secondColorOption = page.locator(
      '.bonbonite_colors > li:nth-child(2) > a'
    );

    this.addToCartButton = page.getByRole('button', {
      name: 'Añadir al carrito',
    });

    this.checkoutLink = page.getByRole('link', {
      name: 'Finalizar compra',
    });
  }

  async goToBags(): Promise<void> {
  await this.page.goto('/', {
    waitUntil: 'domcontentloaded',
  });

  await expect(this.bagsButton).toBeVisible({
    timeout: 15000,
  });

  await this.bagsButton.click();

  await expect(
    this.productDetails.first()
  ).toBeVisible({
    timeout: 15000,
  });
}

  async selectProduct(): Promise<void> {
    const product = this.productDetails.nth(2);

    const productUrl = await product.getAttribute('href');

    if (!productUrl) {
      throw new Error(
        'No se encontró la URL del producto'
      );
    }

    // Navegamos directamente al detalle del producto.
    await this.page.goto(productUrl);

    await expect(this.page).toHaveURL(/producto/i);

    // Algunos productos permiten seleccionar color.
    if (await this.secondColorOption.isVisible()) {
      await this.secondColorOption.click();
    }

    await expect(
      this.addToCartButton
    ).toBeVisible({
      timeout: 15000,
    });
  }

  async addProductToCart(): Promise<void> {
    await this.addToCartButton.click();

    const cartLink = this.page.getByRole('link', {
      name: '1',
      exact: true,
    });

    await expect(cartLink).toBeVisible({
      timeout: 15000,
    });

    await cartLink.click();

    await expect(
      this.checkoutLink
    ).toBeVisible({
      timeout: 15000,
    });
  }

  async goToCheckout(): Promise<void> {
    await this.checkoutLink.click();

    await expect(
      this.page.getByRole('heading', {
        name: 'Finalizar compra',
      })
    ).toBeVisible();
  }
}