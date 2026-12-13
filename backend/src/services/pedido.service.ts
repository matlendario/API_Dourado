import * as pedidoRepo from "../repositories/pedido.repository.ts";
import * as produtoRepo from "../repositories/produto.repository.ts";
import * as usuarioRepo from "../repositories/usuario.repository.ts";
import { ErroApi, objeto, texto } from "./erro-api.ts";
import { precoFinal } from "./produto.service.ts";
import { FORMAS_PAGAMENTO } from "../models/pedido.ts";
import type { FormaPagamento, ItemPedido, Pedido } from "../models/pedido.ts";

const arredondar = (v: number): number => Math.round(v * 100) / 100;

export function listar(usuarioId?: number): Pedido[] {
  return usuarioId === undefined ? pedidoRepo.listar() : pedidoRepo.listarPorUsuario(usuarioId);
}

export function buscar(id: number): Pedido {
  const pedido = pedidoRepo.buscarPorId(id);
  if (!pedido) throw new ErroApi(404, "Pedido não encontrado.");
  return pedido;
}

// Regra da compra. Tudo é validado ANTES de baixar o estoque, e não há
// nenhum await entre a checagem e a baixa: duas compras da última vaga
// nunca passam juntas (Node roda um handler por vez).
export function criar(body: unknown): Pedido {
  const dados = objeto(body);

  if (typeof dados.usuarioId !== "number" || !Number.isInteger(dados.usuarioId)) {
    throw new ErroApi(400, "usuarioId deve ser um inteiro.");
  }
  const usuario = usuarioRepo.buscarPorId(dados.usuarioId);
  if (!usuario) throw new ErroApi(404, "Usuário não encontrado.");
  if (!usuario.ativo) throw new ErroApi(403, "Conta inativa.");

  const nome = texto(dados.nome);
  const endereco = texto(dados.endereco);
  if (!nome) throw new ErroApi(400, "Nome é obrigatório.");
  if (!endereco) throw new ErroApi(400, "Endereço é obrigatório.");

  const forma = dados.formaPagamento;
  if (typeof forma !== "string" || !(FORMAS_PAGAMENTO as readonly string[]).includes(forma)) {
    throw new ErroApi(400, `formaPagamento deve ser uma de: ${FORMAS_PAGAMENTO.join(", ")}.`);
  }

  if (!Array.isArray(dados.itens) || dados.itens.length === 0) {
    throw new ErroApi(400, "O pedido precisa ter ao menos um item.");
  }

  const vistos = new Set<number>();
  const itens: ItemPedido[] = [];
  const baixas: { produtoId: number; quantidade: number }[] = [];

  for (const bruto of dados.itens as unknown[]) {
    const item = objeto(bruto);
    const { produtoId, quantidade } = item;

    if (typeof produtoId !== "number" || !Number.isInteger(produtoId)) {
      throw new ErroApi(400, "produtoId deve ser um inteiro.");
    }
    if (typeof quantidade !== "number" || !Number.isInteger(quantidade) || quantidade <= 0) {
      throw new ErroApi(400, "quantidade deve ser um inteiro maior que zero.");
    }
    if (vistos.has(produtoId)) {
      throw new ErroApi(400, `Produto ${produtoId} repetido nos itens. Some as quantidades em um único item.`);
    }
    vistos.add(produtoId);

    const produto = produtoRepo.buscarPorId(produtoId);
    if (!produto) throw new ErroApi(404, `Produto ${produtoId} não encontrado.`);
    if (produto.estoque < quantidade) {
      throw new ErroApi(400, `Estoque insuficiente para "${produto.nome}" (disponível: ${produto.estoque}).`);
    }

    const precoUnitario = precoFinal(produto); // o preço vem da API, nunca do body
    itens.push({
      produtoId,
      nome: produto.nome,
      precoUnitario,
      quantidade,
      subtotal: arredondar(precoUnitario * quantidade),
    });
    baixas.push({ produtoId, quantidade });
  }

  // tudo válido: baixa o estoque
  for (const b of baixas) {
    const produto = produtoRepo.buscarPorId(b.produtoId)!;
    produto.estoque -= b.quantidade;
  }

  return pedidoRepo.criar({
    usuarioId: usuario.id,
    nome,
    endereco,
    formaPagamento: forma as FormaPagamento,
    itens,
    noites: itens.reduce((soma, i) => soma + i.quantidade, 0),
    total: arredondar(itens.reduce((soma, i) => soma + i.subtotal, 0)),
    status: forma === "boleto" ? "Aguardando pagamento" : "Pago",
    criadoEm: new Date().toISOString(),
  });
}
