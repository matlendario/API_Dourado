import { CurrencyPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Produto } from '../../../model/modelos';
@Component({
  imports: [CurrencyPipe],
  selector: 'app-card-produto',
  styleUrl: './card-produto.css',
  templateUrl: './card-produto.html',
})
export class CardProduto {
  produto = input.required<Produto>();
  adicionar = output<Produto>();
}
