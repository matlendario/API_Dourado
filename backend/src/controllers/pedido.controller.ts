import type { Request, Response } from 'express';
import * as pedidoService from '../services/pedido.service.ts';
export function listar(req: Request, res: Response) {
  res.json(pedidoService.listar(Number(req.query.usuarioId)));
}
export function criar(req: Request, res: Response) {
  res.status(201).json(pedidoService.criar(req.body));
}
