import { usuariosIniciais } from "../dados.ts";
import type { Usuario } from "../models/usuario.ts";

const usuarios: Usuario[] = [...usuariosIniciais];
let proximoId = Math.max(0, ...usuarios.map((u) => u.id)) + 1;

export function listar(): Usuario[] {
  return usuarios;
}

export function buscarPorId(id: number): Usuario | undefined {
  return usuarios.find((u) => u.id === id);
}

export function buscarPorEmail(email: string): Usuario | undefined {
  return usuarios.find((u) => u.email === email);
}

export function criar(dados: Omit<Usuario, "id">): Usuario {
  const usuario: Usuario = { id: proximoId++, ...dados };
  usuarios.push(usuario);
  return usuario;
}
