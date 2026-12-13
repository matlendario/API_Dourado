import * as repo from "../repositories/produto.repository.ts";
import { ErroApi, objeto, texto } from "./erro-api.ts";
import type { Produto } from "../models/produto.ts";

export const DESCONTO_PROMOCAO = 0.1; // 10% — quem decide é a API

const arredondar = (v: number): number => Math.round(v * 100) / 100;

export function precoFinal(produto: Produto): number {
  return produto.promocao ? arredondar(produto.preco * (1 - DESCONTO_PROMOCAO)) : produto.preco;
}

export function listar(): Produto[] {
  return repo.listar();
}

export function buscar(id: number): Produto {
  const produto = repo.buscarPorId(id);
  if (!produto) throw new ErroApi(404, "Produto não encontrado.");
  return produto;
}

export function criar(body: unknown): Produto {
  const dados = objeto(body);
  const nome = texto(dados.nome);
  if (!nome) throw new ErroApi(400, "Nome é obrigatório.");

  if (typeof dados.preco !== "number" || !Number.isFinite(dados.preco) || dados.preco <= 0) {
    throw new ErroApi(400, "Preço deve ser um número maior que zero.");
  }
  if (typeof dados.estoque !== "number" || !Number.isInteger(dados.estoque) || dados.estoque < 0) {
    throw new ErroApi(400, "Estoque deve ser um inteiro maior ou igual a zero.");
  }
  if (dados.promocao !== undefined && typeof dados.promocao !== "boolean") {
    throw new ErroApi(400, "Promoção deve ser true ou false.");
  }

  return repo.criar({
    nome,
    descricao: texto(dados.descricao),
    categoria: texto(dados.categoria) || "Geral",
    preco: dados.preco,
    estoque: dados.estoque,
    promocao: dados.promocao === true,
  });
}

export function remover(id: number): void {
  if (!repo.remover(id)) throw new ErroApi(404, "Produto não encontrado.");
}
