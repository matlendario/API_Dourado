import type { Produto } from '../models/modelos.ts';
const produtos: Produto[] = [
  { id: 1, nome: 'Bali', preco: 899.9, descricao: 'Vila com piscina privativa e vista para o mar.', imagem: 'images/bali.jpg', categoria: 'Internacional', estoque: 1 },
  { id: 2, nome: 'Nova York', preco: 1299.9, descricao: 'Hotel no centro de Manhattan.', imagem: 'images/nova-york.jpg', categoria: 'Internacional', estoque: 2 },
  { id: 3, nome: 'Barcelona', preco: 999.9, descricao: 'Apartamento a duas quadras da praia.', imagem: 'images/barcelona.jpg', categoria: 'Internacional', estoque: 5 },
  { id: 4, nome: 'São Francisco', preco: 1099.9, descricao: 'Quarto com vista para a Golden Gate.', imagem: 'images/sao-francisco.jpg', categoria: 'Internacional', estoque: 24 },
  { id: 5, nome: 'Xique-Xique - BA', preco: 199.9, descricao: 'Pousada na beira do Rio São Francisco.', imagem: 'images/xique-xique.jpg', categoria: 'Nacional', estoque: 7 },
  { id: 6, nome: 'Boituva', preco: 149.9, descricao: 'Chalé perto do centro de paraquedismo.', imagem: 'images/boituva.jpg', categoria: 'Nacional', estoque: 0 },
];
let ultimoId = produtos.length; // id nunca se repete, mesmo depois de remover
export function listar() {
  return produtos;
}
export function buscar(id: number) {
  return produtos.find((p) => p.id === id);
}
export function salvar(dados: Omit<Produto, 'id'>) {
  const produto = { id: ++ultimoId, ...dados };
  produtos.push(produto);
  return produto;
}
export function remover(id: number) {
  produtos.splice(produtos.findIndex((p) => p.id === id), 1);
}
