import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class AmazonProductPage extends BasePage {
  readonly productTitle: Locator;
  readonly productPrice: Locator;
  readonly addToCartButton: Locator;
  readonly addedToCartConfirmation: Locator;
  readonly goToCartButton: Locator;

  constructor(page: Page) {
    super(page);
    this.productTitle = page.locator('#productTitle');
    // Para el precio, interceptamos elementos genéricos de precio offscreen u opciones de precio
    this.productPrice = page
      .locator('.a-price .a-offscreen, #corePriceDisplay_desktop_feature_div .a-price')
      .first();
    this.addToCartButton = page.locator('input#add-to-cart-button');
    // Los modales o headers de confirmación varían, usamos una búsqueda tolerante
    this.addedToCartConfirmation = page
      .locator(
        '#add-to-cart-confirmation-image, #NATC_SMART_WAGON_CONF_MSG_SUCCESS, h1:has-text("Agregado al carrito"), h1:has-text("Agregaste")',
      )
      .first();
    this.goToCartButton = page.locator('#sw-gtc, span.nav-cart-icon');
  }

  async getTitle(): Promise<string> {
    return await this.productTitle.innerText();
  }

  async addToCart() {
    await this.addToCartButton.click();
    await this.waitForPageToBeReady();
  }
}
