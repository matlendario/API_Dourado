import type { Request, Response } from "express";
import * as service from "../services/produto.service.ts";
import { idDaRota } from "../services/erro-api.ts";

export function listar(_req: Request, res: Response): void {
  res.json(service.listar());
}

export function buscar(req: Request, res: Response): void {
  res.json(service.buscar(idDaRota(req.params.id)));
}

export function criar(req: Request, res: Response): void {
  res.status(201).json(service.criar(req.body));
}

export function remover(req: Request, res: Response): void {
  service.remover(idDaRota(req.params.id));
  res.status(204).send();
}
