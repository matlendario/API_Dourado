export const FORMAS_PAGAMENTO = ["cartao", "boleto", "pix"] as const;
export type FormaPagamento = (typeof FORMAS_PAGAMENTO)[number];

export type StatusPedido = "Pago" | "Aguardando pagamento";

export interface ItemPedido {
  produtoId: number;
  nome: string;
  precoUnitario: number;
  quantidade: number;
  subtotal: number;
}

export interface Pedido {
  id: number;
  usuarioId: number;
  nome: string;
  endereco: string;
  formaPagamento: FormaPagamento;
  itens: ItemPedido[];
  noites: number;
  total: number;
  status: StatusPedido;
  criadoEm: string;
}
