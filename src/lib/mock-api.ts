/**
 * Mock da API (somente front-end).
 * Salva as ideias no localStorage para facilitar testes manuais.
 */
const STORAGE_IDEIAS = "hub-ideias:ideias";

const wait = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

const newId = () => globalThis.crypto?.randomUUID?.() ?? String(Date.now());

function readIdeias(): unknown[] {
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_IDEIAS) ?? "[]");
  } catch {
    return [];
  }
}

export async function mockApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  await wait();

  const method = (options?.method ?? "GET").toUpperCase();
  const path = endpoint.replace(/^\//, "").split("?")[0];

  if (path === "ideias" && method === "POST") {
    const body = typeof options?.body === "string" ? JSON.parse(options.body) : {};
    const ideia = { ...body, id: newId(), createdAt: new Date().toISOString() };
    window.localStorage.setItem(STORAGE_IDEIAS, JSON.stringify([ideia, ...readIdeias()]));
    console.info("[mock] Ideia salva:", ideia);
    return ideia as T;
  }

  throw new Error(`[mock] Rota não implementada: ${method} /${path}`);
}
