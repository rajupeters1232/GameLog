"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertTriangle, Plus } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FilterBar } from "@/components/FilterBar";
import { GameCard, type JogoColecaoItem } from "@/components/GameCard";
import {
  GameFormModal,
  type JogoCatalogoOption,
} from "@/components/GameFormModal";
import { ConfirmDialog } from "@/components/ConfirmDialog";

function ColecaoContent() {
  const searchParams = useSearchParams();
  const erroAcessoNegado = searchParams.get("erro") === "acesso-negado";

  const [jogos, setJogos] = useState<JogoColecaoItem[]>([]);
  const [catalogo, setCatalogo] = useState<JogoCatalogoOption[]>([]);
  const [carregando, setCarregando] = useState(true);

  const [busca, setBusca] = useState("");
  const [status, setStatus] = useState("");
  const [plataforma, setPlataforma] = useState("");
  const [ordenar, setOrdenar] = useState("atualizadoEm");

  const [modalAberto, setModalAberto] = useState(false);
  const [jogoParaEditar, setJogoParaEditar] =
    useState<JogoColecaoItem | null>(null);
  const [jogoParaRemover, setJogoParaRemover] =
    useState<JogoColecaoItem | null>(null);

  const carregarColecao = useCallback(async () => {
    setCarregando(true);
    try {
      const params = new URLSearchParams();
      if (busca.trim()) params.set("busca", busca.trim());
      if (status) params.set("status", status);
      if (plataforma) params.set("plataforma", plataforma);
      if (ordenar) params.set("ordenar", ordenar);

      const res = await fetch(`/api/colecao?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setJogos(data);
      }
    } finally {
      setCarregando(false);
    }
  }, [busca, status, plataforma, ordenar]);

  useEffect(() => {
    carregarColecao();
  }, [carregarColecao]);

  useEffect(() => {
    fetch("/api/admin/jogos")
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => setCatalogo(data))
      .catch(() => {});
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
    }
    setJogoParaRemover(null);
  }

  return (
    <>
      <Navbar />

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
              {jogos.length === 1 ? "jogo encontrado" : "jogos encontrados"}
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
          />
        </div>

        {carregando ? (
          <p className="mt-10 text-center text-sm text-zinc-400">
            Carregando coleção...
          </p>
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
        onSaved={carregarColecao}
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
    <Suspense fallback={<div className="p-8 text-sm text-zinc-400">Carregando...</div>}>
      <ColecaoContent />
    </Suspense>
  );
}
