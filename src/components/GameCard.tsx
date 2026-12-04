"use client";

import { Clock, Pencil, Star, Trash2 } from "lucide-react";

export interface JogoColecaoItem {
  id: number;
  jogoCatalogoId: number | null;
  titulo: string;
  plataforma: string;
  status: string;
  nota: number | null;
  horasJogadas: number;
  atualizadoEm: string;
}

interface GameCardProps {
  jogo: JogoColecaoItem;
  onEdit: (jogo: JogoColecaoItem) => void;
  onDelete: (jogo: JogoColecaoItem) => void;
}

const STATUS_STYLE: Record<string, string> = {
  "Quero Jogar": "bg-sky-500/15 text-sky-300 border-sky-500/30",
  Jogando: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
  Zerado: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  Abandonado: "bg-zinc-700/40 text-zinc-300 border-zinc-600/40",
};

export function GameCard({ jogo, onEdit, onDelete }: GameCardProps) {
  const badgeStyle =
    STATUS_STYLE[jogo.status] ??
    "bg-indigo-500/15 text-indigo-300 border-indigo-500/30";

  return (
    <article className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition hover:border-zinc-700">
      <div>
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-base font-semibold text-white">{jogo.titulo}</h2>
          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeStyle}`}
          >
            {jogo.status}
          </span>
        </div>

        <p className="mt-1 text-sm text-zinc-400">{jogo.plataforma}</p>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-zinc-300">
          <span className="flex items-center gap-1 rounded-md bg-zinc-800/80 px-2.5 py-1">
            <Clock className="h-3.5 w-3.5 text-zinc-400" />
            {jogo.horasJogadas}h jogadas
          </span>

          <span
            className="flex items-center gap-1 rounded-md bg-zinc-800/80 px-2.5 py-1"
            aria-label={
              jogo.nota !== null ? `Nota ${jogo.nota} de 5` : "Sem nota"
            }
          >
            {jogo.nota !== null ? (
              <span className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((estrela) => (
                  <Star
                    key={estrela}
                    className={`h-3.5 w-3.5 ${
                      estrela <= jogo.nota!
                        ? "fill-amber-400 text-amber-400"
                        : "text-zinc-600"
                    }`}
                  />
                ))}
              </span>
            ) : (
              <>
                <Star className="h-3.5 w-3.5 text-zinc-500" />
                <span>Sem nota</span>
              </>
            )}
          </span>
        </div>
      </div>

      <div className="mt-5 flex gap-2 border-t border-zinc-800/80 pt-3">
        <button
          type="button"
          onClick={() => onEdit(jogo)}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-800"
        >
          <Pencil className="h-3.5 w-3.5" />
          Editar
        </button>
        <button
          type="button"
          onClick={() => onDelete(jogo)}
          className="flex items-center justify-center gap-1.5 rounded-lg border border-red-900/60 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-950/50"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Remover
        </button>
      </div>
    </article>
  );
}
