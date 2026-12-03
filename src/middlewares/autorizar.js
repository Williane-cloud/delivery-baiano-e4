import { ErroSemPermissao } from "../erros.js";

export function autorizar(...perfis) {
  return (req, res, next) => {
    if (!perfis.includes(req.usuario?.perfil)) {
      throw new ErroSemPermissao("seu perfil não tem permissão para isso");
    }
    next();
  };
}