const fs = require('fs');
const path = require('path');

const caminhoArquivo = path.join(__dirname, '../../data/usuarios.json');

function garantirArquivo() {
  const pasta = path.dirname(caminhoArquivo);
  if (!fs.existsSync(pasta)) {
    fs.mkdirSync(pasta, { recursive: true });
  }
  if (!fs.existsSync(caminhoArquivo)) {
    fs.writeFileSync(caminhoArquivo, '[]', 'utf-8');
  }
}

function lerTodos() {
  garantirArquivo();
  const conteudo = fs.readFileSync(caminhoArquivo, 'utf-8');
  return JSON.parse(conteudo || '[]');
}

function salvarTodos(usuarios) {
  garantirArquivo();
  fs.writeFileSync(caminhoArquivo, JSON.stringify(usuarios, null, 2), 'utf-8');
}

function buscarPorEmail(email) {
  const usuarios = lerTodos();
  return usuarios.find((usuario) => usuario.email === email) || null;
}

function buscarPorId(id) {
  const usuarios = lerTodos();
  return usuarios.find((usuario) => usuario.id === id) || null;
}

function criar(novoUsuario) {
  const usuarios = lerTodos();
  usuarios.push(novoUsuario);
  salvarTodos(usuarios);
  return novoUsuario;
}

module.exports = {
  buscarPorEmail,
  buscarPorId,
  criar,
};