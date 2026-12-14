import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { SessaoService } from '../../../core/services/sessao.service';
import { CardProduto } from '../card-produto/card-produto';
import { ProdutoService } from '../services/produto.service';
@Component({
  imports: [CardProduto],
  selector: 'app-catalogo',
  styleUrl: './catalogo.css',
  templateUrl: './catalogo.html',
})
export class Catalogo {
  sessao = inject(SessaoService);
  produtos = toSignal(inject(ProdutoService).listar());
}
