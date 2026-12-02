export interface SugestaoIdeia {
  nome: string;
  email: string;
  setor: string;
  ideia: string;
}

export async function enviarIdeia({ nome, email, setor, ideia }: SugestaoIdeia): Promise<void> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key?.startsWith("sb_publishable_")) {
    throw new Error("Configure a URL e a chave publicável do Supabase.");
  }

  const response = await fetch(new URL("/rest/v1/ideias", url), {
    method: "POST",
    headers: {
      apikey: key,
      "Content-Type": "application/json",
      "Content-Profile": "public",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({ nome, email, setor, ideia }),
  });

  if (!response.ok) {
    throw new Error(`Supabase recusou o envio (HTTP ${response.status}).`);
  }
}
