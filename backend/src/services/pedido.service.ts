import * as pedidoRepository from '../repositories/pedido.repository.ts';
import * as produtoRepository from '../repositories/produto.repository.ts';
import * as usuarioRepository from '../repositories/usuario.repository.ts';
// O que o site manda no POST /pedidos
interface NovoPedido {
  usuarioId: number;
  nome: string;
  endereco: string;
  formaPagamento: string;
  itens: { produtoId: number; quantidade: number }[];
}
export function listar(usuarioId: number) {
  return pedidoRepository.listarPorUsuario(usuarioId);
}
// Regra da compra
export function criar(dados: NovoPedido) {
  // 1. Quem compra existe, o formulário veio completo e nenhuma hospedagem se repete
  if (!usuarioRepository.buscar(dados.usuarioId)) throw { status: 404, erro: 'Usuário não encontrado' };
  if (!dados.nome || !dados.endereco || !dados.itens?.length) throw { status: 400, erro: 'Preencha os dados do pedido' };
  const ids = dados.itens.map((item) => item.produtoId);
  if (new Set(ids).size !== ids.length) throw { status: 400, erro: 'Hospedagem repetida no pedido' };
  // 2. Cada hospedagem existe e tem noites livres suficientes
  const itens = dados.itens.map((item) => {
    const produto = produtoRepository.buscar(item.produtoId);
    if (!produto) throw { status: 404, erro: 'Hospedagem não encontrada' };
    if (!Number.isInteger(item.quantidade) || item.quantidade < 1 || item.quantidade > produto.estoque) {
      throw { status: 400, erro: `Noites livres em ${produto.nome}: ${produto.estoque}` };
    }
    return { produto, quantidade: item.quantidade };
  });
  // 3. Tudo certo: tira as noites do estoque e soma o total com o preço da API
  itens.forEach((item) => (item.produto.estoque -= item.quantidade));
  const total = itens.reduce((soma, item) => soma + item.produto.preco * item.quantidade, 0);
  // 4. Guarda o pedido
  return pedidoRepository.salvar({
    ...dados,
    itens: itens.map(({ produto, quantidade }) => ({ produtoId: produto.id, nome: produto.nome, preco: produto.preco, quantidade })),
    total,
    data: new Date().toISOString(),
    status: dados.formaPagamento === 'boleto' ? 'Aguardando pagamento' : 'Pago',
  });
}
