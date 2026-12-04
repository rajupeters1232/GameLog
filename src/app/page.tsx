import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";

export default async function HomePage() {
  const session = await getServerSession(authOptions);

  if (session?.user) {
    redirect("/colecao");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
        GameLog
      </h1>
      <p className="mt-4 max-w-md text-zinc-400">
        Organize sua coleção pessoal de jogos, acompanhe o progresso do seu
        backlog, horas jogadas e avaliações em um só lugar.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/login"
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-500"
        >
          Entrar
        </Link>
        <Link
          href="/register"
          className="rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-200 hover:bg-zinc-900"
        >
          Criar conta
        </Link>
      </div>
    </main>
  );
}
