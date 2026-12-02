# Sua Ideia

Formulário público da Perpart para enviar ideias, relatar problemas e sugerir melhorias ao Hub de Inovação.

Os quatro campos são obrigatórios. A descrição da ideia aceita até 1.000 caracteres.

## Rodando

```bash
npm install
npm run dev
```

Configure as variáveis de `.env.example` em `.env` ou `.env.local` e abra http://localhost:3002.

## Link por setor (opcional)

A pessoa digita o próprio setor. Se quiser, mande um link que já vem com o setor
preenchido (a pessoa ainda pode alterar):

```
http://localhost:3002/?setor=Financeiro
```

## Supabase

O formulário usa a Data API do Supabase e a chave publicável. O POST em
`public.ideias` envia somente `nome`, `email`, `setor` e `ideia` e solicita uma
resposta sem dados da linha inserida. O banco preenche `id`, `status` e `created_at`.
O papel `anon` precisa de permissão e política de RLS para INSERT.

## Estrutura

```
src/
  app/          layout + página
  components/   IdeiaForm (formulário)
  lib/          serviço de envio ao Supabase
```

## Vercel

Configure `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
no ambiente Production do projeto antes do deploy com `vercel deploy --prod`.
O QR Code deve apontar para o domínio público de produção.
