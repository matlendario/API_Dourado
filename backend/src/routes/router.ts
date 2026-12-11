import { Router } from 'express';
import { produtos, usuarios, pedidos } from '../dados.ts';

export const router = Router();

// --- PRODUTOS ---
router.get('/produtos', (req, res) => {
  res.json(produtos);
});

router.get('/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const produto = produtos.find(p => p.id === id);
  if (!produto) return res.status(404).json({ erro: 'Hospedagem não encontrada' });
  res.json(produto);
});

router.post('/produtos', (req, res) => {
  const { title, price, description, image, category, estoque, promo } = req.body;
  if (!title || !category || price === undefined || price < 1 || estoque === undefined || estoque < 0) {
    return res.status(400).json({ erro: 'Dados inválidos para cadastro de hospedagem' });
  }
  const novoId = produtos.length > 0 ? Math.max(...produtos.map(p => p.id)) + 1 : 1;
  const novoProduto = {
    id: novoId,
    title,
    price: Number(price),
    description: description || '',
    image: image || 'images/bali.jpg',
    category,
    estoque: Number(estoque),
    promo: Boolean(promo)
  };
  produtos.push(novoProduto);
  res.status(201).json(novoProduto);
});

router.delete('/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = produtos.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ erro: 'Hospedagem não encontrada' });
  produtos.splice(index, 1);
  res.status(204).send();
});

// --- USUÁRIOS ---
router.post('/usuarios', (req, res) => {
  const { nome, email, telefone } = req.body;
  if (!nome || !email || !telefone) {
    return res.status(400).json({ erro: 'Preencha nome, e-mail e telefone' });
  }
  if (usuarios.find(u => u.email === email)) {
    return res.status(409).json({ erro: 'E-mail já cadastrado' });
  }
  const novoId = usuarios.length > 0 ? Math.max(...usuarios.map(u => u.id)) + 1 : 1;
  const novoUsuario = { id: novoId, nome, email, telefone };
  usuarios.push(novoUsuario);
  res.status(201).json(novoUsuario);
});

router.put('/usuarios/:id', (req, res) => {
  const id = Number(req.params.id);
  const usuario = usuarios.find(u => u.id === id);
  if (!usuario) return res.status(401).json({ erro: 'Usuário não encontrado' });

  const { nome, telefone } = req.body;
  if (nome) usuario.nome = nome;
  if (telefone) usuario.telefone = telefone;
  res.json(usuario);
});

// --- PEDIDOS (Regra da Compra) ---
router.post('/pedidos', (req, res) => {
  const { usuarioId, nome, endereco, formaPagamento, itens } = req.body;

  const usuario = usuarios.find(u => u.id === Number(usuarioId));
  if (!usuario) return res.status(401).json({ erro: 'Usuário não encontrado' });

  if (!nome || !endereco || !formaPagamento || !Array.isArray(itens) || itens.length === 0) {
    return res.status(400).json({ erro: 'Preencha todos os dados do pedido e adicione itens' });
  }

  let total = 0;
  const itensProcessados = [];

  for (const item of itens) {
    const produto = produtos.find(p => p.id === Number(item.produtoId));
    if (!produto) {
      return res.status(400).json({ erro: `Hospedagem ID ${item.produtoId} não encontrada` });
    }
    if (!item.quantidade || item.quantidade < 1 || item.quantidade > produto.estoque) {
      return res.status(400).json({ erro: `Noites livres em ${produto.title}: ${produto.estoque}` });
    }

    const precoUnitario = produto.promo ? Math.round(produto.price * 0.9 * 100) / 100 : produto.price;
    total += precoUnitario * item.quantidade;

    itensProcessados.push({
      produtoId: produto.id,
      title: produto.title,
      quantidade: item.quantidade,
      preco: precoUnitario
    });
  }

  for (const item of itens) {
    const produto = produtos.find(p => p.id === Number(item.produtoId))!;
    produto.estoque -= item.quantidade;
  }

  const novoId = pedidos.length > 0 ? Math.max(...pedidos.map(p => p.id)) + 1 : 1;
  const novoPedido = {
    id: novoId,
    usuarioId: usuario.id,
    nome,
    endereco,
    data: new Date().toLocaleDateString('pt-BR'),
    formaPagamento,
    itens: itensProcessados,
    total: Math.round(total * 100) / 100,
    status: formaPagamento === 'boleto' ? 'Aguardando pagamento' : 'Pago'
  };

  pedidos.push(novoPedido);
  res.status(201).json(novoPedido);
});

router.get('/pedidos', (req, res) => {
  const usuarioId = Number(req.query.usuarioId);
  const lista = pedidos.filter(p => p.usuarioId === usuarioId);
  res.json(lista);
});