import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { Prisma } from "@prisma/client";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { adminJogoSchema } from "@/lib/validations";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  }

  const jogos = await prisma.jogoCatalogo.findMany({
    orderBy: { titulo: "asc" },
  });
  return NextResponse.json(jogos);
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  }
  if (session.user.tipoUsuario !== "ADMIN") {
    return NextResponse.json({ error: "Acesso negado" }, { status: 403 });
  }

  try {
    const body = await request.json();
    const parsed = adminJogoSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Dados inválidos" },
        { status: 400 }
      );
    }

    const jogo = await prisma.jogoCatalogo.create({
      data: parsed.data,
    });

    return NextResponse.json(jogo, { status: 201 });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { error: "Já existe um jogo com este título no catálogo" },
        { status: 409 }
      );
    }
    console.error("Erro ao cadastrar jogo no catálogo:", error);
    return NextResponse.json(
      { error: "Erro interno ao cadastrar jogo no catálogo" },
      { status: 500 }
    );
  }
}
