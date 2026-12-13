import type { Request, Response } from "express";
import * as service from "../services/pedido.service.ts";
import { idDaRota } from "../services/erro-api.ts";

export function listar(req: Request, res: Response): void {
  const usuarioId = req.query.usuarioId === undefined ? undefined : idDaRota(req.query.usuarioId);
  res.json(service.listar(usuarioId));
}

export function buscar(req: Request, res: Response): void {
  res.json(service.buscar(idDaRota(req.params.id)));
}

export function criar(req: Request, res: Response): void {
  res.status(201).json(service.criar(req.body));
}
