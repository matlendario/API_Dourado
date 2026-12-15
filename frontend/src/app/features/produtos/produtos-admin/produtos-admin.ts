import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { SessaoService } from '../../../core/services/sessao.service';
import { Produto } from '../../../model/modelos';
import { ProdutoService } from '../services/produto.service';
@Component({
  imports: [CurrencyPipe, FormsModule],
  selector: 'app-produtos-admin',
  styleUrl: './produtos-admin.css',
  templateUrl: './produtos-admin.html',
})
export class ProdutosAdmin {
  private produtoService = inject(ProdutoService);
  sessao = inject(SessaoService);
  produtos = signal<Produto[]>([]);
  novo = { nome: '', categoria: 'Nacional', preco: 100, estoque: 1, descricao: '', imagem: '' };
  constructor() {
    this.carregar();
  }
  carregar() {
    this.produtoService.listar().subscribe((lista) => this.produtos.set(lista ?? []));
  }
  salvar(form: NgForm) {
    this.produtoService.criar({ ...this.novo, usuarioId: this.sessao.usuario()?.id }).subscribe(() => {
      form.resetForm({ categoria: 'Nacional', preco: 100, estoque: 1, descricao: '' });
      this.carregar();
    });
  }
  remover(id: number) {
    this.produtoService.remover(id, this.sessao.usuario()!.id).subscribe(() => this.carregar());
  }
}
