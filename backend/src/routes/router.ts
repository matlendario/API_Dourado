import { Router } from "express";
import * as produtos from "../controllers/produto.controller.ts";
import * as usuarios from "../controllers/usuario.controller.ts";
import * as pedidos from "../controllers/pedido.controller.ts";

export const router = Router();

router.get("/", (_req, res) => {
  res.json({ mensagem: "API_Dourado no ar" });
});

router.post("/login", usuarios.login);

router.get("/usuarios", usuarios.listar);
router.post("/usuarios", usuarios.criar);
router.put("/usuarios/:id", usuarios.atualizar);

router.get("/produtos", produtos.listar);
router.get("/produtos/:id", produtos.buscar);
router.post("/produtos", produtos.criar);
router.delete("/produtos/:id", produtos.remover);

router.get("/pedidos", pedidos.listar);
router.get("/pedidos/:id", pedidos.buscar);
router.post("/pedidos", pedidos.criar);