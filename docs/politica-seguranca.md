# Política de segurança do Delivery

## 1. Objetivo
Garantir a proteção dos dados dos clientes, a integridade do cardápio/pedidos e a disponibilidade do sistema de delivery, definindo regras claras de acesso e manipulação de segredos.

## 2. Perfis e permissões
O sistema opera com base no princípio do menor privilégio, dividindo os usuários em quatro perfis na tabela do banco (`usuarios`):
* **Visitante:** Apenas navega pelo cardápio e bairros, sem acesso a rotas protegidas[cite: 9, 12].
* **Cliente:** Realiza cadastros, login e gerencia exclusivamente os seus próprios pedidos[cite: 9, 12].
* **Cozinha:** Visualiza a fila de pedidos e altera o status do preparo, sem acesso a relatórios financeiros ou alteração de preços[cite: 9, 10, 12].
* **Admin (Dona Ju):** Gerencia cardápio, preços, relatórios e visualiza a fila de pedidos[cite: 9, 10, 12].

## 3. Senhas
* Senhas de usuários devem conter no mínimo 8 caracteres.
* As senhas nunca devem ser armazenadas em texto puro no banco de dados, obrigatoriamente salvas apenas como hash seguro (ex: bcrypt)[cite: 7, 14].

## 4. Segredos (.env, nunca no Git)
* Dados sensíveis, como credenciais de conexão com o banco de dados e chaves de API, devem ser salvos exclusivamente no arquivo `.env` local.
* É terminantemente proibido subir o arquivo `.env` ou chaves de acesso para o repositório público do GitHub. O arquivo `.env` deve constar no `.gitignore`.

## 5. Dados dos clientes
* Informações pessoais sensíveis (como telefone e endereço) possuem acesso estritamente restrito aos perfis autorizados (cozinha e admin), visando cumprir diretrizes de privacidade e LGPD.

## 6. Cópias de segurança
* Devem ser mantidas rotinas periódicas de backup do banco de dados e do código-fonte para evitar perda de dados em caso de falhas no servidor.

## 7. Se algo der errado
* Em caso de indisponibilidade do servidor ou vazamento acidental de credenciais, a equipe deve revogar imediatamente os acessos comprometidos, corrigir o erro e notificar os envolvidos.

## 8. Quem revisa e quando
* Esta política de segurança deve ser revisada a cada sprint ou sempre que houver modificações estruturais nas rotas de acesso e nas regras de negócio da aplicação.