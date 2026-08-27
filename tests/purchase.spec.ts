import { test, expect } from '@playwright/test';

import { AccountPage } from '../pages/AccountPage';
import { ProductPage } from '../pages/ProductPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('Comprar un producto y validar acceso a la pasarela de pago', async ({ page }) => {
  const accountPage = new AccountPage(page);
  const productPage = new ProductPage(page);
  const checkoutPage = new CheckoutPage(page);

  const timestamp = Date.now().toString();

  const identification = timestamp.slice(-10);
  const email = `qa.purchase.${timestamp}@example.com`;
  const password = 'QaAutomation2026*';

  console.log('\nUsuario para escenario de compra');
  console.log(`Cédula: ${identification}`);
  console.log(`Correo: ${email}\n`);

  // Creamos un usuario independiente para este escenario.
  await accountPage.goToRegister();

  await accountPage.registerUser(
    identification,
    'QA',
    'Compra',
    email,
    password
  );

  await expect(
    page.getByRole('heading', {
      name: 'Hola, QA.',
    })
  ).toBeVisible();

  // Seleccionamos un producto de Bolsos.
  await productPage.goToBags();

  await productPage.selectProduct();

  await productPage.addProductToCart();

  // Validamos que el producto llegó al carrito.
  await expect(
    productPage.checkoutLink
  ).toBeVisible();

  await productPage.goToCheckout();

  // Continuamos hacia la facturación.
  await checkoutPage.continueCheckout();

  // Completamos la información requerida.
  await checkoutPage.completeBillingInformation();

  // Avanzamos al pago.
  await checkoutPage.placeOrder();

  // Abrimos Wompi sin realizar una transacción real.
  await checkoutPage.openPaymentGateway();

  // Validamos que llegamos correctamente a la pasarela.
  await expect(
    checkoutPage.paymentDialog
  ).toBeVisible();
});