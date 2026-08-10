# Playwright AI QA

A simple Playwright test automation project scaffold for AI-assisted QA.

## Project structure

- `tests/` - Playwright test specs
- `pages/` - Page object models and selectors
- `fixtures/` - Test fixtures and custom setup
- `test-data/` - Static test data and payloads
- `utils/` - Helper utilities and shared functions

## Getting started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the full test suite:
   ```bash
   npm test
   ```

3. Run smoke tests only:
   ```bash
   npm run test:smoke
   ```

4. Open the Playwright report after tests:
   ```bash
   npx playwright show-report
   ```
