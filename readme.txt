======================================================
     AI DRIVER FRAMEWORK - AUTOMATED WEB TESTING
======================================================

1. ESPECIFICACIONES DEL PROYECTO
------------------------------------------------------
- Framework Base: Playwright Test
- Lenguaje: TypeScript
- Patrón de Diseño: Page Object Model (POM)
- Manejo de Datos: Data-Driven Test Automation (utils/testData.json)
- Formateo y Linter: ESLint + Prettier
- Reportes: Playwright HTML Reporter y Allure Reporter
- Autenticación: Manejo de estado global (auth.setup.ts) para iniciar sesión una vez y guardar la sesión en `playwright/.auth/user.json`.
- Paralelismo: Configurado de forma nativa para correr en múltiples workers simultáneos.

2. ESTRUCTURA DEL DIRECTORIO
------------------------------------------------------
├── tests/                  # Archivos de pruebas E2E (*.spec.ts) y autenticación (auth.setup.ts)
├── pages/                  # Clases nativas del patrón POM (AmazonHomePage, LoginPage, etc.)
├── utils/                  # Funciones de apoyo (helpers.ts) y data estática (testData.json)
├── playwright/             # Archivos auto-generados y estados de sesión (ej. auth/user.json)
├── playwright-report/      # Reporte HTML oficial de Playwright generado automáticamente
├── allure-results/         # Datos crudos generados tras las pruebas si Allure está activo
├── allure-report/          # Sitio web estático final procesado por Allure Tools
├── .env                    # Archivo de variables de entorno secretas (Credenciales)
├── .eslintrc.json          # Reglas aplicadas de validación de código para Playwright + TS
├── .prettierrc             # Reglas definidas de indentación y estilo visual (Prettier)
├── playwright.config.ts    # Corazón del framework (Configuración global de Playwright)
├── package.json            # Registro de librerías NodeJS y scripts de comando
└── tsconfig.json           # Reglas del compilador TypeScript

3. PASOS PARA EJECUTAR EL PROYECTO POR PRIMERA VEZ
------------------------------------------------------
Paso 1: Clonar el repositorio y entrar a la estructura de la carpeta.

Paso 2: Descargar dependencias de código base.
> npm install

Paso 3: Descargar binarios de los navegadores controlados por Playwright.
> npx playwright install

Paso 4: (Opcional) Asegurar la salud y limpieza del código.
> npm run format
> npm run lint

Paso 5: Asegurar la inyección de caché/cookies (para tests que requieran usuario autenticado).
> npx playwright test tests/auth.setup.ts --project=setup --headed

Paso 6: Ejecutar las pruebas completas.
> npm run test

4. TODOS LOS COMANDOS DEL PROYECTO (CHATSHEET)
------------------------------------------------------

--- COMANDOS NPM (Nativos del package.json) ---
npm install          : Instala todas las dependencias necesarias.
npm run test         : Corre `playwright test` silenciosamente en todos los navegadores definidos.
npm run test:ui      : Levanta el panel interactivo gráfico UI Mode nativo de Playwright.
npm run test:report  : Levanta el servidor local que contiene tu último HTML report.
npm run lint         : Analiza agresivamente el código buscando fallas de lógica y tipado.
npm run format       : Formatea visualmente a la fuerza todos los archivos .ts y .json.

--- COMANDOS NPX PLAYWRIGHT ---
npx playwright install                   : Descarga los navegadores Core para que las pruebas corran.
npx playwright test                      : Corre la suite entera.
npx playwright test nombre-archivo.ts    : Corre únicamente ese archivo específico.
npx playwright test --project=chromium   : Corre la suite forzando exclusivamente a Google Chrome.
npx playwright test --headed             : Corre los tests levantando la ventana visualizable por el usuario.
npx playwright test --debug              : Abre Playwright Inspector permitiéndote avanzar línea x línea.
npx playwright codegen amazon.com.mx     : Activa grabadora mágica. Guarda toda interacción como código TS.
npx playwright test --update-snapshots   : Si haces visual-testing, actualiza la imagen maestra base.
npx playwright show-trace path/trace.zip : Levanta la interfaz forense si una prueba falló con guardado de traza.

--- COMANDOS ALLURE REPORT ---
npx allure serve allure-results          : Toma los xml/json crudos, los procesa a HTML y levanta inmediatamente un portal temporal.
npx allure generate allure-results --clean : Genera los resultados duros directamente hacia el folder allure-report de forma estática sobreescribiendo rastro.
npx allure open allure-report            : Abre el archivo estático del reporte servido en localhost para el cliente.
