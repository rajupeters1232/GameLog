import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { adminJogoSchema } from "@/lib/validations";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, context: RouteContext) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  }
  if (session.user.tipoUsuario !== "ADMIN") {
    return NextResponse.json({ error: "Acesso negado" }, { status: 403 });
  }

  const { id } = await context.params;
  const jogoId = Number(id);
  if (!Number.isInteger(jogoId)) {
    return NextResponse.json({ error: "ID inválido" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = adminJogoSchema.partial().safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Dados inválidos" },
        { status: 400 }
      );
    }

    const atualizado = await prisma.jogoCatalogo.update({
      where: { id: jogoId },
      data: parsed.data,
    });

    return NextResponse.json(atualizado);
  } catch (error) {
    console.error("Erro ao atualizar jogo do catálogo:", error);
    return NextResponse.json(
      { error: "Erro interno ao atualizar jogo" },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  }
  if (session.user.tipoUsuario !== "ADMIN") {
    return NextResponse.json({ error: "Acesso negado" }, { status: 403 });
  }

  const { id } = await context.params;
  const jogoId = Number(id);
  if (!Number.isInteger(jogoId)) {
    return NextResponse.json({ error: "ID inválido" }, { status: 400 });
  }

  await prisma.jogoCatalogo.delete({ where: { id: jogoId } });
  return NextResponse.json({ message: "Jogo removido do catálogo global" });
}
