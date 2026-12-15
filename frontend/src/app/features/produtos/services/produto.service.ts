import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { catchError, of } from 'rxjs';
import { API } from '../../../core/api';
import { Produto } from '../../../model/modelos';
@Service()
export class ProdutoService {
  private http = inject(HttpClient);
  listar() {
    return this.http.get<Produto[]>(`${API}/produtos`).pipe(catchError(() => of(null)));
  }
  criar(produto: Omit<Produto, 'id'>) {
    return this.http.post<Produto>(`${API}/produtos`, produto);
  }
  remover(id: number, usuarioId: number) {
    return this.http.delete(`${API}/produtos/${id}`, { params: { usuarioId } }); // /produtos/7?usuarioId=1
  }
}
