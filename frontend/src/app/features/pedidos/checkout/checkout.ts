import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SessaoService } from '../../../core/services/sessao.service';
import { PedidoService } from '../services/pedido.service';
@Component({
  imports: [CurrencyPipe, FormsModule],
  selector: 'app-checkout',
  styleUrl: './checkout.css',
  templateUrl: './checkout.html',
})
export class Checkout {
  private router = inject(Router);
  private pedidoService = inject(PedidoService);
  sessao = inject(SessaoService);
  dados = { nome: this.sessao.usuario()?.nome ?? '', endereco: '', formaPagamento: 'pix' };
  erro = signal('');
  finalizar() {
    const pedido = {
      usuarioId: this.sessao.usuario()?.id,
      ...this.dados,
      itens: this.sessao.itens().map((i) => ({ produtoId: i.produto.id, quantidade: i.quantidade })),
    };
    this.pedidoService.criar(pedido).subscribe({
      next: () => {
        this.sessao.itens.set([]);
        this.router.navigate(['/minhas-compras']); // navega pelo código
      },
      error: (resposta) => this.erro.set(resposta.error?.erro ?? 'Erro ao finalizar a compra'),
    });
  }
}
