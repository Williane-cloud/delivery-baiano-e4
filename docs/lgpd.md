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
