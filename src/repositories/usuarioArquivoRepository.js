import fs from "node:fs/promises";
import path from "node:path";

const caminhoArquivo = path.resolve("data", "usuarios.json");

async function lerUsuarios() {
  try {
    const conteudo = await fs.readFile(caminhoArquivo, "utf-8");
    return JSON.parse(conteudo);
  } catch (erro) {
    if (erro.code === "ENOENT") {
      await fs.mkdir(path.dirname(caminhoArquivo), { recursive: true });
      await fs.writeFile(caminhoArquivo, "[]", "utf-8");
      return [];
    }
    throw erro;
  }
}

async function salvarUsuarios(usuarios) {
  await fs.mkdir(path.dirname(caminhoArquivo), { recursive: true });
  await fs.writeFile(caminhoArquivo, JSON.stringify(usuarios, null, 2), "utf-8");
}

export async function buscarPorEmail(email) {
  const usuarios = await lerUsuarios();
  return usuarios.find((usuario) => usuario.email === email) || null;
}

export async function buscarPorId(id) {
  const usuarios = await lerUsuarios();
  return usuarios.find((usuario) => usuario.id === id) || null;
}

export async function criar(novoUsuario) {
  const usuarios = await lerUsuarios();
  usuarios.push(novoUsuario);
  await salvarUsuarios(usuarios);
  return novoUsuario;
}
