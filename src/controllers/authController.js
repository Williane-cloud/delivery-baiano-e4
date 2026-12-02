const authService = require('../services/authService');

module.exports = {
  async cadastrar(req, res) {
    const novoUsuario = await authService.cadastrar(req.body);
    return res.status(201).json(novoUsuario);
  },

  async entrar(req, res) {
    const { email, senha } = req.body;
    const resultado = await authService.entrar(email, senha);
    return res.json(resultado);
  },

  async eu(req, res) {
    const usuario = await authService.buscarUsuario(req.usuarioId);
    return res.json(usuario);
  }
};