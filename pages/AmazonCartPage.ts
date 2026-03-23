import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class AmazonCartPage extends BasePage {
  readonly cartItems: Locator;
  readonly emptyCartTitle: Locator;
  readonly subtotalLabel: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator('.sc-list-item-content');
    // El texto del header h1 principal cuando el carrito se queda sin items
    this.emptyCartTitle = page
      .locator('h1')
      .filter({ hasText: /está vacío/i })
      .or(page.locator('.sc-your-amazon-cart-is-empty'));
    this.subtotalLabel = page.locator('#sc-subtotal-label-activecart');
  }

  async removeAllItems() {
    // Esperar a que el carrito cargue: ya sea mostrando items o vacío
    await Promise.race([
      this.page
        .waitForSelector('.sc-list-item-content', { state: 'visible', timeout: 5000 })
        .catch(() => {}),
      this.page.waitForSelector('text=vacío', { state: 'hidden', timeout: 5000 }).catch(() => {}), // Hack para esperar
    ]);

    // Buscamos cualquier botón que diga Eliminar dentro del carrito de forma resiliente
    let deleteButtons = this.page.locator('input[data-action="delete"], input[value="Eliminar"]');

    while ((await deleteButtons.count()) > 0) {
      await deleteButtons.first().click();
      await this.page.waitForTimeout(1500);
    }
  }

  async getFirstItemTitle(): Promise<string> {
    return await this.cartItems.first().locator('.sc-product-title').innerText();
  }
}
