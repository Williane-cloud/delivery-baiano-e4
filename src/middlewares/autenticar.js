const jwt = require('jsonwebtoken');
const ErroNaoAutenticado = require('../erros/ErroNaoAutenticado');

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw new ErroNaoAutenticado('Token não fornecido.');
  }

  const [, token] = authHeader.split(' ');

  try {
    const decodificado = jwt.verify(token, process.env.JWT_SECRET || 'segredo_padrao');
    req.usuarioId = decodificado.id;
    req.usuarioPerfil = decodificado.perfil;
    return next();
  } catch (erro) {
    throw new ErroNaoAutenticado('Token inválido ou expirado.');
  }
};