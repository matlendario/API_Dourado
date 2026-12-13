export class ErroApi extends Error {
  status: number;

  constructor(status: number, mensagem: string) {
    super(mensagem);
    this.status = status;
  }
}

// Express 5: req.body fica undefined quando não vem JSON.
export function objeto(valor: unknown): Record<string, unknown> {
  if (valor !== null && typeof valor === "object" && !Array.isArray(valor)) {
    return valor as Record<string, unknown>;
  }
  throw new ErroApi(400, "O corpo da requisição deve ser um objeto JSON.");
}

export function texto(valor: unknown): string {
  return typeof valor === "string" ? valor.trim() : "";
}

export function idDaRota(valor: unknown): number {
  const n = Number(valor);
  if (!Number.isInteger(n) || n <= 0) {
    throw new ErroApi(400, "Id inválido.");
  }
  return n;
}
