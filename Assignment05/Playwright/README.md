
# Daraz.pk Playwright Automation

## Structure

- pages/ : Page Object Model classes
- tests/ : test suite
- utils/ : reusable helper
- playwright.config.js : configuration

## Requirements

Node.js LTS and Google Chrome

## Run

npm install
npx playwright test
npx playwright show-report

## Scenarios

Homepage load, search "electronics", brand filter, price filter
(500-5000), product count, product details, free shipping check.
