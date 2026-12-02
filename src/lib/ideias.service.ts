import { api } from "./api";

export interface SugestaoIdeia {
  nome: string;
  email: string;
  setor: string;
  ideia: string;
}

export async function enviarIdeia(data: SugestaoIdeia) {
  return api<SugestaoIdeia & { id: string; createdAt: string }>("/ideias", {
    method: "POST",
    body: JSON.stringify({ ...data, status: "ENVIADA" }),
  });
}
