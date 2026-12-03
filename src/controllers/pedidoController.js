
import * as servico from "../services/pedidoService.js";

export async function criar(req, res) {
  const pedido = await servico.criarPedido(req.body, req.usuario);
  res.status(201).json(pedido);
}

export async function fila(req, res) {
  res.json(await servico.listarFila());
}

export async function meus(req, res) {
  res.json(await servico.listarDoCliente(req.usuario.id));
}

export async function buscar(req, res) {
  const pedido = await servico.buscarPedido(Number(req.params.id), req.usuario);
  res.json(pedido);
}

export async function mudarStatus(req, res) {
  const { status } = req.body ?? {};
  const pedido = await servico.mudarStatus(Number(req.params.id), status);
  res.json(pedido);
}