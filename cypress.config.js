const { defineConfig } = require('cypress')

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'cypress/reports',
    reportPageTitle: 'Metal Horse - Suíte de Testes E2E (Cypress)',
    charts: true,
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
  },

  e2e: {
    baseUrl: 'https://metalhorse.com.br',
    specPattern: 'cypress/e2e/**/*.cy.js',

    viewportWidth: 1366,
    viewportHeight: 768,

    defaultCommandTimeout: 15000,
    pageLoadTimeout: 90000,

    video: true,
    screenshotOnRunFailure: true,

    blockHosts: [
      '*google-analytics.com',
      '*googletagmanager.com',
      '*doubleclick.net',
      '*facebook.net',
      '*facebook.com',
      '*hotjar.com',
      '*clarity.ms',
    ],

    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on)
      return config
    },
  },
})
