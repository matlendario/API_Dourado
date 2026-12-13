import type { Request, Response } from "express";
import * as service from "../services/usuario.service.ts";
import { idDaRota } from "../services/erro-api.ts";

export function listar(_req: Request, res: Response): void {
  res.json(service.listar());
}

export function criar(req: Request, res: Response): void {
  res.status(201).json(service.criar(req.body));
}

export function atualizar(req: Request, res: Response): void {
  res.json(service.atualizar(idDaRota(req.params.id), req.body));
}

export function login(req: Request, res: Response): void {
  res.json(service.login(req.body));
}
