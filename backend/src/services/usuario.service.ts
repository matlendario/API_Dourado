import type { Usuario } from '../models/modelos.ts';
import * as usuarioRepository from '../repositories/usuario.repository.ts';
export function criar(dados: Omit<Usuario, 'id'>) {
  if (!dados.nome || !dados.email || !dados.telefone) throw { status: 400, erro: 'Preencha nome, e-mail e telefone' };
  if (usuarioRepository.buscarPorEmail(dados.email)) throw { status: 409, erro: 'E-mail já cadastrado' };
  return usuarioRepository.salvar({ nome: dados.nome, email: dados.email, telefone: dados.telefone });
}
export function entrar(email: string) {
  const usuario = usuarioRepository.buscarPorEmail(email);
  if (!usuario) throw { status: 404, erro: 'E-mail não cadastrado' };
  return usuario;
}
export function atualizar(id: number, dados: Omit<Usuario, 'id'>) {
  const usuario = usuarioRepository.buscar(id);
  if (!usuario) throw { status: 404, erro: 'Usuário não encontrado' };
  usuario.nome = dados.nome;
  usuario.telefone = dados.telefone;
  return usuario;
}
