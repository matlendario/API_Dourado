import type { Pedido } from '../models/modelos.ts';
const pedidos: Pedido[] = [];
export function listarPorUsuario(usuarioId: number) {
  return pedidos.filter((p) => p.usuarioId === usuarioId);
}
export function salvar(dados: Omit<Pedido, 'id'>) {
  const pedido = { id: pedidos.length + 1, ...dados };
  pedidos.push(pedido);
  return pedido;
}
