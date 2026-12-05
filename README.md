# QA Playwright Demo

A small test automation project built with [Playwright](https://playwright.dev) and TypeScript.
It shows two kinds of automated tests:

- **API tests** against a public REST API ([JSONPlaceholder](https://jsonplaceholder.typicode.com)):
  status codes, response structure, filtering by query parameter, and creating a resource with POST.
- **UI tests** against the public [TodoMVC demo](https://demo.playwright.dev/todomvc):
  adding an item, rejecting an empty item, and marking an item as completed.

## Run it

```bash
npm install
npx playwright install chromium
npm test
```

Other commands:

```bash
npm run test:api   # API tests only
npm run test:ui    # UI tests only
npm run report     # open the HTML report
```

## Structure

```
tests/
  posts.api.spec.ts   # API tests
  todo.ui.spec.ts     # UI tests
playwright.config.ts  # two projects: api and ui
```

## Notes

Written as a learning project to practice test design (positive and negative cases),
REST API testing and stable UI selectors.
