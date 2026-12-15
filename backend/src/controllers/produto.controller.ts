import type { Request, Response } from 'express';
import * as produtoService from '../services/produto.service.ts';
export function listar(req: Request, res: Response) {
  res.json(produtoService.listar());
}
export function criar(req: Request, res: Response) {
  res.status(201).json(produtoService.criar(req.body));
}
export function remover(req: Request, res: Response) {
  produtoService.remover(Number(req.params.id), Number(req.query.usuarioId));
  res.status(204).end(); // 204: deu certo, sem conteúdo
}
