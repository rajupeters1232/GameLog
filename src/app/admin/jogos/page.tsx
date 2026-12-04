import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { AdminJogosClient } from "@/components/AdminJogosClient";

export default async function AdminJogosPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  // Defesa em profundidade além do middleware (CA07 / RNF06)
  if (session.user.tipoUsuario !== "ADMIN") {
    redirect("/colecao?erro=acesso-negado");
  }

  return <AdminJogosClient />;
}
