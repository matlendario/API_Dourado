import { produtosIniciais } from "../dados.ts";
import type { Produto } from "../models/produto.ts";

const produtos: Produto[] = [...produtosIniciais];
let proximoId = Math.max(0, ...produtos.map((p) => p.id)) + 1;

export function listar(): Produto[] {
  return produtos;
}

export function buscarPorId(id: number): Produto | undefined {
  return produtos.find((p) => p.id === id);
}

export function criar(dados: Omit<Produto, "id">): Produto {
  const produto: Produto = { id: proximoId++, ...dados };
  produtos.push(produto);
  return produto;
}

export function remover(id: number): boolean {
  const i = produtos.findIndex((p) => p.id === id);
  if (i === -1) return false;
  produtos.splice(i, 1);
  return true;
}
