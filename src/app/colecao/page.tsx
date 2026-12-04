"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Gamepad2,
  Plus,
  Trophy,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FilterBar } from "@/components/FilterBar";
import { GameCard, type JogoColecaoItem } from "@/components/GameCard";
import {
  GameFormModal,
  type JogoCatalogoOption,
} from "@/components/GameFormModal";
import { ConfirmDialog } from "@/components/ConfirmDialog";

interface ColecaoResumo {
  total: number;
  jogando: number;
  zerados: number;
  horasTotais: number;
}

function calcularResumo(lista: JogoColecaoItem[]): ColecaoResumo {
  return {
    total: lista.length,
    jogando: lista.filter((j) => j.status === "Jogando").length,
    zerados: lista.filter((j) => j.status === "Zerado").length,
    horasTotais: lista.reduce((acc, j) => acc + (j.horasJogadas || 0), 0),
  };
}

function ColecaoContent() {
  const searchParams = useSearchParams();
  const erroAcessoNegado = searchParams.get("erro") === "acesso-negado";

  const [jogos, setJogos] = useState<JogoColecaoItem[]>([]);
  const [resumo, setResumo] = useState<ColecaoResumo | null>(null);
  const [catalogo, setCatalogo] = useState<JogoCatalogoOption[]>([]);
  const [carregando, setCarregando] = useState(true);

  const [busca, setBusca] = useState("");
  const [buscaDebounced, setBuscaDebounced] = useState("");
  const [status, setStatus] = useState("");
  const [plataforma, setPlataforma] = useState("");
  const [ordenar, setOrdenar] = useState("atualizadoEm");

  const [modalAberto, setModalAberto] = useState(false);
  const [jogoParaEditar, setJogoParaEditar] =
    useState<JogoColecaoItem | null>(null);
  const [jogoParaRemover, setJogoParaRemover] =
    useState<JogoColecaoItem | null>(null);

  const [toast, setToast] = useState<string | null>(null);

  const mostrarToast = useCallback((mensagem: string) => {
    setToast(mensagem);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const timer = setTimeout(() => setBuscaDebounced(busca.trim()), 250);
    return () => clearTimeout(timer);
  }, [busca]);

  const carregarColecao = useCallback(async () => {
    setCarregando(true);
    try {
      const params = new URLSearchParams();
      if (buscaDebounced) params.set("busca", buscaDebounced);
      if (status) params.set("status", status);
      if (plataforma) params.set("plataforma", plataforma);
      if (ordenar) params.set("ordenar", ordenar);

      const res = await fetch(`/api/colecao?${params.toString()}`);
      if (res.ok) {
        const data: JogoColecaoItem[] = await res.json();
        setJogos(data);
        if (!buscaDebounced && !status && !plataforma) {
          setResumo(calcularResumo(data));
        }
      }
    } finally {
      setCarregando(false);
    }
}, [buscaDebounced, status, plataforma, ordenar]);

useEffect(() => {
  carregarColecao();
}, [carregarColecao]);

useEffect(() => {
  fetch("/api/admin/jogos")
    .then((r) => (r.ok ? r.json() : []))
    .then((data) => setCatalogo(data))
    .catch(() => { });
}, []);

const atualizarResumoCompleto = useCallback(async () => {
  try {
    const res = await fetch("/api/colecao");
    if (res.ok) {
      const data: JogoColecaoItem[] = await res.json();
      setResumo(calcularResumo(data));
    }
  } catch {
    // Ignora erro silencioso de atualização de resumo
  }
}, []);

const plataformasDisponiveis = useMemo(() => {
  const base = [
    "PC",
    "PlayStation 5",
    "PlayStation 4",
    "Xbox Series",
    "Xbox One",
    "Nintendo Switch",
  ];
  const extras = jogos.map((j) => j.plataforma);
  return Array.from(new Set([...base, ...extras]));
}, [jogos]);

async function confirmarRemocao() {
  if (!jogoParaRemover) return;
  const res = await fetch(`/api/colecao/${jogoParaRemover.id}`, {
    method: "DELETE",
  });
  if (res.ok) {
    setJogos((prev) => prev.filter((item) => item.id !== jogoParaRemover.id));
    atualizarResumoCompleto();
    mostrarToast("Jogo removido da coleção.");
  }
  setJogoParaRemover(null);
}

const resumoExibido = resumo ?? calcularResumo(jogos);

return (
  <>
    <Navbar />

    {toast && (
      <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-zinc-900 px-4 py-3 text-sm text-emerald-300 shadow-xl">
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        <span>{toast}</span>
      </div>
    )}

    <main className="mx-auto max-w-6xl px-4 py-8">
      {erroAcessoNegado && (
        <div className="mb-6 flex items-center gap-2 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>
            Acesso negado: a área administrativa é restrita a administradores.
          </span>
        </div>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Minha Coleção e Backlog
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            {jogos.length}{" "}
            {jogos.length === 1 ? "jogo exibido" : "jogos exibidos"}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setJogoParaEditar(null);
            setModalAberto(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500"
        >
          <Plus className="h-4 w-4" />
          Adicionar Jogo
        </button>
      </div>

      <section className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Total na Coleção</span>
            <Gamepad2 className="h-4 w-4 text-indigo-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">
            {resumoExibido.total}
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Jogando Agora</span>
            <span className="h-2 w-2 rounded-full bg-indigo-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">
            {resumoExibido.jogando}
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Zerados</span>
            <Trophy className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">
            {resumoExibido.zerados}
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Horas Jogadas</span>
            <Clock className="h-4 w-4 text-sky-400" />
          </div>
          <p className="mt-2 text-2xl font-bold text-white">
            {resumoExibido.horasTotais}h
          </p>
        </div>
      </section>

      <div className="mt-6">
        <FilterBar
          busca={busca}
          status={status}
          plataforma={plataforma}
          ordenar={ordenar}
          plataformasDisponiveis={plataformasDisponiveis}
          onBuscaChange={setBusca}
          onStatusChange={setStatus}
          onPlataformaChange={setPlataforma}
          onOrdenarChange={setOrdenar}
          onLimparFiltros={() => {
            setBusca("");
            setStatus("");
            setPlataforma("");
          }}
        />
      </div>

      {carregando ? (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-44 animate-pulse rounded-xl border border-zinc-800 bg-zinc-900/60 p-4"
              />
            ))}
          </div>
      ) : jogos.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed border-zinc-800 p-10 text-center">
          <p className="text-sm text-zinc-400">
            Nenhum jogo encontrado com os filtros atuais.
          </p>
          <button
            type="button"
            onClick={() => {
              setJogoParaEditar(null);
              setModalAberto(true);
            }}
            className="mt-4 rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:bg-zinc-900"
          >
            Cadastrar primeiro jogo
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {jogos.map((jogo) => (
            <GameCard
              key={jogo.id}
              jogo={jogo}
              onEdit={(item) => {
                setJogoParaEditar(item);
                setModalAberto(true);
              }}
              onDelete={(item) => setJogoParaRemover(item)}
            />
          ))}
        </div>
      )}
    </main>

    <GameFormModal
      open={modalAberto}
      jogoParaEditar={jogoParaEditar}
      catalogo={catalogo}
      onClose={() => setModalAberto(false)}
      onSaved={(isEdit) => {
        carregarColecao();
        atualizarResumoCompleto();
        mostrarToast(
          isEdit
            ? "Alterações salvas com sucesso!"
            : "Jogo adicionado à coleção!"
        );
      }}
    />

    <ConfirmDialog
      open={jogoParaRemover !== null}
      title="Remover jogo da coleção"
      description={`Tem certeza que deseja remover "${jogoParaRemover?.titulo ?? ""}" da sua coleção?`}
      onCancel={() => setJogoParaRemover(null)}
      onConfirm={confirmarRemocao}
    />
  </>
);
}

export default function ColecaoPage() {
  return (
      <Suspense
        fallback={
          <div className="p-8 text-sm text-zinc-400">Carregando...</div>
        }
      >
        <ColecaoContent />
      </Suspense>
      );
}
