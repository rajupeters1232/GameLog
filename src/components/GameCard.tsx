"use client";

export interface JogoColecaoItem {
  id: number;
  titulo: string;
  plataforma: string;
  status: string;
  nota: number | null;
  horasJogadas: number;
}

interface GameCardProps {
  jogo: JogoColecaoItem;
  onEdit?: (jogo: JogoColecaoItem) => void;
  onDelete?: (jogo: JogoColecaoItem) => void;
}

export function GameCard({ jogo, onEdit, onDelete }: GameCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900 p-4">
      <div>
        <h2 className="text-lg font-semibold text-white">{jogo.titulo}</h2>
        <p className="mt-1 text-sm text-zinc-400">{jogo.plataforma}</p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-indigo-500/20 px-2.5 py-1 text-indigo-300">
            {jogo.status}
          </span>
          <span className="rounded-full bg-zinc-800 px-2.5 py-1 text-zinc-300">
            {jogo.horasJogadas}h jogadas
          </span>
          {jogo.nota !== null && (
            <span className="rounded-full bg-amber-500/20 px-2.5 py-1 text-amber-300">
              Nota: {jogo.nota}/5
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        {onEdit && (
          <button
            type="button"
            onClick={() => onEdit(jogo)}
            className="flex-1 rounded-lg border border-zinc-700 px-3 py-1.5 text-sm text-zinc-200 hover:bg-zinc-800"
          >
            Editar
          </button>
        )}
        {onDelete && (
          <button
            type="button"
            onClick={() => onDelete(jogo)}
            className="rounded-lg border border-red-900/60 px-3 py-1.5 text-sm text-red-400 hover:bg-red-950/50"
          >
            Remover
          </button>
        )}
      </div>
    </article>
  );
}
