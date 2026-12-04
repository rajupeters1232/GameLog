-- CreateTable
CREATE TABLE "usuarios" (
    "id" SERIAL NOT NULL,
    "nome" VARCHAR(100) NOT NULL,
    "email" VARCHAR(150) NOT NULL,
    "senha_hash" VARCHAR(255) NOT NULL,
    "tipo_usuario" VARCHAR(20) NOT NULL DEFAULT 'GAMER',
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "usuarios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "jogos_catalogo" (
    "id" SERIAL NOT NULL,
    "titulo" VARCHAR(150) NOT NULL,
    "genero" VARCHAR(60),
    "plataformas" VARCHAR(150) NOT NULL,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "jogos_catalogo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "jogos_colecao" (
    "id" SERIAL NOT NULL,
    "usuario_id" INTEGER NOT NULL,
    "jogo_catalogo_id" INTEGER,
    "titulo" VARCHAR(150) NOT NULL,
    "plataforma" VARCHAR(50) NOT NULL,
    "status" VARCHAR(30) NOT NULL,
    "nota" INTEGER,
    "horas_jogadas" INTEGER NOT NULL DEFAULT 0,
    "atualizado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "jogos_colecao_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "jogos_colecao_nota_check" CHECK ("nota" IS NULL OR ("nota" >= 1 AND "nota" <= 5))
);

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_email_key" ON "usuarios"("email");

-- CreateIndex
CREATE UNIQUE INDEX "jogos_catalogo_titulo_key" ON "jogos_catalogo"("titulo");

-- CreateIndex
CREATE INDEX "jogos_colecao_usuario_id_idx" ON "jogos_colecao"("usuario_id");

-- AddForeignKey
ALTER TABLE "jogos_colecao" ADD CONSTRAINT "jogos_colecao_usuario_id_fkey" FOREIGN KEY ("usuario_id") REFERENCES "usuarios"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "jogos_colecao" ADD CONSTRAINT "jogos_colecao_jogo_catalogo_id_fkey" FOREIGN KEY ("jogo_catalogo_id") REFERENCES "jogos_catalogo"("id") ON DELETE SET NULL ON UPDATE CASCADE;
