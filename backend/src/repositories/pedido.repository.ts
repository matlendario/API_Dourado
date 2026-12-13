import type { Pedido } from "../models/pedido.ts";

const pedidos: Pedido[] = [];
let proximoId = 1;

export function listar(): Pedido[] {
  return pedidos;
}

export function listarPorUsuario(usuarioId: number): Pedido[] {
  return pedidos.filter((p) => p.usuarioId === usuarioId);
}

export function buscarPorId(id: number): Pedido | undefined {
  return pedidos.find((p) => p.id === id);
}

export function criar(dados: Omit<Pedido, "id">): Pedido {
  const pedido: Pedido = { id: proximoId++, ...dados };
  pedidos.push(pedido);
  return pedido;
}
