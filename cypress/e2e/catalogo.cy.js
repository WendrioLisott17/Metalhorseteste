describe('Catálogo de produtos', () => {
  it('CT03 - Deve ordenar os produtos de RADIADORES do menor para o maior preço', () => {
    cy.acessarPagina('/radiadores.html')

    cy.get('#sorter').first().select('price')

    cy.url().should('include', 'product_list_order=price')
    cy.get('#sorter').first().should('have.value', 'price')

    cy.get('.products .product-item [data-price-type="finalPrice"]').then(($precos) => {
      const valores = [...$precos].map((el) => Number(el.getAttribute('data-price-amount')))
      const ordenados = [...valores].sort((a, b) => a - b)

      expect(valores.length, 'quantidade de preços na página').to.be.greaterThan(1)
      expect(valores, 'preços em ordem crescente').to.deep.equal(ordenados)
    })
  })

  it('CT04 - Deve navegar pelo menu até a subcategoria RADIADOR DE ÓLEO', () => {
    cy.acessarPagina('/')

    cy.get('li.nav-item.level0 > a.level-top')
      .contains('RADIADORES', { matchCase: false })
      .click()
    cy.url().should('include', '/radiadores.html')
    cy.get('h1').should('contain', 'RADIADORES')

    cy.get('.sidebar').contains('a', 'RADIADOR DE ÓLEO', { matchCase: false }).click()

    cy.url().should('include', '/radiadores/radiador-de-oleo.html')
    cy.get('h1').should('contain', 'RADIADOR DE ÓLEO')
    cy.get('.breadcrumbs li').should('have.length', 3)
    cy.get('.breadcrumbs li').last().should('contain', 'RADIADOR DE ÓLEO')
    cy.get('.products .product-item').should('have.length.greaterThan', 0)
  })

  it('CT05 - Deve exibir a página de erro 404 ao acessar uma URL inexistente', () => {
    const urlInexistente = '/pagina-inexistente-teste-qa.html'

    cy.request({ url: urlInexistente, failOnStatusCode: false })
      .its('status')
      .should('eq', 404)

    cy.visit(urlInexistente, { failOnStatusCode: false })
    cy.title().should('contain', 'Erro 404')
    cy.get('h1').should('contain', 'essa página não está disponível')
  })
})
