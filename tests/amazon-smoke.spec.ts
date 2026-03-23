import { test, expect } from '../utils/fixtures';
import testData from '../utils/testData.json';

// Use saved auth context to skip explicit login
test.use({ storageState: 'playwright/.auth/user.json' });

test.describe('Amazon.com.mx Smoke Tests', () => {

  // Fíjate cómo ahora eliminamos las declaraciones globales 'let', y se lo pedimos directo al test
  test.beforeEach(async ({ homePage }) => {
    await homePage.navigate();
  });

  // Solo inyectamos lo que este test realmente usa (home, search y product)
  test('Happy Path: Search and Add to Cart (Auth State Reuse)', async ({ homePage, searchPage, productPage }) => {
    // 1. Buscar un producto utilizando data-driven JSON
    await homePage.searchProduct(testData.search.validProduct1);

    // 2. Seleccionar primer producto desde la página de búsqueda
    await expect(searchPage.resultsList.first()).toBeVisible();
    await searchPage.clickFirstProduct();

    // 3. Añadir al carrito desde la página del producto
    await expect(productPage.addToCartButton).toBeVisible();
    await productPage.addToCart();

    // 4. Verificar confirmación visual de que se ha agregado con éxito
    await expect(productPage.addedToCartConfirmation).toBeVisible({ timeout: 15000 });
  });
});
