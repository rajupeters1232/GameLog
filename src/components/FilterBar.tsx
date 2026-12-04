"use client";

import { Search } from "lucide-react";
import { STATUS_VALIDOS } from "@/lib/validations";

interface FilterBarProps {
  busca: string;
  status: string;
  plataforma: string;
  ordenar: string;
  plataformasDisponiveis: string[];
  onBuscaChange: (valor: string) => void;
  onStatusChange: (valor: string) => void;
  onPlataformaChange: (valor: string) => void;
  onOrdenarChange: (valor: string) => void;
}

export function FilterBar({
  busca,
  status,
  plataforma,
  ordenar,
  plataformasDisponiveis,
  onBuscaChange,
  onStatusChange,
  onPlataformaChange,
  onOrdenarChange,
}: FilterBarProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
        <input
          type="text"
          value={busca}
          onChange={(e) => onBuscaChange(e.target.value)}
          placeholder="Buscar por nome..."
          className="w-full rounded-lg border border-zinc-800 bg-zinc-900 py-2 pl-9 pr-3 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        aria-label="Filtrar por status"
        className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
      >
        <option value="">Todos os status</option>
        {STATUS_VALIDOS.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <select
        value={plataforma}
        onChange={(e) => onPlataformaChange(e.target.value)}
        aria-label="Filtrar por plataforma"
        className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
      >
        <option value="">Todas as plataformas</option>
        {plataformasDisponiveis.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <select
        value={ordenar}
        onChange={(e) => onOrdenarChange(e.target.value)}
        aria-label="Ordenar coleção"
        className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
      >
        <option value="atualizadoEm">Mais recentes</option>
        <option value="nota">Maior nota</option>
        <option value="titulo">Nome (A-Z)</option>
      </select>
    </div>
  );
}
