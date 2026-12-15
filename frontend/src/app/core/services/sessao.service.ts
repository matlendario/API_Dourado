import { computed, effect, Service, signal } from '@angular/core';
import { ItemCarrinho, Produto, Usuario } from '../../model/modelos';
@Service()
export class SessaoService {
  // signal: valor que avisa a tela quando muda. Começa com o que estava salvo no navegador
  usuario = signal<Usuario | null>(JSON.parse(localStorage.getItem('usuario') ?? 'null'));
  itens = signal<ItemCarrinho[]>(JSON.parse(localStorage.getItem('carrinho') ?? '[]'));
  // computed: recalcula sozinho quando os itens mudam
  quantidade = computed(() => this.itens().reduce((soma, i) => soma + i.quantidade, 0));
  total = computed(() => this.itens().reduce((soma, i) => soma + i.produto.preco * i.quantidade, 0));
  constructor() {
    // effect: salva no navegador sempre que muda, por isso sobrevive ao F5
    effect(() => localStorage.setItem('usuario', JSON.stringify(this.usuario())));
    effect(() => localStorage.setItem('carrinho', JSON.stringify(this.itens())));
  }
  // soma (ou tira) noites de uma hospedagem. Chegando a 0, ela sai do carrinho
  mudar(produto: Produto, noites: number) {
    const existe = this.itens().some((i) => i.produto.id === produto.id);
    const lista = existe
      ? this.itens().map((i) => (i.produto.id === produto.id ? { ...i, quantidade: i.quantidade + noites } : i))
      : [...this.itens(), { produto, quantidade: noites }];
    this.itens.set(lista.filter((i) => i.quantidade > 0)); // lista nova: o signal percebe a mudança
  }
  reservar(produto: Produto) {
    if (!this.itens().some((i) => i.produto.id === produto.id)) this.mudar(produto, 1);
  }
  sair() {
    this.usuario.set(null);
    this.itens.set([]);
  }
}
