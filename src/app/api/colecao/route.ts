import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { Prisma } from "@prisma/client";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createColecaoSchema } from "@/lib/validations";

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const plataforma = searchParams.get("plataforma");
  const busca = searchParams.get("busca");
  const ordenar = searchParams.get("ordenar") ?? "atualizadoEm";

  const where: Prisma.JogoColecaoWhereInput = {
    usuarioId: session.user.id,
    ...(status ? { status } : {}),
    ...(plataforma ? { plataforma } : {}),
    ...(busca
      ? { titulo: { contains: busca, mode: "insensitive" } }
      : {}),
  };

  const orderBy: Prisma.JogoColecaoOrderByWithRelationInput =
    ordenar === "nota"
      ? { nota: { sort: "desc", nulls: "last" } }
      : ordenar === "titulo"
        ? { titulo: "asc" }
        : { atualizadoEm: "desc" };

  const jogos = await prisma.jogoColecao.findMany({ where, orderBy });
  return NextResponse.json(jogos);
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = createColecaoSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Dados inválidos" },
        { status: 400 }
      );
    }

    const novoJogo = await prisma.jogoColecao.create({
      data: {
        ...parsed.data,
        usuarioId: session.user.id,
      },
    });

    return NextResponse.json(novoJogo, { status: 201 });
  } catch (error) {
    console.error("Erro ao adicionar jogo:", error);
    return NextResponse.json(
      { error: "Erro interno ao adicionar jogo à coleção" },
      { status: 500 }
    );
  }
}
