import jwt from "jsonwebtoken";
import { ErroNaoAutenticado } from "../erros.js";

export function autenticar(req, res, next) {
  const cabecalho = req.headers.authorization;

  if (!cabecalho || !cabecalho.startsWith("Bearer ")) {
    throw new ErroNaoAutenticado("token não fornecido");
  }

  const token = cabecalho.split(" ")[1];

  try {
    const decodificado = jwt.verify(token, process.env.JWT_SECRET || "segredo_padrao");
    req.usuario = {
      id: decodificado.id,
      perfil: decodificado.perfil,
    };
    return next();
  } catch {
    throw new ErroNaoAutenticado("token inválido ou expirado");
  }
}