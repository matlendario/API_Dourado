import type { Request, Response } from 'express';
import * as produtoService from '../services/produto.service.ts';
export function listar(req: Request, res: Response) {
  res.json(produtoService.listar());
}
export function criar(req: Request, res: Response) {
  res.status(201).json(produtoService.criar(req.body));
}
