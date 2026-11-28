Cypress.Commands.add('fecharAvisoCookies', () => {
  cy.get('body').then(($body) => {
    if ($body.find('.accept-policy-terms:visible').length > 0) {
      cy.get('.accept-policy-terms').click()
    }
  })
})

Cypress.Commands.add('acessarPagina', (caminho) => {
  cy.visit(caminho)
  cy.fecharAvisoCookies()
})

Cypress.Commands.add('buscarProduto', (termo) => {
  cy.get('#search').should('be.visible').clear().type(`${termo}{enter}`)
})

Cypress.Commands.add('adicionarAoCarrinho', (caminhoProduto) => {
  cy.acessarPagina(caminhoProduto)
  cy.get('#product-addtocart-button').should('be.visible').and('not.be.disabled').click()
  cy.get('.message-success', { timeout: 15000 })
    .should('be.visible')
    .and('contain', 'Você adicionou')
})
