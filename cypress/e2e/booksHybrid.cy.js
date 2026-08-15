import BooksPage from '../pages/BooksPage';

describe('API + UI Hybrid Testing Suite', () => {

  // ---------- PURE API TESTS (no UI involved) ----------

  it('TC01 [API]: Should return a 200 status and a books array', () => {
    cy.request('GET', `${Cypress.config('baseUrl')}/BookStore/v1/Books`).then((response) => {
      expect(response.status).to.equal(200);
      expect(response.body.books).to.be.an('array');
      expect(response.body.books.length).to.be.greaterThan(0);
    });
  });

  it('TC02 [API]: Should contain a known, stable book in the response (fixture data)', () => {
    cy.fixture('bookData').then((data) => {
      cy.fetchBooksFromApi().then((books) => {
        const titles = books.map((b) => b.title);
        expect(titles).to.include(data.knownBook.title);
      });
    });
  });

  it('TC07 [API]: Should return a valid ISBN for the first book in the list', () => {
    cy.fetchBooksFromApi().then((books) => {
      expect(books[0].isbn).to.be.a('string');
      expect(books[0].isbn.length).to.be.greaterThan(0);
    });
  });

  // ---------- PURE UI TESTS (no API call in the test body) ----------

  it('TC03 [UI]: Should load the Books page with a known book title visible', () => {
    cy.fixture('bookData').then((data) => {
      BooksPage.visit();
      cy.contains(data.knownBook.title, { timeout: 15000 }).should('be.visible');
    });
  });

  it('TC08 [UI]: Should filter the book list using the search box (fixture data)', () => {
    cy.fixture('bookData').then((data) => {
      BooksPage.visit();
      BooksPage.searchFor(data.knownBook.title);
      cy.contains(data.knownBook.title, { timeout: 15000 }).should('be.visible');
    });
  });

  // ---------- HYBRID TESTS (API fetch + UI verification, both in the same test) ----------

  it('TC04 [Hybrid]: Should display every book title returned by the API in the UI', () => {
    cy.fetchBooksFromApi().then((apiBooks) => {
      BooksPage.visit();
      apiBooks.forEach((book) => {
        cy.contains(book.title, { timeout: 15000 }).should('be.visible');
      });
    });
  });

  it('TC05 [Hybrid]: Should confirm a book exists via API, then verify it renders in the UI', () => {
    cy.fixture('bookData').then((data) => {
      cy.fetchBooksFromApi().then((books) => {
        const foundInApi = books.some((b) => b.title === data.knownBook.title);
        expect(foundInApi).to.be.true;

        BooksPage.visit();
        cy.verifyBookAppearsInUI(data.knownBook.title);
      });
    });
  });

  it('TC06 [Hybrid]: Should display the correct author for a known book from the API', () => {
    cy.fixture('bookData').then((data) => {
      cy.fetchBooksFromApi().then((books) => {
        const book = books.find((b) => b.title === data.knownBook.title);
        expect(book.author).to.equal(data.knownBook.author);

        BooksPage.visit();
        cy.get('body', { timeout: 15000 }).should('contain.text', data.knownBook.author);
      });
    });
  });

  it('TC09 [Hybrid]: Should verify the publisher shown in UI search results matches the API response', () => {
    cy.fixture('bookData').then((data) => {
      cy.fetchBooksFromApi().then((books) => {
        const book = books.find((b) => b.title === data.knownBook.title);

        BooksPage.visit();
        BooksPage.searchFor(data.knownBook.title);
        cy.get('body', { timeout: 15000 }).should('contain.text', book.publisher);
      });
    });
  });

  it('TC10 [Hybrid]: Should complete a full API-fetch-then-UI-verify workflow', () => {
    cy.fetchBooksFromApi().then((books) => {
      const randomBook = books[Math.floor(books.length / 2)];
      BooksPage.visit();
      BooksPage.searchFor(randomBook.title);
      cy.verifyBookAppearsInUI(randomBook.title);
    });
  });

});