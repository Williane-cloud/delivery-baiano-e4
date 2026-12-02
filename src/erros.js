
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
  constructor(mensagem = 'Não autenticado.') {
    super(mensagem);
    this.name = 'ErroNaoAutenticado';
    this.status = 401;
  }
}
