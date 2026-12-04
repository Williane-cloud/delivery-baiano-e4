import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import * as repositorio from "../repositories/usuarioArquivoRepository.js";
import { ErroValidacao, ErroNaoAutenticado } from "../erros.js";

const CUSTO = 10;
const PERFIS = ["cliente", "cozinha", "admin"];
const VERSAO_AVISO = "2026-12-04";
const SEGREDO = process.env.JWT_SECRET || "segredo_padrao";
const VALIDADE = process.env.JWT_EXPIRES_IN || "2h";

function semSenha({ senhaHash, ...usuario }) {
  return usuario;
}

export async function cadastrar({ nome, email, telefone, senha, aceitouPrivacidade }) {
  if (!nome || !email) {
    throw new ErroValidacao("informe nome e e-mail");
  }
  if (typeof senha !== "string" || senha.length < 8) {
    throw new ErroValidacao("a senha precisa de pelo menos 8 caracteres");
  }
  if (aceitouPrivacidade !== true) {
    throw new ErroValidacao("para criar a conta, aceite o aviso de privacidade");
  }
  if (await repositorio.buscarPorEmail(email)) {
    throw new ErroValidacao("e-mail já cadastrado");
  }

  const senhaHash = await bcrypt.hash(senha, CUSTO);
  const consentimento = {
    versao: VERSAO_AVISO,
    em: new Date().toISOString(),
  };

  const usuario = await repositorio.salvar({
    nome,
    email,
    telefone,
    senhaHash,
    perfil: "cliente",
    consentimento,
  });

  return semSenha(usuario);
}

export async function entrar({ email, senha }) {
  const usuario = await repositorio.buscarPorEmail(email);
  const confere = usuario && (await bcrypt.compare(String(senha), usuario.senhaHash));

  if (!confere) {
    throw new ErroNaoAutenticado("e-mail ou senha inválidos");
  }

  const token = jwt.sign({ id: usuario.id, perfil: usuario.perfil }, SEGREDO, {
    expiresIn: VALIDADE,
  });

  return { token };
}

export async function buscarUsuario(id) {
  const usuario = await repositorio.buscarPorId(id);
  if (!usuario) {
    throw new ErroNaoAutenticado("usuário não existe mais");
  }
  return semSenha(usuario);
}