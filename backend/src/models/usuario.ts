export type Perfil = "cliente" | "admin";

export interface Usuario {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  perfil: Perfil;
  ativo: boolean;
}
