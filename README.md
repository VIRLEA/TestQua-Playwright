**Name:** Virlea Marie M. Cabanes  
**Yr & Sec:** BSIT - 3C

# Josefina Hotel - Playwright E2E Tests

Automated end-to-end tests for https://test-qua-eosin.vercel.app/ using
Playwright and the Page Object Model.

## Modules tested

1. **Rooms** (`tests/rooms.spec.js`): room cards, prices, carousel controls, View Room navigation
2. **FAQ** (`tests/faq.spec.js`): accordion questions and answers, keyboard and mobile checks

Login is handled by a reusable helper (`pages/LoginPage.js`) that is called from a
fixture, and is not counted as a tested module.

## Project structure

```
fixtures/     Custom fixtures (logged-in page objects)
pages/        Page objects (locators and actions)
tests/        Spec files (assertions)
utils/        Test data
playwright.config.js
```

## Setup

1. Install Node.js (LTS).
2. Install dependencies:

```bash
npm install
npx playwright install
```

3. Register a test account in the app, then put its username and password in
   `utils/testData.js`, or set the environment variables `TEST_USERNAME` and
   `TEST_PASSWORD`.

## Run the tests

```bash
# All tests, both browsers
npx playwright test

# One browser only
npx playwright test --project=chromium

# Watch the browser while it runs
npx playwright test --headed

# Generate and open the HTML report
npx playwright test --reporter=html
npx playwright show-report

# Run only smoke tests
npx playwright test --grep @smoke
```

## Design notes

- **Page Object Model:** locators and actions live in `pages/`, assertions in `tests/`.
- **Fixtures:** `fixtures/index.js` provides `roomsPage` and `faqPage`, each already
  logged in through the reusable `LoginPage.login()` helper, so the spec files never
  repeat login code.
- **Data-driven tests:** one FAQ test is generated per question from `FAQ_ITEMS`.
- **Assertions:** web-first assertions (`toBeVisible`, `toHaveURL`, `toHaveCount`,
  `toBeInViewport`, `toBeFocused`), soft assertions, and `test.step` for readable reports.
- **Session handling:** the app does not keep its login in cookies or localStorage,
  so `storageState` could not restore it. Login is done per test through a fixture instead.
- **Timeouts:** raised in `playwright.config.js` because the deployed app responds slowly.
- **Tags:** `@smoke` and `@a11y`.
