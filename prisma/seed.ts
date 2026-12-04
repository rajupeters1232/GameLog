import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = "admin@gamelog.local";
  const adminPasswordHash = await bcrypt.hash("admin123", 10);

  await prisma.usuario.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      nome: "Administrador GameLog",
      email: adminEmail,
      senhaHash: adminPasswordHash,
      tipoUsuario: "ADMIN",
    },
  });

  const jogosIniciais = [
    {
      titulo: "The Legend of Zelda: Breath of the Wild",
      genero: "Aventura",
      plataformas: "Nintendo Switch",
    },
    {
      titulo: "Elden Ring",
      genero: "RPG de Ação",
      plataformas: "PC, PS5, Xbox Series",
    },
    {
      titulo: "Hollow Knight",
      genero: "Metroidvania",
      plataformas: "PC, PS5, Xbox Series, Nintendo Switch",
    },
  ];

  for (const jogo of jogosIniciais) {
    await prisma.jogoCatalogo.upsert({
      where: { titulo: jogo.titulo },
      update: {},
      create: jogo,
    });
  }

  console.log("Seed executado com sucesso.");
}

main()
  .catch((error) => {
    console.error("Erro ao executar seed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
