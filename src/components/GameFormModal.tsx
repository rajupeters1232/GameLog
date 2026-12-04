"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { STATUS_VALIDOS } from "@/lib/validations";
import type { JogoColecaoItem } from "@/components/GameCard";

export interface JogoCatalogoOption {
  id: number;
  titulo: string;
  genero: string | null;
  plataformas: string;
}

interface GameFormModalProps {
  open: boolean;
  jogoParaEditar: JogoColecaoItem | null;
  catalogo: JogoCatalogoOption[];
  onClose: () => void;
  onSaved: (isEdit: boolean) => void;
}

const PLATAFORMAS_PADRAO = [
  "PC",
  "PlayStation 5",
  "PlayStation 4",
  "Xbox Series",
  "Xbox One",
  "Nintendo Switch",
  "Mobile",
];

export function GameFormModal({
  open,
  jogoParaEditar,
  catalogo,
  onClose,
  onSaved,
}: GameFormModalProps) {
  const [jogoCatalogoId, setJogoCatalogoId] = useState<number | null>(null);
  const [titulo, setTitulo] = useState("");
  const [plataforma, setPlataforma] = useState("PC");
  const [status, setStatus] = useState<string>("Quero Jogar");
  const [horasJogadas, setHorasJogadas] = useState(0);
  const [nota, setNota] = useState<string>("");
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (!open) return;
    setErro("");

    if (jogoParaEditar) {
      setJogoCatalogoId(jogoParaEditar.jogoCatalogoId);
      setTitulo(jogoParaEditar.titulo);
      setPlataforma(jogoParaEditar.plataforma);
      setStatus(jogoParaEditar.status);
      setHorasJogadas(jogoParaEditar.horasJogadas);
      setNota(jogoParaEditar.nota !== null ? String(jogoParaEditar.nota) : "");
    } else {
      setJogoCatalogoId(null);
      setTitulo("");
      setPlataforma("PC");
      setStatus("Quero Jogar");
      setHorasJogadas(0);
      setNota("");
    }
  }, [open, jogoParaEditar]);

  if (!open) return null;

  function handleSelectCatalogo(idStr: string) {
    if (!idStr) {
      setJogoCatalogoId(null);
      return;
    }
    const idNum = Number(idStr);
    const encontrado = catalogo.find((c) => c.id === idNum);
    if (encontrado) {
      setJogoCatalogoId(encontrado.id);
      setTitulo(encontrado.titulo);
      const primeiraPlataforma = encontrado.plataformas.split(",")[0]?.trim();
      if (primeiraPlataforma) {
        setPlataforma(primeiraPlataforma);
      }
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setSalvando(true);

    const payload = {
      ...(jogoParaEditar ? {} : { jogoCatalogoId }),
      titulo: titulo.trim(),
      plataforma: plataforma.trim(),
      status,
      horasJogadas: Number(horasJogadas) || 0,
      nota: nota ? Number(nota) : null,
    };

    try {
      const url = jogoParaEditar
        ? `/api/colecao/${jogoParaEditar.id}`
        : "/api/colecao";
      const method = jogoParaEditar ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setErro(data.error ?? "Não foi possível salvar o jogo.");
        return;
      }

      onSaved(Boolean(jogoParaEditar));
      onClose();
    } catch {
      setErro("Erro de conexão ao salvar.");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
      <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">
            {jogoParaEditar ? "Editar Jogo" : "Adicionar Jogo à Coleção"}
          </h2>
          <button
            type="button"
            onClick={onClose}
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

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {!jogoParaEditar && catalogo.length > 0 && (
            <div>
              <label className="block text-xs font-medium text-zinc-400">
                Selecionar do catálogo global (opcional)
              </label>
              <select
                value={jogoCatalogoId ?? ""}
                onChange={(e) => handleSelectCatalogo(e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value="">-- Digitar título manualmente --</option>
                {catalogo.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.titulo} ({item.plataformas})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-zinc-300">
              Título do jogo
            </label>
            <input
              type="text"
              required
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ex.: Elden Ring"
              className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-300">
                Plataforma
              </label>
              <input
                type="text"
                list="plataformas-sugeridas"
                required
                value={plataforma}
                onChange={(e) => setPlataforma(e.target.value)}
                placeholder="Ex.: PC, PS5, Switch"
                className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              />
              <datalist id="plataformas-sugeridas">
                {PLATAFORMAS_PADRAO.map((p) => (
                  <option key={p} value={p} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-300">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              >
                {STATUS_VALIDOS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-300">
                Horas jogadas
              </label>
              <input
                type="number"
                min={0}
                value={horasJogadas}
                onChange={(e) => setHorasJogadas(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-300">
                Nota (1 a 5)
              </label>
              <select
                value={nota}
                onChange={(e) => setNota(e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value="">Sem avaliação</option>
                <option value="1">1 ★</option>
                <option value="2">2 ★★</option>
                <option value="3">3 ★★★</option>
                <option value="4">4 ★★★★</option>
                <option value="5">5 ★★★★★</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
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
  );
}
