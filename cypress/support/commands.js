// Custom command: hits the real Book Store API directly (no UI involved)
// and returns the list of books from the response body.
Cypress.Commands.add('fetchBooksFromApi', () => {
  return cy.request('GET', `${Cypress.config('baseUrl')}/BookStore/v1/Books`)
    .its('body.books');
});

// Custom command: given a book title, confirms it's visible anywhere on the page
// (searches by visible text, not a specific CSS class, so it survives site updates)
Cypress.Commands.add('verifyBookAppearsInUI', (title) => {
  cy.contains(title, { timeout: 15000 }).should('be.visible');
});