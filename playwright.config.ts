import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  // Tiempo máximo por prueba.
  timeout: 60_000,

  // El sitio evaluado es producción.
  // Ejecutamos en serie para evitar bloqueos por múltiples
  // solicitudes automatizadas simultáneas.
  fullyParallel: false,
  workers: 1,

  // En CI reintentamos una prueba ante fallos transitorios.
  retries: process.env.CI ? 2 : 0,

  // Generamos reporte HTML.
  reporter: 'html',

  use: {
    baseURL: 'https://www.bon-bonite.com/',

    // Evidencias útiles para análisis de fallos.
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
    },
  ],
});