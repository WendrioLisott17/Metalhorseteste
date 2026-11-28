import produtos from '../fixtures/produtos.json'
import carrinho from '../fixtures/carrinho.json'
import { precoParaNumero } from '../support/utils'

describe('Carrinho de compras', () => {
  it('CT06 - Deve adicionar o produto ao carrinho pela página do produto', () => {
    cy.acessarPagina(produtos.produtoValido.url)

    cy.get('#product-addtocart-button')
      .should('be.visible')
      .and('not.be.disabled')
      .click()

    cy.get('.message-success', { timeout: 15000 })
      .should('be.visible')
      .and('contain', 'Você adicionou')
      .and('contain', produtos.produtoValido.nome)

    cy.get('.counter-number').should('contain', '1')
  })

  it('CT07 - Deve alterar a quantidade para 2 e recalcular o subtotal', () => {
    cy.adicionarAoCarrinho(produtos.produtoValido.url)
    cy.acessarPagina('/checkout/cart/')

    cy.get('.col.price .price')
      .first()
      .invoke('text')
      .then((precoTexto) => {
        const precoUnitario = precoParaNumero(precoTexto)
        expect(precoUnitario, 'preço unitário').to.be.greaterThan(0)

        cy.get('input.input-text.qty')
          .first()
          .clear()
          .type(String(carrinho.quantidadeAlterada))

        cy.get('button.action.update').click()

        cy.get('input.input-text.qty')
          .first()
          .should('have.value', String(carrinho.quantidadeAlterada))

        cy.get('.counter-number').should('contain', String(carrinho.quantidadeAlterada))

        cy.get('.col.subtotal .price')
          .first()
          .invoke('text')
          .then((subtotalTexto) => {
            const subtotal = precoParaNumero(subtotalTexto)
            const esperado = precoUnitario * carrinho.quantidadeAlterada
            expect(Math.abs(subtotal - esperado), 'subtotal recalculado').to.be.lessThan(0.05)
          })
      })
  })

  it('CT08 - Deve remover o único item e esvaziar o carrinho', () => {
    cy.adicionarAoCarrinho(produtos.produtoValido.url)
    cy.acessarPagina('/checkout/cart/')

    cy.get('a.action.action-delete').first().click()

    cy.get('.cart-empty, .message.info.empty', { timeout: 15000 }).should('be.visible')
    cy.get('.cart-empty').should('contain', 'não tem produtos em seu carrinho')
    cy.get('.cart.item').should('not.exist')

    cy.get('body').then(($body) => {
      if ($body.find('.counter-number:visible').length > 0) {
        cy.get('.counter-number').should('contain', '0')
      } else {
        cy.get('.counter.qty.empty').should('exist')
      }
    })
  })

  it('CT09 - Deve informar erro ao aplicar cupom de desconto inválido', () => {
    cy.adicionarAoCarrinho(produtos.produtoValido.url)
    cy.acessarPagina('/checkout/cart/')

    cy.get('.grand.totals .price')
      .first()
      .invoke('text')
      .then((totalOriginal) => {
        cy.get('body').then(($body) => {
          if ($body.find('#block-discount:not(.active) [data-role="title"]').length > 0) {
            cy.get('#block-discount [data-role="title"]').click()
          }
        })

        cy.get('#coupon_code').should('be.visible').clear().type(carrinho.cupomInvalido)
        cy.get('form#discount-coupon-form button.action.apply').click()

        cy.get('.message-error, .messages [data-bind*="prepareMessageForHtml"]', { timeout: 15000 })
          .should('be.visible')
          .and('contain', 'inválido')

        cy.get('.grand.totals .price').first().invoke('text').should('eq', totalOriginal)
      })
  })
})
