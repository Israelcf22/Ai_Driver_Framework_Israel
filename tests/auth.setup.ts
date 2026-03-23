import { test as setup, expect } from '@playwright/test';
import * as dotenv from 'dotenv';
import fs from 'fs';
import { AmazonHomePage } from '../pages/AmazonHomePage';
import { AmazonLoginPage } from '../pages/AmazonLoginPage';

dotenv.config();

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ browser }) => {
  // Aumentamos el tiempo general del test para dar margen a resolver un posible Captcha preventivo
  setup.setTimeout(150000);

  // 1. Verificar si ya tenemos credenciales guardadas
  if (fs.existsSync(authFile)) {
    console.log('🔍 Archivo de sesión detectado. Validando si la sesión sigue activa...');
    const context = await browser.newContext({ storageState: authFile });
    const page = await context.newPage();
    const homePage = new AmazonHomePage(page);
    
    await homePage.navigate();
    
    // Tratamos de buscar el carrito (indicador de que el Home cargó como usuario logueado o anónimo, pero vivo)
    // Amazon a veces te desloguea, por lo que asertar algo específico del usuario sería mejor, pero el carrito es un inicio.
    try {
      await expect(page.locator('#nav-cart-count')).toBeVisible({ timeout: 10000 });
      console.log('✅ La sesión previa es VÁLIDA. Saltando flujo de Login manual.');
      await context.close();
      return; // Fin del setup, las pruebas pueden arrancar.
    } catch (e) {
      console.log('⚠️ La sesión ha expirado o el DOM cambió. Se realizará un Login nuevo...');
    }
    await context.close();
  }

  // 2. Flujo de Login desde Cero (si no hay sesión o si expiró)
  const context = await browser.newContext();
  const page = await context.newPage();
  const homePage = new AmazonHomePage(page);
  const loginPage = new AmazonLoginPage(page);

  await homePage.navigate();
  await homePage.goToLogin();

  const email = process.env.AMAZON_EMAIL ?? '';
  const password = process.env.AMAZON_PASSWORD ?? '';

  console.log(
    '⌚ Iniciando proceso. ATENCIÓN a la ventana del navegador: podrías necesitar resolver un CAPTCHA **antes** o **durante** el login.',
  );

  // Usamos el POM para intentar hacer login
  await loginPage.login(email, password);

  // IMPORTANTE: Damos tiempo adicional para que resuelvas el Captcha
  console.log('⌚ Esperando validación de éxito (hasta ~2 minutos)...');
  await expect(page.locator('#nav-cart-count')).toBeVisible({ timeout: 110000 });

  // Guardar el contexto (cookies y local storage) en el archivo json
  await page.context().storageState({ path: authFile });
  console.log('✅ Nueva sesión guardada en ' + authFile);
});
