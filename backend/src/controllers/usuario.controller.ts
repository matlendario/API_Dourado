import type { Request, Response } from 'express';
import * as usuarioService from '../services/usuario.service.ts';
export function criar(req: Request, res: Response) {
  res.status(201).json(usuarioService.criar(req.body));
}
export function atualizar(req: Request, res: Response) {
  res.json(usuarioService.atualizar(Number(req.params.id), req.body));
}
