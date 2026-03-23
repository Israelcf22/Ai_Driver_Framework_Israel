import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class AmazonHomePage extends BasePage {
  readonly accountListLink: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly cartIcon: Locator;

  constructor(page: Page) {
    super(page);
    this.accountListLink = page.locator('#nav-link-accountList');
    this.searchInput = page.locator('input#twotabsearchtextbox');
    this.searchButton = page.locator('input#nav-search-submit-button');
    this.cartIcon = page.locator('#nav-cart');
  }

  async goToHome() {
    await this.navigate('');
  }

  async goToLogin() {
    await this.accountListLink.click();
  }

  async searchProduct(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  async goToCart() {
    await this.cartIcon.click();
  }
}
