// src/app.js - configura o Express, as rotas e a central de erros
import express from "express";
import authRotas from "./rotas/auth.js";
import pedidosRotas from "./rotas/pedidos.js";
import relatoriosRotas from "./rotas/relatorios.js";
import {
  ErroValidacao,
  ErroNaoEncontrado,
  ErroNaoAutenticado,
  ErroSemPermissao,
} from "./erros.js";

const app = express();

app.use(express.json());

// Rotas da API
app.use(authRotas);
app.use(pedidosRotas);
app.use(relatoriosRotas);

// Central de erros
app.use((erro, req, res, next) => {
  if (erro instanceof ErroValidacao) {
    return res.status(400).json({ erro: erro.message });
  }
  if (erro instanceof ErroNaoEncontrado) {
    return res.status(404).json({ erro: erro.message });
  }
  if (erro instanceof ErroNaoAutenticado) {
    return res.status(401).json({ erro: erro.message });
  }
  if (erro instanceof ErroSemPermissao) {
    return res.status(403).json({ erro: erro.message });
  }

  console.error(erro);
  return res.status(500).json({ erro: "erro interno no servidor" });
});

export default app;