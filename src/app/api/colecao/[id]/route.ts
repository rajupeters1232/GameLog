import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updateColecaoSchema } from "@/lib/validations";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, context: RouteContext) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  }

  const { id } = await context.params;
  const jogoId = Number(id);
  if (!Number.isInteger(jogoId)) {
    return NextResponse.json({ error: "ID inválido" }, { status: 400 });
  }

  const existente = await prisma.jogoColecao.findFirst({
    where: { id: jogoId, usuarioId: session.user.id },
  });

  if (!existente) {
    return NextResponse.json(
      { error: "Jogo não encontrado na sua coleção" },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();
    const parsed = updateColecaoSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Dados inválidos" },
        { status: 400 }
      );
    }

    const atualizado = await prisma.jogoColecao.update({
      where: { id: jogoId },
      data: parsed.data,
    });

    return NextResponse.json(atualizado);
  } catch (error) {
    console.error("Erro ao atualizar jogo:", error);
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

  const { id } = await context.params;
  const jogoId = Number(id);
  if (!Number.isInteger(jogoId)) {
    return NextResponse.json({ error: "ID inválido" }, { status: 400 });
  }

  const existente = await prisma.jogoColecao.findFirst({
    where: { id: jogoId, usuarioId: session.user.id },
  });

  if (!existente) {
    return NextResponse.json(
      { error: "Jogo não encontrado na sua coleção" },
      { status: 404 }
    );
  }

  await prisma.jogoColecao.delete({ where: { id: jogoId } });
  return NextResponse.json({ message: "Jogo removido da coleção" });
}
