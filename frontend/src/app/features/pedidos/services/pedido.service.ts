import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { API } from '../../../core/api';
import { Pedido } from '../../../model/modelos';
@Service()
export class PedidoService {
  private http = inject(HttpClient);
  listar(usuarioId: number) {
    return this.http.get<Pedido[]>(`${API}/pedidos`, { params: { usuarioId } }); // /pedidos?usuarioId=1
  }
  criar(pedido: object) {
    return this.http.post(`${API}/pedidos`, pedido);
  }
}
