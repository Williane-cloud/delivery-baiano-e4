# Matriz de Permissões do Delivery

Regras gerais:
- Sem autenticação válida (`não entrou`): **401 Unauthorized**
- Autenticado sem permissão na rota (`entrou e não pode`): **403 Forbidden**
- Perfis no banco: `cliente`, `cozinha` ou `admin` (quem se cadastra nasce como `cliente`; `visitante` é sem login)

| Rota | Visitante | Cliente | Cozinha | Admin |
| :--- | :--- | :--- | :--- | :--- |
| `GET /produtos` e `GET /bairros` | sim | sim | sim | sim |
| `POST /auth/cadastro` e `/auth/login` | sim | sim | sim | sim |
| `POST /pedidos` | não | sim | não | não |
| `GET /pedidos/:id` | não | só o seu | sim | sim |
| `GET /pedidos` (a fila) | não | não | sim | sim |
| `PATCH /pedidos/:id/status` | não | não | sim | sim |
| `POST`, `PUT` e `DELETE /produtos` | não | não | não | sim |
| `GET /relatorios/pedidos.csv` | não | não | não | sim |
```[cite: 19, 20, 22, 23, 27]

---

### 3. Commit, push e Pull Request

Depois de salvar o arquivo `docs/matriz-permissoes.md`, envie a branch para o GitHub:

```bash
git add docs/matriz-permissoes.md
git commit -m "docs: adiciona matriz de permissoes do delivery"
git push -u origin docs/matriz-permissoes