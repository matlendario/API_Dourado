import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SessaoService } from '../../../core/services/sessao.service';
@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-carrinho',
  styleUrl: './carrinho.css',
  templateUrl: './carrinho.html',
})
export class Carrinho {
  sessao = inject(SessaoService);
}
