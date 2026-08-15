# API-UI-Hybrid-Testing-Framework

Company-level Cypress automation framework that combines backend API testing (cy.request) with frontend UI verification — fetching data directly from the API and confirming it displays correctly in the UI (demoqa.com Book Store).

## Tech & Concepts Used
- Page Object Model (POM) — BooksPage.js
- Custom Commands — fetchBooksFromApi, verifyBookAppearsInUI
- Fixtures — bookData.json holds a known, stable book title/author for verification
- API Testing — cy.request() hits the real Book Store REST API directly
- Hybrid Testing — data fetched via API is cross-checked against what renders in the UI

## Test Case Categories
- API tests: TC01, TC02, TC07 — only call cy.request(), no UI involved
- UI tests: TC03, TC08 — only interact with the page, no API call
- Hybrid tests: TC04, TC05, TC06, TC09, TC10 — fetch data via API AND verify it in the UI in the same test

## Setup
1. npm install
2. npm run cy:open
3. Or headless: npm run cy:run

## Notes
- Base URL used: https://demoqa.com