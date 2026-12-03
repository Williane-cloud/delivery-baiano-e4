const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authConfig = require('../config/auth');
const { ErroNaoAutenticado, ErroValidacao } = require('../erros');
const usuarioRepository = require('../repositories/usuarioArquivoRepository');

const SALT_ROUNDS = authConfig.saltRounds || 10;

const PERFIS = ["cliente", "cozinha", "admin"];

async function cadastrar({ nome, email, telefone, senha }, perfil = "cliente") {
  if (!PERFIS.includes(perfil)) {
    throw new ErroValidacao("perfil inválido");
  }

  if (!nome || !email || !senha) {
    throw new ErroValidacao('Nome, e-mail e senha são obrigatórios.');
  }

  const emailNormalizado = email.trim().toLowerCase();
  const existente = await usuarioRepository.buscarPorEmail(emailNormalizado);

  if (existente) {
    const err = new Error('E-mail já cadastrado.');
    err.statusCode = 409;
    throw err;
  }

  const senhaHash = await bcrypt.hash(senha, SALT_ROUNDS);

  const novoUsuario = await usuarioRepository.criar({
    nome: nome.trim(),
    email: emailNormalizado,
    telefone,
    senhaHash,
    perfil,
  });

  const { senhaHash: _, ...usuarioSeguro } = novoUsuario;
  return usuarioSeguro;
}

async function entrar({ email, senha }) {
  if (!email || !senha) {
    throw new ErroNaoAutenticado('Credenciais inválidas.');
  }

  const emailNormalizado = email.trim().toLowerCase();
  const usuario = await usuarioRepository.buscarPorEmail(emailNormalizado);

  if (!usuario) {
    throw new ErroNaoAutenticado('Credenciais inválidas.');
  }

  const senhaValida = await bcrypt.compare(senha, usuario.senhaHash);

  if (!senhaValida) {
    throw new ErroNaoAutenticado('Credenciais inválidas.');
  }

  const token = jwt.sign(
    { sub: usuario.id, email: usuario.email, perfil: usuario.perfil },
    authConfig.jwtSecret,
    { expiresIn: authConfig.jwtExpiresIn || '1h' }
  );

  const { senhaHash: _, ...usuarioSeguro } = usuario;

  return {
    token,
    usuario: usuarioSeguro,
  };
}

async function buscarUsuario(id) {
  const usuario = await usuarioRepository.buscarPorId(id);

  if (!usuario) {
    throw new ErroNaoAutenticado('Usuário não encontrado.');
  }

  const { senhaHash: _, ...usuarioSeguro } = usuario;
  return usuarioSeguro;
}

module.exports = {
  cadastrar,
  entrar,
  buscarUsuario,
};