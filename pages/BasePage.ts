import { Page } from '@playwright/test';

export abstract class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navega a una ruta relativa en Amazon MX
   */
  async navigate(path: string = '') {
    await this.page.goto(`https://www.amazon.com.mx/${path}`);
  }

  /**
   * Método útil para esperar a que el DOM se haya cargado
   */
  async waitForPageToBeReady() {
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Presiona Escape para cerrar posibles popovers molestos
   */
  async dismissPotentialPopovers() {
    await this.page.keyboard.press('Escape');
  }
}
