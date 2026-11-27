import busca from '../fixtures/busca.json'
import { normalizar } from '../support/utils'

describe('Busca de produtos', () => {
  beforeEach(() => {
    cy.acessarPagina('/')
  })

  busca.termosValidos.forEach((termo) => {
    it(`CT01 - Deve listar apenas produtos relacionados ao termo "${termo}"`, () => {
      cy.buscarProduto(termo)

      cy.url().should('include', '/catalogsearch/result/').and('include', `q=${termo}`)
      cy.get('h1').should('contain', `Resultados da busca por: '${termo}'`)
      cy.get('.products .product-item').should('have.length.greaterThan', 0)

      cy.get('.products .product-item-link').each(($link) => {
        expect(normalizar($link.text())).to.include(normalizar(termo))
      })
    })
  })

  it('CT02 - Deve informar que não há resultados para um termo inexistente', () => {
    cy.buscarProduto(busca.termoInexistente)

    cy.url().should('include', `q=${busca.termoInexistente}`)
    cy.get('h1').should('contain', busca.termoInexistente)
    cy.get('.message.notice')
      .should('be.visible')
      .and('contain', 'A sua pesquisa não retornou resultados')
    cy.get('.products .product-item').should('not.exist')
  })
})
