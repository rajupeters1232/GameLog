"use client";

import Link from "next/link";

interface NavbarProps {
  userName?: string;
  tipoUsuario?: "GAMER" | "ADMIN";
  onSignOut?: () => void;
}

export function Navbar({ userName, tipoUsuario, onSignOut }: NavbarProps) {
  return (
    <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/colecao" className="text-lg font-bold text-white">
          GameLog
        </Link>
        <nav className="flex items-center gap-4 text-sm text-zinc-300">
          <Link href="/colecao" className="hover:text-white">
            Coleção
          </Link>
          {tipoUsuario === "ADMIN" && (
            <Link href="/admin/jogos" className="hover:text-white">
              Catálogo Global
            </Link>
          )}
          {userName && <span className="text-zinc-400">{userName}</span>}
          {onSignOut && (
            <button
              type="button"
              onClick={onSignOut}
              className="rounded-md border border-zinc-700 px-3 py-1 hover:bg-zinc-900"
            >
              Sair
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
