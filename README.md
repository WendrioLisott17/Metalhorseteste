# Metal Horse – Suíte de testes E2E com Cypress

Sistema testado: loja virtual **Metal Horse** (https://metalhorse.com.br), feita em Magento 2.
Ferramenta principal: **Cypress + JavaScript**.

## Como rodar

```bash
npm install            # instala o Cypress e o gerador de relatório
npx cypress open       # modo interativo (escolher "E2E Testing" > navegador > spec)
npm test               # roda tudo no terminal e gera as evidências
```

Rodar por integrante:

```bash
npm run test:wendrio      # busca.cy.js + catalogo.cy.js  (CT01 a CT05)
npm run test:vinicius     # carrinho.cy.js + cadastro.cy.js (CT06 a CT10)
```

## Estrutura

```
cypress.config.js          baseUrl, timeouts, vídeo, relatório
cypress/
  e2e/
    busca.cy.js            CT01, CT02          (Wendrio)
    catalogo.cy.js         CT03, CT04, CT05    (Wendrio)
    carrinho.cy.js         CT06 a CT09         (Vinícius)
    cadastro.cy.js         CT10                (Vinícius)
  fixtures/                massa de dados (busca, produtos, carrinho, cadastro)
  support/
    commands.js            comandos reutilizáveis (acessarPagina, fecharAvisoCookies, buscarProduto, adicionarAoCarrinho)
    utils.js               funções auxiliares (remover acentos, precoParaNumero)
    e2e.js                 configuração global + print de evidência ao final de cada teste
```

## Evidências geradas pelo `npm test`

| O quê | Onde |
|---|---|
| Resumo da execução (testes, passou/falhou, tempo) | terminal |
| Relatório HTML com gráfico e lista de testes | `cypress/reports/index.html` |
| Vídeo de cada spec | `cypress/videos/` |
| Print do final de cada teste que passou | `cypress/screenshots/<spec>/EVIDENCIA - ....png` |
| Print do momento da falha | `cypress/screenshots/<spec>/... (failed).png` |

## Cenários

| ID | Teste | Tipo | Responsável |
|---|---|---|---|
| CT01 | Busca por termo existente lista só produtos relacionados (parametrizado: intercooler, watercooler) | Positivo | Wendrio |
| CT02 | Busca por termo inexistente mostra aviso de "sem resultados" | Negativo | Wendrio |
| CT03 | Ordenação por preço deixa os produtos em ordem crescente | Positivo | Wendrio |
| CT04 | Navegação Menu > RADIADORES > RADIADOR DE ÓLEO | Positivo | Wendrio |
| CT05 | URL inexistente devolve 404 e página de erro | Negativo | Wendrio |
| CT06 | Adicionar produto ao carrinho | Positivo | Vinícius |
| CT07 | Alterar quantidade recalcula o subtotal | Positivo | Vinícius |
| CT08 | Remover o único item esvazia o carrinho | Positivo | Vinícius |
| CT09 | Cupom inválido não é aplicado | Negativo | Vinícius |
| CT10 | Cadastro com campos obrigatórios vazios é bloqueado | Negativo | Vinícius |

## Cuidados por ser um site real em produção

- Preço, estoque e quantidade de produtos mudam (ex.: Black Friday). Por isso os testes **não fixam preço nem total de itens**: comparam valores lidos da própria página.
- Os testes não criam conta, não fazem login, não assinam newsletter e não finalizam pedido, para não gerar dados reais na loja (ver justificativas no planejamento).
