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
export interface ItemCarrinho {
  produto: Produto;
  quantidade: number; // noites
}
export interface Pedido {
  id: number;
  data: string;
  status: string;
  total: number;
  itens: { nome: string; quantidade: number }[];
}
