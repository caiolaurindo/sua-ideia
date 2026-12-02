import IdeiaForm from "@/components/IdeiaForm";

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Tem uma ideia?</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Compartilhe uma ideia, relate um problema ou sugira uma melhoria nos
          processos da Perpart para a equipe de Tecnologia e Inovação.
        </p>
      </div>
      <IdeiaForm />
    </div>
  );
}
