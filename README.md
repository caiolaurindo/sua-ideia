# Hub de Inovação — Sugira uma ideia

Página única para os setores da empresa enviarem ideias ao Hub de Inovação.
Só front-end, por enquanto.

Campos (todos obrigatórios): **nome**, **e-mail**, **setor** e **ideia**.

## Rodando

```bash
npm install
npm run dev
```

Abra http://localhost:3002.

## Link por setor (opcional)

A pessoa digita o próprio setor. Se quiser, mande um link que já vem com o setor
preenchido (a pessoa ainda pode alterar):

```
http://localhost:3002/?setor=Financeiro
```

## API

- Sem `NEXT_PUBLIC_API_URL` → usa um **mock** (`src/lib/mock-api.ts`) que salva no
  `localStorage` (chave `hub-ideias:ideias`).
- Com `NEXT_PUBLIC_API_URL` (copie `.env.example` para `.env.local`) → chama a API real:
  - `POST /ideias` → `{ nome, email, setor, ideia, status: "ENVIADA" }`

## Estrutura

```
src/
  app/          layout + página
  components/   IdeiaForm (formulário)
  lib/          cliente HTTP, mock e serviço de envio
```
