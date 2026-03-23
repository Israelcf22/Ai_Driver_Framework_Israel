import { Page, Locator } from '@playwright/test';

export class AmazonLoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly continueButton: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('input[name="email"]:visible');
    this.continueButton = page.locator('#continue');
    this.passwordInput = page.locator('input[name="password"]:visible');
    this.signInButton = page.locator('#signInSubmit');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.continueButton.click();

    console.log('⏳ Esperando la pantalla de contraseña (te damos tiempo si hay Captcha)...');

    // Esperamos hasta 60s a que llegue la pantalla de contraseña.
    // Esto da tiempo suficiente para que resuelvas un Captcha manualmente.
    const isPasswordVisible = await this.passwordInput
      .waitFor({ state: 'visible', timeout: 60000 })
      .then(() => true)
      .catch(() => false);

    if (isPasswordVisible) {
      // Intentar cerrar la ventana emergente de "Ingresar con el celular" o passkey que tapa la contraseña
      try {
        await this.page.keyboard.press('Escape');
        const closePopover = this.page
          .locator(
            'button[data-action="a-popover-close"], button.a-button-close, [aria-label="Cerrar"]',
          )
          .first();
        if (await closePopover.isVisible({ timeout: 1000 })) {
          await closePopover.click();
          console.log('✅ Ventana emergente opcional cerrada.');
        }
      } catch (e) {
        // Ignoramos si no aparece o no se puede cerrar
      }

      await this.passwordInput.fill(password);
      await this.signInButton.click();
    } else {
      console.warn(
        '[WARNING]: El campo de contraseña no está visible después de 60s, asumiendo validación OTP u otro flujo.',
      );
    }
  }
}
