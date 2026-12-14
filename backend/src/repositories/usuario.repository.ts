import type { Usuario } from '../models/modelos.ts';
const usuarios: Usuario[] = [];
export function buscar(id: number) {
  return usuarios.find((u) => u.id === id);
}
export function buscarPorEmail(email: string) {
  return usuarios.find((u) => u.email === email);
}
export function salvar(dados: Omit<Usuario, 'id'>) {
  const usuario = { id: usuarios.length + 1, ...dados };
  usuarios.push(usuario);
  return usuario;
}
