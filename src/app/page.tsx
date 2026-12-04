import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { Clock, Gamepad2, Layers, Star } from "lucide-react";
import { authOptions } from "@/lib/auth";

export default async function HomePage() {
  const session = await getServerSession(authOptions);

  if (session?.user) {
    redirect("/colecao");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-16">
      <div className="mx-auto max-w-4xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
          <Gamepad2 className="h-4 w-4" />
          <span>Coleção Pessoal &amp; Backlog de Jogos</span>
        </div>

        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
          GameLog
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-zinc-400 sm:text-lg">
          Organize seus jogos por plataforma, acompanhe o progresso do seu
          backlog, registre horas jogadas e avalie seus títulos favoritos em um
          só lugar.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/login"
            className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500"
          >
            Entrar na conta
          </Link>
          <Link
            href="/register"
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-6 py-3 text-sm font-semibold text-zinc-200 transition hover:bg-zinc-800"
          >
            Criar conta gratuita
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
            <Layers className="h-5 w-5 text-indigo-400" />
            <h2 className="mt-3 text-sm font-semibold text-white">
              Controle de Backlog
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-zinc-400">
              Classifique cada título entre Quero Jogar, Jogando, Zerado ou
              Abandonado e filtre por plataforma.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
            <Clock className="h-5 w-5 text-sky-400" />
            <h2 className="mt-3 text-sm font-semibold text-white">
              Tempo de Jogo
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-zinc-400">
              Registre suas horas jogadas e acompanhe o total acumulado na sua
              biblioteca pessoal.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
            <Star className="h-5 w-5 text-amber-400" />
            <h2 className="mt-3 text-sm font-semibold text-white">
              Notas de 1 a 5 Estrelas
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-zinc-400">
              Avalie os jogos concluídos e ordene sua coleção rapidamente pelas
              melhores notas.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
