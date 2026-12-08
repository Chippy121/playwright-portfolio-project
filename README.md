# Playwright Portfolio Project

A portfolio-ready automation framework built with **Playwright + TypeScript**.  
It demonstrates UI testing, API testing, Page Object Model, cross-browser execution, reporting, trace collection, and GitHub Actions CI.

## this project

T It shows 

- End-to-end UI testing using Playwright Test
- Page Object Model for maintainable selectors and flows
- API contract testing with Playwright request context
- Cross-browser projects: Chromium, Firefox, WebKit, and mobile Chrome
- GitHub Actions CI pipeline
- HTML, list, and JUnit test reporting
- Screenshots, videos, and traces on failures
- TypeScript strict mode and path aliases

## Tech stack

- Playwright
- TypeScript
- Node.js
- GitHub Actions

## Test application

UI tests use [Sauce Demo](https://www.saucedemo.com), a public demo e-commerce application.

API tests use [JSONPlaceholder](https://jsonplaceholder.typicode.com), a public fake REST API.

## Project structure

```text
.
├── .github/workflows/playwright.yml
├── fixtures/
│   └── users.ts
├── pages/
│   ├── CartPage.ts
│   ├── InventoryPage.ts
│   └── LoginPage.ts
├── tests/
│   ├── api.spec.ts
│   ├── checkout.spec.ts
│   └── login.spec.ts
├── utils/
│   └── testData.ts
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

