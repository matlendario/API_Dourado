import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import { router } from './routes/router.ts';
const app = express();
app.use(cors()); // deixa o site (porta 4200) chamar a API (porta 3000)
app.use(express.json()); // lê o JSON que vem no corpo do POST e do PUT
app.use(router);
// Todo throw de um service cai aqui e vira { "erro": "mensagem" }
app.use((e: { status?: number; erro?: string }, req: Request, res: Response, next: NextFunction) => {
  res.status(e.status ?? 500).json({ erro: e.erro ?? 'Erro na API' });
});
const porta = process.env.PORT || 3000;
app.listen(porta, (erro) => {
  if (erro) throw erro; // ex.: porta 3000 já ocupada por outra API aberta
  console.log(`API rodando em http://localhost:${porta}`);
});
