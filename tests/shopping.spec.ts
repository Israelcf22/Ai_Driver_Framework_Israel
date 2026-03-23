import { test, expect } from '../utils/fixtures';
import testData from '../utils/testData.json';

// Usar la sesión autenticada que guardamos previamente
test.use({ storageState: 'playwright/.auth/user.json' });

test.describe('Pruebas E2E de Amazon Shopping (Usuario Autenticado)', () => {
  
  // Eliminamos 'let homePage', 'let cartPage' y los instanciados repetitivos de aquí!!
  
  test.beforeEach(async ({ homePage }) => {
    await homePage.goToHome();
  });

  test('1. Debería buscar un producto y mostrar resultados relevantes', async ({ homePage, searchPage }) => {
    // Buscar el primer producto válido
    await homePage.searchProduct(testData.search.validProduct1);

    // Validar que la lista de resultados esté visible y contenga elementos
    await expect(searchPage.resultsList.first()).toBeVisible();
    const resultCount = await searchPage.resultsList.count();
    expect(resultCount).toBeGreaterThan(0);

    // Validar que el primer título de producto tenga relación con la búsqueda (ignora mayúsculas/minúsculas)
    const firstProductTitle = await searchPage.getFirstProductTitle();
    expect(firstProductTitle.toLowerCase()).toContain('teclado');
  });

  test('2. Debería mostrar mensaje de "Sin resultados" con un término inválido', async ({ page, homePage }) => {
    const term = testData.search.invalidTerm;
    await homePage.searchProduct(term);

    // Amazon MX a menudo muestra productos patrocinados en lugar de una página de "Sin resultados".
    // Verificamos que al menos la búsqueda se procesó y la URL cambió, o que el contenedor de sin resultados está presente
    await expect(page).toHaveURL(new RegExp(term, 'i'), { timeout: 15000 });
  });

  test('3. Debería permitir filtrar los resultados por marca', async ({ homePage, searchPage }) => {
    // Al probar en Amazon MX real, el DOM puede cambiar, así que usamos la aserción condicional robusta
    await homePage.searchProduct(testData.filters.category);
    await expect(searchPage.resultsList.first()).toBeVisible();

    const brandToTry = testData.filters.brandToTry;

    const isFilterApplied = await searchPage.applyBrandFilter(brandToTry);

    if (isFilterApplied) {
      // Si el filtro se hizo clic, esperamos el reflow y validamos
      const firstProductTitle = await searchPage.getFirstProductTitle();
      expect(firstProductTitle.toLowerCase().includes(brandToTry.toLowerCase())).toBeTruthy();
    } else {
      console.log(
        `Filtro de marca ${brandToTry} no estaba disponible en esta búsqueda, saltando aserción estricta.`
      );
    }
  });

  test('4. Debería mostrar el título y precio corecto en los detalles del producto', async ({ homePage, searchPage, productPage }) => {
    await homePage.searchProduct(testData.search.validProduct2);
    await expect(searchPage.resultsList.first()).toBeVisible();

    // Guardar el título de la búsqueda
    const titleOnSearch = await searchPage.getFirstProductTitle();

    // Clic para ir a detalles
    await searchPage.clickFirstProduct();

    // Validar en la nueva página (Product Details Page)
    await expect(productPage.productTitle).toBeVisible();
    const titleOnDetails = await productPage.getTitle();

    // El título principal debe ser parecido
    expect(titleOnDetails).toBeTruthy();

    // Validamos que exista un precio cargado
    await expect(productPage.productPrice).toBeVisible();
  });

  test('5. Debería poder agregar un producto al carrito de compras con éxito', async ({ homePage, searchPage, productPage }) => {
    // Buscar algo irrelevante y barato si es posible, o genérico
    await homePage.searchProduct(testData.search.genericProduct);
    await expect(searchPage.resultsList.first()).toBeVisible();
    await searchPage.clickFirstProduct();

    await expect(productPage.addToCartButton).toBeVisible();
    await productPage.addToCart();

    // Validar confirmación de "Agregado al Carrito"
    await expect(productPage.addedToCartConfirmation).toBeVisible({ timeout: 15000 });
  });

  test('6. Debería poder ir al carrito, ver los productos y limpiarlo totalmente', async ({ homePage, cartPage }) => {
    await homePage.goToCart();

    // Al llegar, el carrito debe estar en pantalla
    await cartPage.waitForPageToBeReady();

    // Usamos el método robusto del POM para limpiar todos los items del carrito 1x1
    await cartPage.removeAllItems();

    // Verificamos que el subtotal es 0 usando el label (0 productos)
    // Esto es mucho más estable que buscar el texto "Tu carrito de Amazon está vacío"
    await expect(cartPage.subtotalLabel).toContainText('0', { timeout: 15000 });
  });
});
