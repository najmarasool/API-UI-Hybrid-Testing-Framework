class BooksPage {
  elements = {
    searchBox: () => cy.get('#searchBox'),
  };

  visit() {
    cy.visit('/books');
    this.removeAds();
  }

  removeAds() {
    cy.get('body').then(($body) => {
      const adSelectors = ['#fixedban', 'iframe[id^="google_ads_iframe"]', 'div[id^="div-gpt-ad"]', '.adsbygoogle'];
      adSelectors.forEach((sel) => {
        if ($body.find(sel).length) {
          cy.get(sel).invoke('remove');
        }
      });
    });
  }

  searchFor(text) {
    this.removeAds();
    this.elements.searchBox().clear();
    this.elements.searchBox().invoke('val', text).trigger('input').trigger('change');
  }
}

export default new BooksPage();