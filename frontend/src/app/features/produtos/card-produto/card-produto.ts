import { CurrencyPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Produto } from '../../../model/modelos';
@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-card-produto',
  styleUrl: './card-produto.css',
  templateUrl: './card-produto.html',
})
export class CardProduto {
  produto = input.required<Produto>();
  reservar = output<Produto>();
}
