Conferido de novo em 30/11, depois das camadas (Aula 20): as 11 deram o mesmo resultado.

## 1. Criar pedido válido (201)
curl -i -X POST localhost:3000/pedidos \
  -H "Content-Type: application/json" \
  -d '{"cliente": "Joana", "bairro": "Barra", "hora": 12, "itens": [{"id": 1, "qtd": 3}]}'

## 2. Criar pedido sem cliente (400)
curl -i -X POST localhost:3000/pedidos \
  -H "Content-Type: application/json" \
  -d '{"bairro": "Barra", "hora": 12, "itens": [{"id": 1, "qtd": 3}]}'

## 3. Criar pedido sem itens (400)
curl -i -X POST localhost:3000/pedidos \
  -H "Content-Type: application/json" \
  -d '{"cliente": "Joana", "bairro": "Barra", "hora": 12, "itens": []}'

## 4. Criar pedido com prato inexistente (400)
curl -i -X POST localhost:3000/pedidos \
  -H "Content-Type: application/json" \
  -d '{"cliente": "Joana", "bairro": "Barra", "hora": 12, "itens": [{"id": 999, "qtd": 1}]}'

## 5. Buscar pedido existente (200)
curl -i localhost:3000/pedidos/1

## 6. Buscar pedido inexistente (404)
curl -i localhost:3000/pedidos/999

## 7. Atualizar status para "em preparo" (200)
curl -i -X PATCH localhost:3000/pedidos/1/status \
  -H "Content-Type: application/json" \
  -d '{"status": "em preparo"}'

## 8. Atualizar status para "saiu para entrega" (200)
curl -i -X PATCH localhost:3000/pedidos/1/status \
  -H "Content-Type: application/json" \
  -d '{"status": "saiu para entrega"}'

## 9. Atualizar status para "entregue" (200)
curl -i -X PATCH localhost:3000/pedidos/1/status \
  -H "Content-Type: application/json" \
  -d '{"status": "entregue"}'

## 10. Atualizar status para "cancelado" (200)
curl -i -X PATCH localhost:3000/pedidos/1/status \
  -H "Content-Type: application/json" \
  -d '{"status": "cancelado"}'

## 11. Atualizar status com valor inválido (400)
curl -i -X PATCH localhost:3000/pedidos/1/status \
  -H "Content-Type: application/json" \
  -d '{"status": "voando"}'

---

## Autenticação e Login (Aula 24)

## 1. Cadastrar usuário válido (201)
curl -i -X POST localhost:3000/auth/cadastro \
  -H "Content-Type: application/json" \
  -d '{"nome": "Maria", "email": "maria@email.com", "senha": "123", "aceitouPrivacidade": true}'

## 2. Cadastrar usuário com e-mail já existente (400 ou 409)
curl -i -X POST localhost:3000/auth/cadastro \
  -H "Content-Type: application/json" \
  -d '{"nome": "Maria", "email": "maria@email.com", "senha": "123", "aceitouPrivacidade": true}'

## 3. Cadastrar usuário sem dados obrigatórios (400)
curl -i -X POST localhost:3000/auth/cadastro \
  -H "Content-Type: application/json" \
  -d '{"email": "maria@email.com"}'

## 4. Fazer login com e-mail e senha corretos (200)
curl -i -X POST localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "maria@email.com", "senha": "123"}'

## 5. Fazer login com senha errada (401)
curl -i -X POST localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "maria@email.com", "senha": "senhaerrada"}'

## 6. Fazer login com e-mail que não existe (401)
curl -i -X POST localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "naoexiste@email.com", "senha": "123"}'

## 7. Acessar GET /auth/eu sem token (401)
curl -i -X GET localhost:3000/auth/eu

## 8. Acessar GET /auth/eu com token válido (200)
curl -i -X GET localhost:3000/auth/eu \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"

---

## LGPD (Aula 26)

| # | Requisição | Esperado | Deu certo? |
|---|---|---|---|
| L1 | cadastro sem aceitouPrivacidade | 400, aceite o aviso de privacidade | Sim |
| L2 | cadastro com "aceitouPrivacidade": "sim" (texto) | 400 | Sim |
| L3 | cadastro com "aceitouPrivacidade": true | 201, consentimento com versão e data | Sim |
| L4 | GET /privacidade.html no navegador | 200, o aviso | Sim |
| L5 | DELETE /auth/conta sem token | 401 | Sim |
| L6 | DELETE /auth/conta com o token da cozinha | 403 | Sim |
| L7 | DELETE /auth/conta com o token da Joana | 200, conta excluída, 1 pedido anonimizado | Sim |
| L8 | login com o e-mail e a senha da Joana | 401, e-mail ou senha inválidos | Sim |
| L9 | GET /auth/eu com o token antigo da Joana | 401, usuário não existe mais | Sim |
| L10 | GET /pedidos/1 com o token da cozinha | 200, cliente "Cliente removido", total igual | Sim |
| L11 | cadastro de novo com joana@email.com | 201, o e-mail ficou livre | Sim |
| L12 | procurar "senha" e "eyJ" (token) no data/auditoria.log | nenhuma linha | Sim |