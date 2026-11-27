import 'cypress-mochawesome-reporter/register'
import './commands'

Cypress.on('uncaught:exception', () => false)

afterEach(function () {
  if (this.currentTest.state === 'passed') {
    cy.screenshot(`EVIDENCIA - ${this.currentTest.title}`, { capture: 'viewport' })
  }
})
