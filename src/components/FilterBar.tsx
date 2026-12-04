"use client";

interface FilterBarProps {
  busca: string;
  status: string;
  onBuscaChange: (valor: string) => void;
  onStatusChange: (valor: string) => void;
}

export function FilterBar({
  busca,
  status,
  onBuscaChange,
  onStatusChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <input
        type="text"
        value={busca}
        onChange={(e) => onBuscaChange(e.target.value)}
        placeholder="Buscar por título..."
        className="flex-1 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white placeholder-zinc-500"
      />
      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white"
      >
        <option value="">Todos os status</option>
        <option value="Quero Jogar">Quero Jogar</option>
        <option value="Jogando">Jogando</option>
        <option value="Zerado">Zerado</option>
        <option value="Abandonado">Abandonado</option>
      </select>
    </div>
  );
}
