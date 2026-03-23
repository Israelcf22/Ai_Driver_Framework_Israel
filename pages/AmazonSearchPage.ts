import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class AmazonSearchPage extends BasePage {
  readonly resultsList: Locator;
  readonly noResultsMessage: Locator;

  constructor(page: Page) {
    super(page);
    // Este atributo data-component-type es la forma más estable de identificar resultados en Amazon actualmente
    this.resultsList = page.locator('[data-component-type="s-search-result"]');
    // Localizador exacto basado en la lectura visual del agente
    this.noResultsMessage = page.getByText('No hay resultados para tu consulta de búsqueda', {
      exact: false,
    });
  }

  async getFirstProductTitle(): Promise<string> {
    const firstItem = this.resultsList.nth(0);
    // Retorna el texto del título que está usualmente dentro del h2
    return await firstItem.locator('h2').innerText();
  }

  async clickFirstProduct() {
    // Busca el primer resultado y da clic en el h2 (que propaga al enlace)
    const firstItem = this.resultsList.nth(0);
    await firstItem.locator('h2').click();
  }

  async applyBrandFilter(brandName: string): Promise<boolean> {
    // Buscamos que el checkbox del lado izquierdo corresponda a la marca
    const filterCheckbox = this.page
      .locator(
        `//*[@id="brandsRefinements"]//span[text()="${brandName}"]/preceding-sibling::div//i`,
      )
      .first();

    if (await filterCheckbox.isVisible()) {
      await filterCheckbox.click();
      await this.waitForPageToBeReady();
      return true;
    }

    return false;
  }
}
