export class ErroValidacao extends Error {
  constructor(mensagem) {
    super(mensagem);
    this.name = "ErroValidacao";
  }
}

export class ErroNaoEncontrado extends Error {
  constructor(mensagem) {
    super(mensagem);
    this.name = "ErroNaoEncontrado";
  }
}

export class ErroNaoAutenticado extends Error {
  constructor(mensagem = "Não autenticado.") {
    super(mensagem);
    this.name = "ErroNaoAutenticado";
    this.status = 401;
  }
}

if (erro instanceof ErroSemPermissao) {
  return res.status(403).json({ erro: erro.message });
}

import { ErroValidacao, ErroNaoEncontrado, ErroNaoAutenticado, ErroSemPermissao } from "./erros.js";

export class ErroSemPermissao extends Error {
  constructor(mensagem) {
    super(mensagem);
    this.name = "ErroSemPermissao";
  }
}
