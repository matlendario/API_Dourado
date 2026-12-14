import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { SessaoService } from '../../../core/services/sessao.service';
import { PedidoService } from '../services/pedido.service';
@Component({
  imports: [CurrencyPipe, DatePipe],
  selector: 'app-minhas-compras',
  styleUrl: './minhas-compras.css',
  templateUrl: './minhas-compras.html',
})
export class MinhasCompras {
  private sessao = inject(SessaoService);
  pedidos = toSignal(inject(PedidoService).listar(this.sessao.usuario()?.id ?? 0));
}
