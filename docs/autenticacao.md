# Autenticação e Segurança

**1. Qual a diferença entre hash e criptografia?**
A criptografia é uma via de mão dupla: você embaralha um dado usando uma chave e, se tiver essa chave, consegue desfazer e ler o original de novo. Já o hash é uma via de mão única: ele transforma o dado em um código embaralhado fixo e não tem como "desfazer" para descobrir o texto original.

**2. Por que a senha não fica guardada como texto, nem criptografada?**
Porque se alguém invadir o banco de dados ou o arquivo `usuarios.json`, não pode ter acesso às senhas reais dos usuários. Se fosse texto puro, o invasor leria na hora. Se fosse criptografada, bastaria o invasor roubar a chave do sistema para descriptografar todas as senhas. Com o hash, mesmo vazando o banco, ninguém descobre a senha original.

**3. O que o salt resolve?**
O *salt* é um texto aleatório gerado antes de criar o hash da senha. Ele resolve o problema de duas pessoas terem a mesma senha e gerarem o mesmo hash, além de impedir ataques que usam tabelas prontas de hashes comuns (*rainbow tables*). Com o salt, senhas iguais geram códigos totalmente diferentes.

**4. O que vai e o que nunca vai dentro do token?**
* **O que vai:** Apenas dados básicos para identificar o usuário nas próximas requisições, como o `id` e o `email` (o payload).
* **O que nunca vai:** A senha do usuário (nem em texto, nem em hash) ou dados muito sensíveis, porque qualquer pessoa que pegar o token consegue decodificar e ler o conteúdo dele facilmente.

**5. Por que o login não diz se você errou o e-mail ou a senha?**
Por questão de segurança. Se o sistema avisasse "e-mail não encontrado" ou "senha incorreta", um invasor saberia quais e-mails realmente têm cadastro no sistema e focaria apenas em tentar adivinhar a senha daquela conta. Uma mensagem genérica como "E-mail ou senha inválidos" protege essa informação.