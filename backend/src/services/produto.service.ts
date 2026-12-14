import type { Produto } from '../models/modelos.ts';
import * as produtoRepository from '../repositories/produto.repository.ts';
export function listar() {
  return produtoRepository.listar();
}
export function criar(dados: Omit<Produto, 'id'>) {
  if (!dados.nome || !(dados.preco >= 1) || !(dados.estoque >= 0)) {
    throw { status: 400, erro: 'Preencha o nome, um preço de pelo menos 1 e as noites livres' };
  }
  return produtoRepository.salvar({ ...dados, imagem: dados.imagem || 'images/padrao.jpg' });
}
