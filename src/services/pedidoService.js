import Produto from "../models/Produto.js";
import Pedido from "../models/Pedido.js";
import { buscarProduto } from "../dados/cardapio.js";
import * as repositorio from "../repositories/pedidoArquivoRepository.js";
import { ErroValidacao, ErroNaoEncontrado } from "../erros.js";

const STATUS = ["recebido", "em preparo", "saiu para entrega", "entregue", "cancelado"];

function produtoDoCardapio(id) {
  const dados = buscarProduto(Number(id));
  if (!dados) {
    throw new ErroValidacao(`prato ${id} não existe`);
  }
  return new Produto(dados.id, dados.nome, dados.preco, dados.estoque, dados.ativo);
}

export async function criarPedido({ cliente, bairro, hora, itens }) {
  if (!cliente) {
    throw new ErroValidacao("informe o nome do cliente");
  }
  if (!Array.isArray(itens) || itens.length === 0) {
    throw new ErroValidacao("o pedido precisa de pelo menos um item");
  }
  const pedido = new Pedido(bairro, hora);
  for (const item of itens) {
    pedido.adicionarItem(produtoDoCardapio(item.id), item.qtd);
  }
  return repositorio.salvar({ cliente, ...pedido.paraObjeto() });
}

export async function buscarPedido(id) {
  const pedido = await repositorio.buscarPorId(id);
  if (!pedido) {
    throw new ErroNaoEncontrado(`pedido ${id} não existe`);
  }
  return pedido;
}

export async function mudarStatus(id, status) {
  if (!STATUS.includes(status)) {
    throw new ErroValidacao(`status inválido. Use um destes: ${STATUS.join(", ")}`);
  }
  const pedido = await repositorio.atualizarStatus(id, status);
  if (!pedido) {
    throw new ErroNaoEncontrado(`pedido ${id} não existe`);
  }
  return pedido;
}