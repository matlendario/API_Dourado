import type { Produto } from "./models/produto.ts";
import type { Usuario } from "./models/usuario.ts";

export const produtosIniciais: Produto[] = [
  { id: 1, nome: "Pousada Vista do Mar", descricao: "Quarto casal com café da manhã", categoria: "Pousada", preco: 280, estoque: 10, promocao: true },
  { id: 2, nome: "Hotel Centro Histórico", descricao: "Diária standard no centro", categoria: "Hotel", preco: 350, estoque: 5, promocao: false },
  { id: 3, nome: "Chalé da Serra", descricao: "Chalé para 4 pessoas com lareira", categoria: "Chalé", preco: 520, estoque: 3, promocao: true },
  { id: 4, nome: "Hostel Mochileiro", descricao: "Cama em quarto compartilhado", categoria: "Hostel", preco: 80, estoque: 20, promocao: false },
  { id: 5, nome: "Resort Praia Dourada", descricao: "All inclusive, diária por pessoa", categoria: "Resort", preco: 890, estoque: 0, promocao: false },
];

export const usuariosIniciais: Usuario[] = [
  { id: 1, nome: "Administrador", email: "admin@tripando.com", telefone: "(15) 99999-0001", perfil: "admin", ativo: true },
  { id: 2, nome: "Cliente Demo", email: "cliente@tripando.com", telefone: "(15) 99999-0002", perfil: "cliente", ativo: true },
];