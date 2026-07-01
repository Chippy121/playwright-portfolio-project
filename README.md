# Playwright Portfolio Project

A portfolio-ready automation framework built with **Playwright + TypeScript**.  
It demonstrates UI testing, API testing, Page Object Model, cross-browser execution, reporting, trace collection, and GitHub Actions CI.

## Why this project is portfolio-worthy

This is not a tiny “hello world” test repo. It shows practical QA engineering skills:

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

## Getting started

```bash
npm install
npx playwright install
npm test
```

## Useful commands

```bash
npm run test          # Run all tests
npm run test:smoke    # Run smoke tests
npm run test:api      # Run API tests only
npm run test:headed   # Run browser in headed mode
npm run test:ui       # Open Playwright UI mode
npm run report        # Open latest HTML report
npm run typecheck     # Run TypeScript checks
```

## Example test coverage

### UI

- Valid user login
- Locked user login error
- Add product to cart
- Start checkout
- Product sorting validation

### API

- Validate GET response schema
- Validate POST response status and body

## GitHub Actions

The workflow runs on every push and pull request to `main` or `master`:

1. Install Node.js
2. Install dependencies
3. Install Playwright browsers
4. Run TypeScript checks
5. Run Playwright tests
6. Upload the HTML report as an artifact

## Portfolio talking points

Use these points in interviews:

- “I structured tests using Page Object Model so UI selector changes stay in one place.”
- “I added API checks to show that the framework can test beyond the browser.”
- “I configured CI with GitHub Actions to run tests automatically on pull requests.”
- “I enabled traces, screenshots, and videos to support debugging failed tests.”
- “I used strict TypeScript to improve maintainability and reduce runtime mistakes.”

## Next improvements

- Add Allure reporting
- Add environment-specific config
- Add test data from JSON files
- Add visual regression testing
- Add accessibility checks with axe-core
- Publish Playwright HTML report to GitHub Pages
