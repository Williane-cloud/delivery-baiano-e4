# LGPD no Delivery

## 1. Os dados pessoais que o sistema guarda
| Dado | Onde fica | Para quê | Base legal | Quem vê | Até quando |
|---|---|---|---|---|---|
| e-mail | data/usuarios.json | entrar no sistema (login) | execução do contrato | o próprio cliente e admin | enquanto a conta existir |
| nome | data/usuarios.json / data/pedidos.json | identificar o usuário e o cliente | execução do contrato | cliente, cozinha e admin | enquanto a conta existir |
| telefone | data/usuarios.json / data/pedidos.json | contato sobre o pedido | execução do contrato | cliente, cozinha e admin | enquanto a conta existir |
| endereço de entrega | data/pedidos.json | entregar o pedido no local certo | execução do contrato | cozinha e admin | até o pedido ser entregue |
| senha (só o hash) | data/usuarios.json | segurança do login | execução do contrato | apenas o sistema (bcrypt) | enquanto a conta existir |

## 2. O que a equipe pode deixar de guardar
* Evitar guardar dados que não são usados para o funcionamento do delivery, como históricos excessivos ou informações de navegação desnecessárias.

## 3. Como o cliente pede para ver, corrigir ou apagar os dados dele
* O cliente pode solicitar a consulta, alteração ou exclusão dos seus dados entrando em contato com a administração do Delivery.

## 4. O que nunca sai do sistema
* Prints de telas com dados de clientes, planilhas com telefones/e-mails enviadas para fora do ambiente seguro ou o compartilhamento de informações pessoais em grupos de WhatsApp[cite: 64].

## 5. Consentimento
- **O que o cliente aceita:** O aviso de privacidade, mediante ação clara no cadastro (`aceitouPrivacidade: true`).
- **Onde está o aviso:** No arquivo `public/privacidade.html` (acessível em `http://localhost:3000/privacidade.html`).
- **O que o sistema guarda como prova:** Um objeto `consentimento` com a versão do aviso aceito (ex.: `"2026-12-04"`) e a data/hora exata em formato ISO (`em`).
- **Por que a conta da cozinha não tem consentimento:** Porque para quem trabalha no Delivery a base legal é o contrato de trabalho, não o consentimento (por isso fica `consentimento: null`).

## 6. Excluir a conta
- **O que é apagado:** Nome (passa a ser `"Cliente removido"`), e-mail (`null`), telefone (`null`), `senhaHash` e `consentimento`. O sistema registra a data em `removidoEm`.
- **O que fica e por quê:** O `id` da conta e os registros de pedidos (valores, itens e bairro), porém com o campo cliente alterado para `"Cliente removido"`. Isso é mantido porque a contabilidade precisa dos valores para as contas do mês.
- **O que acontece com o login e os pedidos:** O login com a conta excluída passa a retornar `401` e o e-mail fica livre para um novo cadastro. Os pedidos continuam no sistema de forma anonimizada.
- **Quanto tempo leva:** É imediato, assim que o cliente aciona a rota `DELETE /auth/conta`.

## 7. Auditoria
| Campo | Exemplo | Por que guardar |
|---|---|---|
| `em` | `"2026-12-04T18:30:00.000Z"` | Saber exatamente quando o acesso aconteceu |
| `usuarioId` | `1` (ou `null`) | Identificar quem fez a requisição (ou se foi sem login / login falho) |
| `caminho` | `"/pedidos"` | Saber qual recurso do sistema foi acessado (sem parâmetros de URL) |
| `status` | `200`, `401`, `403` | Saber se a ação foi autorizada, concluída ou bloqueada |
| `ip` | `"::1"` | Identificar de qual endereço de rede partiu o acesso |

- **O que nunca entra na auditoria:** Senha, token, corpo da requisição e parâmetros após o `?` na URL.
- **Quem pode ler:** Apenas quem tem acesso à máquina do servidor (a admin), pois a pasta `data/` está no `.gitignore` e não vai para o GitHub.
- **Por quanto tempo fica:** 6 meses.
