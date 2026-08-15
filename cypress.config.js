const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://demoqa.com",
    setupNodeEvents(on, config) {
      return config;
    },
  },
  env: {
    apiBaseUrl: "https://demoqa.com"
  },
  viewportWidth: 1280,
  viewportHeight: 900,
  defaultCommandTimeout: 10000,
});
