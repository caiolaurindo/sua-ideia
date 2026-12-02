"use client";

import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button, Icon, InputText, InputTextarea } from "@uigovpe/components";

import { enviarIdeia, type SugestaoIdeia } from "@/lib/ideias.service";

const EMPTY: SugestaoIdeia = { nome: "", email: "", setor: "", ideia: "" };
const IDEIA_MAX = 1000;
const SETOR_MAX = 120;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const notBlank = (value: string) =>
  value.trim().length > 0 || "Este campo não pode ficar em branco";

function Label({ htmlFor, children }: { htmlFor: string; children: string }) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-medium text-slate-700 dark:text-slate-200">
      {children} <span className="text-red-600 dark:text-red-300" aria-hidden="true">*</span>
    </label>
  );
}

function ErrorText({ message }: { message?: string }) {
  return message ? <small className="text-sm text-red-600 dark:text-red-300">{message}</small> : null;
}

export default function IdeiaForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [setorDoLink, setSetorDoLink] = useState("");
  const envioEmAndamento = useRef(false);

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<SugestaoIdeia>({ mode: "onTouched", defaultValues: EMPTY });

  // Opcional: um link como /?setor=Financeiro já deixa o setor preenchido.
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("setor")?.trim().slice(0, SETOR_MAX);
    if (value) {
      setSetorDoLink(value);
      setValue("setor", value);
    }
  }, [setValue]);

  const onSubmit = async (data: SugestaoIdeia) => {
    if (envioEmAndamento.current) return;
    envioEmAndamento.current = true;
    setStatus("sending");
    try {
      await enviarIdeia({
        nome: data.nome.trim(),
        email: data.email.trim(),
        setor: data.setor.trim(),
        ideia: data.ideia.trim(),
      });
      setStatus("sent");
    } catch (error) {
      console.error("Erro ao enviar ideia:", error);
      setStatus("error");
    } finally {
      envioEmAndamento.current = false;
    }
  };

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <Icon icon="check" />
        </span>
        <h2 role="status" className="text-xl font-bold text-slate-800 dark:text-slate-100">Ideia enviada!</h2>
        <p className="max-w-sm text-sm text-slate-600 dark:text-slate-300">
          Obrigado por contribuir. Sua ideia foi recebida e será analisada pela
          equipe de Tecnologia e Inovação da Perpart.
        </p>
        <Button
          type="button"
          label="Enviar outra ideia"
          className="mt-2"
          onClick={() => {
            reset({ ...EMPTY, setor: setorDoLink });
            setStatus("idle");
          }}
        />
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-700 dark:bg-slate-900"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <Label htmlFor="nome">Nome completo</Label>
          <Controller
            control={control}
            name="nome"
            rules={{ required: "Informe seu nome", validate: notBlank }}
            render={({ field }) => (
              <InputText
                {...field}
                inputId="nome"
                maxLength={120}
                autoComplete="name"
                placeholder="Nome completo"
                invalid={!!errors.nome}
              />
            )}
          />
          <ErrorText message={errors.nome?.message} />
        </div>

        <div className="flex flex-col gap-1">
          <Label htmlFor="email">Seu e-mail</Label>
          <Controller
            control={control}
            name="email"
            rules={{
              required: "Informe seu e-mail",
              pattern: { value: EMAIL_REGEX, message: "E-mail inválido" },
            }}
            render={({ field }) => (
              <InputText
                {...field}
                inputId="email"
                type="email"
                maxLength={160}
                autoComplete="email"
                placeholder="usuario@perpart.pe.gov.br"
                invalid={!!errors.email}
              />
            )}
          />
          <ErrorText message={errors.email?.message} />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="setor">Seu setor</Label>
        <Controller
          control={control}
          name="setor"
          rules={{ required: "Informe seu setor", validate: notBlank }}
          render={({ field }) => (
            <InputText
              {...field}
              inputId="setor"
              maxLength={SETOR_MAX}
              placeholder="Ex.: Financeiro, RH, Atendimento..."
              invalid={!!errors.setor}
            />
          )}
        />
        <ErrorText message={errors.setor?.message} />
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="ideia">Descreva sua ideia</Label>
        <Controller
          control={control}
          name="ideia"
          rules={{ required: "Descreva sua ideia", validate: notBlank }}
          render={({ field }) => (
            <>
              <InputTextarea
                {...field}
                inputId="ideia"
                rows={6}
                maxLength={IDEIA_MAX}
                placeholder="Qual problema ela resolve? Como funcionaria? Quem se beneficia?"
                invalid={!!errors.ideia}
                className="w-full"
              />
              <span className="self-end text-xs text-slate-500">
                {field.value.length}/{IDEIA_MAX}
              </span>
            </>
          )}
        />
        <ErrorText message={errors.ideia?.message} />
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          Não foi possível confirmar o envio da sua ideia. Tente novamente em instantes.
        </p>
      )}

      <Button
        type="submit"
        label={sending ? "Enviando..." : "Enviar ideia"}
        disabled={sending}
        className="self-end"
      />
    </form>
  );
}
