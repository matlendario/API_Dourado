import * as repo from "../repositories/usuario.repository.ts";
import { ErroApi, objeto, texto } from "./erro-api.ts";
import type { Perfil, Usuario } from "../models/usuario.ts";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function lerPerfil(valor: unknown): Perfil {
  if (valor === "cliente" || valor === "admin") return valor;
  throw new ErroApi(400, "Perfil deve ser 'cliente' ou 'admin'.");
}

function lerAtivo(valor: unknown): boolean {
  if (typeof valor === "boolean") return valor;
  throw new ErroApi(400, "Ativo deve ser true ou false.");
}

export function listar(): Usuario[] {
  return repo.listar();
}

export function criar(body: unknown): Usuario {
  const dados = objeto(body);
  const nome = texto(dados.nome);
  const email = texto(dados.email).toLowerCase();

  if (!nome) throw new ErroApi(400, "Nome é obrigatório.");
  if (!EMAIL_RE.test(email)) throw new ErroApi(400, "E-mail inválido.");
  if (repo.buscarPorEmail(email)) throw new ErroApi(409, "E-mail já cadastrado.");

  return repo.criar({
    nome,
    email,
    telefone: texto(dados.telefone),
    perfil: dados.perfil === undefined ? "cliente" : lerPerfil(dados.perfil),
    ativo: dados.ativo === undefined ? true : lerAtivo(dados.ativo),
  });
}

export function atualizar(id: number, body: unknown): Usuario {
  const usuario = repo.buscarPorId(id);
  if (!usuario) throw new ErroApi(404, "Usuário não encontrado.");

  const dados = objeto(body);
  // valida tudo antes de alterar (e-mail é somente leitura)
  const nome = dados.nome === undefined ? usuario.nome : texto(dados.nome);
  if (!nome) throw new ErroApi(400, "Nome é obrigatório.");
  const telefone = dados.telefone === undefined ? usuario.telefone : texto(dados.telefone);
  const perfil = dados.perfil === undefined ? usuario.perfil : lerPerfil(dados.perfil);
  const ativo = dados.ativo === undefined ? usuario.ativo : lerAtivo(dados.ativo);

  Object.assign(usuario, { nome, telefone, perfil, ativo });
  return usuario;
}

// Login simples, só por e-mail (o protótipo não tem autenticação real).
export function login(body: unknown): Usuario {
  const email = texto(objeto(body).email).toLowerCase();
  if (!email) throw new ErroApi(400, "E-mail é obrigatório.");

  const usuario = repo.buscarPorEmail(email);
  if (!usuario) throw new ErroApi(404, "Usuário não encontrado.");
  if (!usuario.ativo) throw new ErroApi(403, "Conta inativa.");
  return usuario;
}
