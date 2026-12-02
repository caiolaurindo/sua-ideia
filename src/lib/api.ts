/**
 * Cliente HTTP do projeto.
 *
 * - Com NEXT_PUBLIC_API_URL definida: faz requisições reais para a API do Hub.
 * - Sem NEXT_PUBLIC_API_URL: usa um mock em memória/localStorage (somente front-end).
 *
 * TODO(back-end): adicionar autenticação (Bearer token) quando integrar com a API.
 */
import { mockApi } from "./mock-api";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function api<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!baseUrl) {
    return mockApi<T>(endpoint, options);
  }

  const url = `${baseUrl.replace(/\/$/, "")}/${endpoint.replace(/^\//, "")}`;
  const isFormData = options?.body instanceof FormData;

  const response = await fetch(url, {
    ...options,
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(options?.headers ?? {}),
    },
  });

  if (!response.ok) {
    throw new ApiError(await response.text(), response.status);
  }

  if (response.status === 204) return undefined as T;

  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return undefined as T;

  return response.json() as Promise<T>;
}
