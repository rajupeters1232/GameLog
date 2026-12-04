"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { Gamepad2, LogOut, ShieldCheck } from "lucide-react";

export function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();

  async function handleSignOut() {
    await signOut({ redirect: false });
    window.location.assign("/login");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link
          href="/colecao"
          className="flex items-center gap-2 text-lg font-bold text-white"
        >
          <Gamepad2 className="h-5 w-5 text-indigo-400" />
          <span>GameLog</span>
        </Link>

        <nav className="flex flex-wrap items-center gap-3 text-sm">
          <Link
            href="/colecao"
            className={`rounded-md px-2.5 py-1.5 transition ${
              pathname === "/colecao"
                ? "bg-indigo-600/20 text-indigo-300"
                : "text-zinc-300 hover:bg-zinc-900 hover:text-white"
            }`}
          >
            Minha Coleção
          </Link>

          {session?.user?.tipoUsuario === "ADMIN" && (
            <Link
              href="/admin/jogos"
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 transition ${
                pathname.startsWith("/admin")
                  ? "bg-amber-500/20 text-amber-300"
                  : "text-zinc-300 hover:bg-zinc-900 hover:text-white"
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Catálogo Global</span>
            </Link>
          )}

          {session?.user && (
            <div className="flex items-center gap-3 border-l border-zinc-800 pl-3">
              <span className="hidden text-xs text-zinc-400 sm:inline">
                {session.user.name}
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                className="flex items-center gap-1.5 rounded-md border border-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-900"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sair</span>
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
