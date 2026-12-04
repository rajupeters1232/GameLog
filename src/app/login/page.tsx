"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Gamepad2 } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const cadastrado = searchParams.get("registered") === "1";

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setCarregando(true);

    try {
      const res = await signIn("credentials", {
        email,
        senha,
        redirect: false,
      });

      if (res?.error || !res?.ok) {
        setErro("E-mail ou senha inválidos.");
        return;
      }

      router.push("/colecao");
      router.refresh();
    } catch {
      setErro("Erro ao tentar autenticar. Tente novamente.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <section className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-6 shadow-xl">
      <div className="flex items-center gap-2 text-indigo-400">
        <Gamepad2 className="h-6 w-6" />
        <span className="text-sm font-semibold uppercase tracking-wider">
          GameLog
        </span>
      </div>

      <h1 className="mt-3 text-2xl font-bold text-white">Entrar na conta</h1>
      <p className="mt-1 text-sm text-zinc-400">
        Acesse sua coleção pessoal de jogos e backlog.
      </p>

      {cadastrado && (
        <div className="mt-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">
          Cadastro realizado com sucesso! Faça login para continuar.
        </div>
      )}

      {erro && (
        <div className="mt-4 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-300">
          {erro}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-zinc-300"
          >
            E-mail
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="senha"
            className="block text-sm font-medium text-zinc-300"
          >
            Senha
          </label>
          <input
            id="senha"
            type="password"
            required
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="••••••"
            className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={carregando}
          className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:opacity-50"
        >
          {carregando ? "Entrando..." : "Entrar"}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-zinc-400">
        Ainda não tem conta?{" "}
        <Link href="/register" className="text-indigo-400 hover:underline">
          Criar conta
        </Link>
      </p>
    </section>
  );
}

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <Suspense fallback={<div className="text-sm text-zinc-400">Carregando...</div>}>
        <LoginForm />
      </Suspense>
    </main>
  );
}
