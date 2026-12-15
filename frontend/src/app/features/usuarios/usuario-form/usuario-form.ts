import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { SessaoService } from '../../../core/services/sessao.service';
import { Usuario } from '../../../model/modelos';
import { UsuarioService } from '../services/usuario.service';
@Component({
  imports: [FormsModule],
  selector: 'app-usuario-form',
  styleUrl: './usuario-form.css',
  templateUrl: './usuario-form.html',
})
export class UsuarioForm {
  private router = inject(Router);
  private sessao = inject(SessaoService);
  private usuarioService = inject(UsuarioService);
  minhaConta = this.router.url === '/minha-conta';
  dados = this.minhaConta ? { ...this.sessao.usuario()! } : { nome: '', email: '', telefone: '' };
  mensagem = signal('');
  private resposta = {
    next: (usuario: Usuario) => {
      this.sessao.usuario.set(usuario); // a resposta da API traz o id
      if (this.minhaConta) this.mensagem.set('Dados salvos!');
      else this.router.navigate(['/']);
    },
    error: (resposta: HttpErrorResponse) => this.mensagem.set(resposta.error?.erro ?? 'Erro na API'),
  };
  entrar() {
    this.usuarioService.entrar(this.dados.email).subscribe(this.resposta); // POST /login
  }
  salvar(form: NgForm) {
    if (form.invalid) return;
    const requisicao = this.minhaConta
      ? this.usuarioService.atualizar(this.sessao.usuario()!.id, this.dados) // PUT
      : this.usuarioService.criar(this.dados); // POST
    requisicao.subscribe(this.resposta);
  }
}
