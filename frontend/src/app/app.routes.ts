import { Routes } from '@angular/router';
// João, Patrick e Leandro: os imports das telas de vocês entram aqui
import { Carrinho } from './features/pedidos/carrinho/carrinho';
import { Checkout } from './features/pedidos/checkout/checkout';
import { MinhasCompras } from './features/pedidos/minhas-compras/minhas-compras';
import { UsuarioForm } from './features/usuarios/usuario-form/usuario-form';
import { ProdutosAdmin } from './features/produtos/produtos-admin/produtos-admin';
import { Catalogo } from './features/produtos/catalogo/catalogo';
export const routes: Routes = [
  { path: '', component: Catalogo },
  { path: 'usuarios', component: UsuarioForm },
  { path: 'minha-conta', component: UsuarioForm },
  { path: 'produtos', component: ProdutosAdmin },
  { path: 'carrinho', component: Carrinho },
  { path: 'checkout', component: Checkout },
  { path: 'minhas-compras', component: MinhasCompras },
  { path: '**', redirectTo: '' }, // endereço que não existe volta para o início
];
