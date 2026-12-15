export interface Produto {
  id: number;
  nome: string;
  preco: number;
  descricao: string;
  imagem: string;
  categoria: string;
  estoque: number; // noites livres
  usuarioId?: number; // quem cadastrou (as 6 da loja não têm)
}
export interface Usuario {
  id: number;
  nome: string;
  email: string;
  telefone: string;
}
export interface Pedido {
  id: number;
  usuarioId: number;
  nome: string;
  endereco: string;
  formaPagamento: string;
  itens: { produtoId: number; nome: string; preco: number; quantidade: number }[];
  total: number;
  data: string;
  status: string;
}
