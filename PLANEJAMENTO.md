# Planejamento de Testes Automatizados – Metal Horse (Cypress)

27/11/2026 · WENDRIO LISOTT · VINÍCIUS GEHRKE DA SILVA

## Identificação

A suíte automatiza 10 cenários da loja Metal Horse com Cypress + JavaScript, 5 por integrante, cada um com 3 testes positivos e 2 negativos.

| Item | Definição |
| --- | --- |
| Sistema testado | Loja virtual Metal Horse – peças automotivas de alta performance ([metalhorse.com.br](https://metalhorse.com.br/radiadores.html)), plataforma Magento 2 |
| Ferramenta principal | Opção B – Cypress 16 + JavaScript |
| Integrantes | Wendrio Lisott (CT01–CT05) · Vinícius Gehrke da Silva (CT06–CT10) |
| Divisão | Wendrio: busca e catálogo · Vinícius: carrinho e cadastro |
| Ambiente | Site em produção, sem ambiente de homologação disponível |

## Exploração manual

A exploração manual identificou seis fluxos principais e três restrições que definiram o que pode ou não ser automatizado.

| Fluxo | O que foi observado |
| --- | --- |
| Busca | Campo "Pesquisa em toda loja" no cabeçalho; resultados em /catalogsearch/result; termo sem resultado mostra "A sua pesquisa não retornou resultados" |
| Catálogo | Menu com 17 categorias; RADIADORES tem 455 itens, 36 por página (opção de 72); ordenação por Posição, Nome, Preço e atributos técnicos; filtros na barra lateral |
| Página do produto | Nome, SKU, preço, estoque, quantidade e botão "Adicionar ao Carrinho" |
| Carrinho | Alterar quantidade, remover item, cupom de desconto e cálculo de frete por CEP |
| Conta do cliente | Login e cadastro com validação de campos obrigatórios no navegador; cadastro exige nome, sobrenome, e-mail, senha, CPF/CNPJ e celular |
| Rodapé | Newsletter, Fale Conosco e links institucionais |

Restrições encontradas:

- Login e Fale Conosco têm reCAPTCHA, que bloqueia o envio automatizado.
- É um site real em produção: criar conta, assinar newsletter ou fechar pedido gera dados reais.
- Mensagens de validação aparecem em inglês ("This is a required field."), enquanto o resto do site está em português.

## Planejamento dos cenários

Dos 14 cenários levantados, 10 foram automatizados (CT01–CT10) e 4 ficam fora da automação por gerarem dados reais ou dependerem de reCAPTCHA e serviços externos.

| ID | Funcionalidade | Objetivo | Resultado esperado | Prioridade | Automatizar? | Justificativa | Responsável |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CT01 | Busca | Buscar termo existente (dados: intercooler, watercooler) | URL de resultados, título com o termo, ao menos 1 produto e todos com o termo no nome | Alta | Sim | Principal porta de entrada da venda; resultado objetivo e repetido a cada mudança no catálogo | Wendrio |
| CT02 | Busca | Buscar termo inexistente (teste negativo) | Aviso "A sua pesquisa não retornou resultados" e nenhum produto listado | Média | Sim | Valida o tratamento de busca vazia; rápido e estável | Wendrio |
| CT03 | Ordenação | Ordenar RADIADORES por preço | "Preço" selecionado, URL com product_list_order=price e preços em ordem crescente | Média | Sim | Conferir 36 preços à mão é lento e sujeito a erro; o código compara todos | Wendrio |
| CT04 | Navegação | Ir de Menu > RADIADORES > RADIADOR DE ÓLEO | URL da subcategoria, título, breadcrumb com 3 níveis e produtos listados | Alta | Sim | Caminho principal para achar produtos; menu quebrado impede a compra | Wendrio |
| CT05 | Página inexistente | Acessar URL inválida (teste negativo) | HTTP 404, título "Erro 404" e mensagem de página indisponível | Baixa | Sim | Barato de automatizar; garante que link quebrado não exibe erro técnico | Wendrio |
| CT06 | Carrinho | Adicionar produto pela página do produto | Mensagem "Você adicionou…" e contador do carrinho de 0 para 1 | Alta | Sim | Núcleo da venda; não gera pedido nem dado permanente | Vinícius |
| CT07 | Carrinho | Alterar a quantidade para 2 | Subtotal = preço unitário × 2 e contador igual a 2 | Alta | Sim | Regra de cálculo: erro aqui muda o valor cobrado | Vinícius |
| CT08 | Carrinho | Remover o único item | Mensagem de carrinho vazio, tabela some e contador volta a 0 | Média | Sim | Fluxo frequente e simples de verificar | Vinícius |
| CT09 | Cupom | Aplicar cupom inválido (teste negativo) | Mensagem "O cupom de desconto … é inválido" e nenhum desconto no total | Média | Sim | Evita desconto indevido; não depende de cupom real | Vinícius |
| CT10 | Cadastro | Enviar cadastro vazio (teste negativo) | Erro de obrigatório nos 7 campos e permanência na página | Média | Sim | Validação feita no navegador: testa a regra sem criar conta | Vinícius |
| CT11 | Login | Entrar com credenciais válidas e inválidas | Acesso à Minha Conta ou mensagem de erro | Alta | Não | Tela tem reCAPTCHA, que não deve ser burlado; exigiria conta real em produção | Dupla (manual) |
| CT12 | Cadastro | Criar conta com dados válidos | Conta criada e redirecionamento para Minha Conta | Alta | Não | Cria cliente real a cada execução e exige CPF válido e único; não há como excluir depois | Dupla (manual) |
| CT13 | Checkout | Finalizar compra | Pedido gerado com número e confirmação | Alta | Não | Gera pedido e cobrança reais; só em homologação com pagamento de teste | Dupla (manual) |
| CT14 | Frete | Calcular frete por CEP no carrinho | Opções de entrega com prazo e valor | Média | Não | Depende de serviço externo de transportadoras; valores e prazos mudam | Dupla (manual) |

Cada integrante ficou com 3 testes positivos e 2 negativos, atendendo ao mínimo de 2 de cada na suíte.

## Suíte implementada

A suíte tem 4 arquivos de teste com 10 cenários (11 execuções, porque o CT01 roda para 2 termos) e usa os tópicos da segunda etapa da disciplina.

| Arquivo | Cenários | Responsável |
| --- | --- | --- |
| cypress/e2e/busca.cy.js | CT01, CT02 | Wendrio |
| cypress/e2e/catalogo.cy.js | CT03, CT04, CT05 | Wendrio |
| cypress/e2e/carrinho.cy.js | CT06, CT07, CT08, CT09 | Vinícius |
| cypress/e2e/cadastro.cy.js | CT10 | Vinícius |

| Tópico da disciplina | Onde aparece |
| --- | --- |
| Seletores | ids do Magento (#search, #sorter, #product-addtocart-button, #coupon_code) e classes estáveis (.product-item, .message-success); texto só quando é o próprio objetivo (menu) |
| Esperas e sincronização | Nenhum cy.wait fixo: as assertions repetem até o elemento aparecer; timeout maior só na mensagem do carrinho, que depende de requisição |
| Assertions | URL, título, texto de mensagens, quantidade de itens, contador do carrinho, cálculo de subtotal, ordem de preços e código HTTP |
| Positivos e negativos | Positivos: CT01, CT03, CT04, CT06, CT07, CT08. Negativos: CT02, CT05, CT09, CT10 |
| Reutilização de código | Comandos acessarPagina, fecharAvisoCookies, buscarProduto, adicionarAoCarrinho; funções precoParaNumero e normalizar |
| Parametrização e dados | Fixtures busca.json, produtos.json, carrinho.json e cadastro.json; CT01 gera um teste por termo e CT10 percorre a lista de campos obrigatórios |
| Setup e teardown | beforeEach abre a página e, no carrinho, já adiciona o produto; afterEach limpa cookies e localStorage |
| Relatórios e evidências | Relatório HTML (cypress-mochawesome-reporter), vídeo por arquivo e print ao final de cada teste |

Como rodar: `npm install`, depois `npm test` (tudo) ou `npm run test:wendrio` / `npm run test:integrante2`. Para acompanhar na tela: `npx cypress open`.

## Evidências e análise de falhas

O resultado da execução final ainda precisa ser registrado aqui, junto com o relatório cypress/reports/index.html e os prints de cypress/screenshots.

Resultado da execução final (preencher após rodar `npm test`):

| Data | Navegador | Testes | Passaram | Falharam | Duração |
| --- | --- | --- | --- | --- | --- |
|  | Electron (padrão) | 11 |  |  |  |

Falhas que podem ocorrer por ser um site em produção, e o que olhar primeiro:

| Teste | Sintoma | Causa provável | Ação |
| --- | --- | --- | --- |
| CT06–CT09 | Botão "Adicionar ao Carrinho" não aparece ou dá 404 | Produto do produtos.json saiu do catálogo ou ficou sem estoque | Trocar URL, nome e SKU no fixture por outro produto em estoque |
| CT01 | Um produto sem o termo no nome | A busca passou a trazer produtos por descrição ou sinônimo | Ver o produto no print: se for regra nova da loja, ajustar a assertion; se não, é defeito da busca |
| CT03 | Preços fora de ordem | Produto com preço promocional ordenado pelo preço cheio | Registrar como defeito da ordenação, com o print dos dois preços |
| CT10 | Mensagem em português diferente da esperada | Tradução das mensagens corrigida pela loja | A assertion aceita "obrigat" ou "required"; se mudar de novo, atualizar o texto |
| Qualquer um | Tempo esgotado ao carregar a página | Site lento ou fora do ar no momento | Rodar de novo; se repetir, registrar horário e o print |

Para cada falha real, registrar: teste, mensagem do Cypress, print do momento da falha, causa encontrada e se é defeito do site ou do teste.
