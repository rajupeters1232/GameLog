"use client";

import { useCallback, useEffect, useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ConfirmDialog } from "@/components/ConfirmDialog";

interface JogoCatalogo {
  id: number;
  titulo: string;
  genero: string | null;
  plataformas: string;
}

export function AdminJogosClient() {
  const [jogos, setJogos] = useState<JogoCatalogo[]>([]);
  const [carregando, setCarregando] = useState(true);

  const [modalAberto, setModalAberto] = useState(false);
  const [editando, setEditando] = useState<JogoCatalogo | null>(null);
  const [titulo, setTitulo] = useState("");
  const [genero, setGenero] = useState("");
  const [plataformas, setPlataformas] = useState("");
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  const [paraRemover, setParaRemover] = useState<JogoCatalogo | null>(null);

  const carregarCatalogo = useCallback(async () => {
    setCarregando(true);
    try {
      const res = await fetch("/api/admin/jogos");
      if (res.ok) {
        setJogos(await res.json());
      }
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregarCatalogo();
  }, [carregarCatalogo]);

  function abrirNovo() {
    setEditando(null);
    setTitulo("");
    setGenero("");
    setPlataformas("");
    setErro("");
    setModalAberto(true);
  }

  function abrirEdicao(jogo: JogoCatalogo) {
    setEditando(jogo);
    setTitulo(jogo.titulo);
    setGenero(jogo.genero ?? "");
    setPlataformas(jogo.plataformas);
    setErro("");
    setModalAberto(true);
  }

  async function salvarJogo(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setSalvando(true);

    try {
      const url = editando
        ? `/api/admin/jogos/${editando.id}`
        : "/api/admin/jogos";
      const method = editando ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          titulo: titulo.trim(),
          genero: genero.trim() || null,
          plataformas: plataformas.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErro(data.error ?? "Erro ao salvar título.");
        return;
      }

      setModalAberto(false);
      carregarCatalogo();
    } catch {
      setErro("Erro de conexão ao salvar título.");
    } finally {
      setSalvando(false);
    }
  }

  async function confirmarRemocao() {
    if (!paraRemover) return;
    const res = await fetch(`/api/admin/jogos/${paraRemover.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setJogos((prev) => prev.filter((item) => item.id !== paraRemover.id));
    }
    setParaRemover(null);
  }

  return (
    <>
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Biblioteca Global de Títulos
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Gerencie o catálogo padrão de jogos disponível na plataforma.
            </p>
          </div>

          <button
            type="button"
            onClick={abrirNovo}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500"
          >
            <Plus className="h-4 w-4" />
            Novo Título
          </button>
        </div>

        {carregando ? (
          <p className="mt-10 text-center text-sm text-zinc-400">
            Carregando catálogo global...
          </p>
        ) : jogos.length === 0 ? (
          <p className="mt-10 text-center text-sm text-zinc-400">
            Nenhum título cadastrado no catálogo global.
          </p>
        ) : (
          <div className="mt-6 overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-900">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-800 text-xs uppercase text-zinc-400">
                <tr>
                  <th className="px-4 py-3">Título</th>
                  <th className="px-4 py-3">Gênero</th>
                  <th className="px-4 py-3">Plataformas</th>
                  <th className="px-4 py-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {jogos.map((jogo) => (
                  <tr key={jogo.id} className="hover:bg-zinc-800/40">
                    <td className="px-4 py-3 font-medium text-white">
                      {jogo.titulo}
                    </td>
                    <td className="px-4 py-3 text-zinc-400">
                      {jogo.genero ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-zinc-300">
                      {jogo.plataformas}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => abrirEdicao(jogo)}
                          className="inline-flex items-center gap-1 rounded-md border border-zinc-700 px-2.5 py-1 text-xs text-zinc-200 hover:bg-zinc-800"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => setParaRemover(jogo)}
                          className="inline-flex items-center gap-1 rounded-md border border-red-900/60 px-2.5 py-1 text-xs text-red-400 hover:bg-red-950/50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remover
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {modalAberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">
                {editando ? "Editar Título Global" : "Novo Título Global"}
              </h2>
              <button
                type="button"
                onClick={() => setModalAberto(false)}
                className="rounded-md p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {erro && (
              <div className="mt-3 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-300">
                {erro}
              </div>
            )}

            <form onSubmit={salvarJogo} className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-300">
                  Título
                </label>
                <input
                  type="text"
                  required
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  placeholder="Ex.: Cyberpunk 2077"
                  className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300">
                  Gênero (opcional)
                </label>
                <input
                  type="text"
                  value={genero}
                  onChange={(e) => setGenero(e.target.value)}
                  placeholder="Ex.: RPG, Ação, Aventura"
                  className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-300">
                  Plataformas disponíveis
                </label>
                <input
                  type="text"
                  required
                  value={plataformas}
                  onChange={(e) => setPlataformas(e.target.value)}
                  placeholder="Ex.: PC, PlayStation 5, Xbox Series"
                  className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalAberto(false)}
                  className="rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:bg-zinc-800"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={salvando}
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
                >
                  {salvando ? "Salvando..." : "Salvar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={paraRemover !== null}
        title="Remover título global"
        description={`Tem certeza que deseja remover "${paraRemover?.titulo ?? ""}" da biblioteca global?`}
        onCancel={() => setParaRemover(null)}
        onConfirm={confirmarRemocao}
      />
    </>
  );
}
