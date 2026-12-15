import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { API } from '../../../core/api';
import { Usuario } from '../../../model/modelos';
@Service()
export class UsuarioService {
  private http = inject(HttpClient);
  criar(dados: Omit<Usuario, 'id'>) {
    return this.http.post<Usuario>(`${API}/usuarios`, dados);
  }
  entrar(email: string) {
    return this.http.post<Usuario>(`${API}/login`, { email });
  }
  atualizar(id: number, dados: Omit<Usuario, 'id'>) {
    return this.http.put<Usuario>(`${API}/usuarios/${id}`, dados);
  }
}
