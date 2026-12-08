# Plano de validação - Delivery Baiano (equipe E4)

## 1. Como a equipe valida
- Verificação: o npm test confere se o código faz o que foi especificado.
- Validação: cada requisito abaixo é conferido do jeito que a Dona Ju e os clientes vão usar o sistema.
- Rodado em: 07/12/2026, por: Laísa Kelle

## 2. Matriz de rastreabilidade

| ID | Requisito | Tipo | Critério de aceite | Como conferir | Resultado | Issue |
|---|---|---|---|---|---|---|
| RQ06 | Pedido com menos de R$ 30,00 em itens é recusado | funcional | Dado um cliente logado, no horário, Quando ele pede 1 Acarajé e 1 Cocada (R$ 18,00) para a Barra, Então a API responde 400 com "abaixo do mínimo" e o pedido não é gravado | npm test (cenário 3) e POST /pedidos | | |
| NF01 | Senha guardada só como hash | não funcional | Dado um cadastro novo, Quando abro o data/usuarios.json, Então a senha digitada não aparece e o campo da senha começa com $2 | POST /auth/cadastro e data/usuarios.json | | |
| RQ01 | Cardápio mostra prato com nome, descrição e preço em R$ | funcional | Dado o sistema no ar, Quando acessa o cardápio, Então mostra nome, descrição e preço em reais | GET /produtos e na tela | | |
| RQ03 | Só entrega nos bairros atendidos com sua taxa | funcional | Dado um cliente logado, Quando envia pedido para bairro fora da área (Liberdade), Então responde 400; para bairro atendido, aplica a taxa | npm test (cenário 5) e POST /pedidos | | |
| RQ04 | Pedido fora das 11h às 22h é recusado com mensagem | funcional | Dado um cliente logado, Quando envia pedido às 22h em ponto, Então responde 400 com mensagem de horário e não grava | npm test (cenário 4) e POST /pedidos | | |
| RQ05 | Total = itens - desconto + taxa do bairro | funcional | Dado um pedido válido com itens, desconto e taxa, Quando calcula o total, Então o valor bate com itens menos desconto mais taxa | npm test (cenários 1 e 2) | | |
| RQ07 | PRIMEIRA10 dá 10% nos itens só na 1ª compra | funcional | Dado um cliente logado, Quando usa PRIMEIRA10 na 1ª compra, Então tem 10% nos itens; na 2ª compra, desconto é zero | npm test e POST /pedidos com PRIMEIRA10 | | |
| RQ11 | Cliente vê próprios pedidos e status | funcional | Dado um cliente logado com pedido feito, Quando consulta seus pedidos, Então vê apenas os dele e o status de cada um | GET /pedidos/meus com token de cliente | | |
| RQ12 | Cozinha vê fila de pedidos do mais antigo para o mais novo | funcional | Dado perfil cozinha logado, Quando consulta a fila, Então responde 200 na ordem do mais antigo para o mais novo | npm test e GET /pedidos com token cozinha | | |
| RQ13 | Cozinha muda status do pedido | funcional | Dado perfil cozinha logado, Quando muda status para válido, Então responde 200; se outro perfil tentar, responde 403 | PATCH /pedidos/:id/status (cozinha e cliente) | | |
| RQ14 | Só admin cadastra, altera e desativa pratos | funcional | Dado perfil admin logado, Quando cadastra, altera ou desativa prato, Então permite; se não for admin, bloqueia | rota de produtos com token admin e cliente | | |
| NF02 | Nenhum segredo no repositório (só no .env) | não funcional | Dado o repositório no GitHub, Quando confere os arquivos, Então .env não está no Git e .env.example não tem segredo real | conferir arquivos no GitHub | | |
| NF05 | Testes automáticos com node:test no npm test | não funcional | Dado o projeto configurado, Quando roda npm test, Então executa os testes e mostra resumo de aprovação e falhas | rodar npm test no terminal | | |

## 3. Resumo
- Passaram: __ de __
- Falharam: __ (issues: #__ )
- Ficam para o servidor (09 a 11/12): __
