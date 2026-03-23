import { test as base } from '@playwright/test';
import { AmazonHomePage } from '../pages/AmazonHomePage';
import { AmazonSearchPage } from '../pages/AmazonSearchPage';
import { AmazonProductPage } from '../pages/AmazonProductPage';
import { AmazonCartPage } from '../pages/AmazonCartPage';
import { AmazonLoginPage } from '../pages/AmazonLoginPage';

// Definimos el tipo (Type) para saber qué componentes estamos disponibles en nuestras pruebas
type MyFixtures = {
  homePage: AmazonHomePage;
  searchPage: AmazonSearchPage;
  productPage: AmazonProductPage;
  cartPage: AmazonCartPage;
  loginPage: AmazonLoginPage;
};

// Extendemos el núcleo principal 'test' de Playwright para que entienda e inyecte nuestras POMs
export const test = base.extend<MyFixtures>({
  // Factory para homePage: Solo se instanciará si el test especifica { homePage }
  homePage: async ({ page }, use) => {
    const homePage = new AmazonHomePage(page);
    await use(homePage); // "Yield" the fixture to the test!
  },
  searchPage: async ({ page }, use) => {
    const searchPage = new AmazonSearchPage(page);
    await use(searchPage);
  },
  productPage: async ({ page }, use) => {
    const productPage = new AmazonProductPage(page);
    await use(productPage);
  },
  cartPage: async ({ page }, use) => {
    const cartPage = new AmazonCartPage(page);
    await use(cartPage);
  },
  loginPage: async ({ page }, use) => {
    const loginPage = new AmazonLoginPage(page);
    await use(loginPage);
  },
});

// Re-exportamos expect para que los test sigan usando un solo archivo de importación
export { expect } from '@playwright/test';
