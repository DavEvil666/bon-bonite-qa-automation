# Bon-Bonite - Automatización QA

Proyecto de automatización desarrollado como parte de una prueba técnica para el rol de QA Senior Automation.

La solución utiliza Playwright con TypeScript y aplica Page Object Model para separar la lógica de negocio, los selectores y los escenarios de prueba.

## Tecnologías

- Playwright
- TypeScript
- Node.js
- npm
- Page Object Model
- HTML Reporter
- Git / GitHub

## Sitio evaluado

https://www.bon-bonite.com/

Las pruebas se ejecutan sobre el sitio público de Bon-Bonite.

Por este motivo se tomaron precauciones para evitar:

- Generar pagos reales.
- Crear PQRS reales innecesariamente.
- Ejecutar demasiadas sesiones concurrentes contra producción.
- Sobrecargar el sitio con solicitudes automatizadas.

## Estructura del proyecto

```text
bon-bonite-automation/
│
├── pages/
│   ├── AccountPage.ts
│   ├── CheckoutPage.ts
│   ├── PqrsPage.ts
│   └── ProductPage.ts
│
├── tests/
│   ├── home.spec.ts
│   ├── pqrs.spec.ts
│   ├── purchase.spec.ts
│   └── registration.spec.ts
│
├── playwright.config.ts
├── package.json
└── README.md