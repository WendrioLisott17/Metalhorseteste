import cadastro from '../fixtures/cadastro.json'

describe('Cadastro de cliente', () => {
  it('CT10 - Deve bloquear o envio do cadastro com campos obrigatórios vazios', () => {
    cy.acessarPagina('/customer/account/create/')

    cy.get('#form-validate').should('be.visible')
    cy.get('#firstname').should('be.visible')
    cy.get('#taxvat').should('be.visible')
    cy.get('#custom_cellphone').should('be.visible')

    cy.get('form.form-create-account button.action.submit, button[type="submit"].action.submit')
      .first()
      .should('be.visible')
      .click()

    cadastro.camposObrigatorios.forEach(({ campo, seletor }) => {
      cy.get(seletor, { timeout: 15000 })
        .should('be.visible')
        .and(($el) => {
          const texto = $el.text().toLowerCase()
          expect(
            texto.includes('required') || texto.includes('obrigat'),
            `mensagem de obrigatoriedade do campo "${campo}"`
          ).to.be.true
        })
    })

    cy.url().should('include', '/customer/account/create/')
  })
})
