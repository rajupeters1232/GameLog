"use client";

interface GameFormModalProps {
  open: boolean;
  onClose: () => void;
}

export function GameFormModal({ open, onClose }: GameFormModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-6">
        <h2 className="text-lg font-semibold text-white">
          Adicionar / Editar Jogo
        </h2>
        <p className="mt-2 text-sm text-zinc-400">
          Estrutura do modal de formulário da coleção (RF03 / RF04).
        </p>
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:bg-zinc-800"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
